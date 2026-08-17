package com.placement.service.impl;

import com.placement.config.FileStorageConfig;
import com.placement.dto.request.StudentProfileRequest;
import com.placement.dto.response.PageResponse;
import com.placement.dto.response.StudentProfileResponse;
import com.placement.entity.Application;
import com.placement.entity.Resume;
import com.placement.entity.StudentProfile;
import com.placement.exception.InvalidFileException;
import com.placement.exception.ResourceNotFoundException;
import com.placement.mapper.StudentProfileMapper;
import com.placement.repository.ApplicationRepository;
import com.placement.repository.ApplicationStatusHistoryRepository;
import com.placement.repository.ResumeAnalysisRepository;
import com.placement.repository.ResumeRepository;
import com.placement.repository.StudentProfileRepository;
import com.placement.repository.UserRepository;
import com.placement.service.FileStorageService;
import com.placement.service.StudentProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class StudentProfileServiceImpl implements StudentProfileService {

    private static final Set<String> ALLOWED_IMAGE_TYPES =
            Set.of("image/jpeg", "image/png", "image/webp");
    private static final long MAX_PHOTO_SIZE_BYTES = 2L * 1024 * 1024; // 2MB

    private final StudentProfileRepository studentProfileRepository;
    private final UserRepository userRepository;
    private final ApplicationRepository applicationRepository;
    private final ApplicationStatusHistoryRepository applicationStatusHistoryRepository;
    private final ResumeRepository resumeRepository;
    private final ResumeAnalysisRepository resumeAnalysisRepository;
    private final FileStorageService fileStorageService;
    private final FileStorageConfig fileStorageConfig;

    @Override
    @Transactional(readOnly = true)
    public StudentProfileResponse getMyProfile(Long userId) {
        StudentProfile profile = findByUserId(userId);
        return StudentProfileMapper.toResponse(profile);
    }

    @Override
    @Transactional
    public StudentProfileResponse updateMyProfile(Long userId, StudentProfileRequest request) {
        StudentProfile profile = findByUserId(userId);
        StudentProfileMapper.applyUpdate(profile, request);
        StudentProfile saved = studentProfileRepository.save(profile);
        return StudentProfileMapper.toResponse(saved);
    }

    @Override
    @Transactional
    public StudentProfileResponse updateMyPhoto(Long userId, MultipartFile photo) {
        if (photo == null || photo.isEmpty()) {
            throw new InvalidFileException("Photo file must not be empty");
        }
        if (!ALLOWED_IMAGE_TYPES.contains(photo.getContentType())) {
            throw new InvalidFileException("Only JPEG, PNG, or WEBP images are allowed");
        }
        if (photo.getSize() > MAX_PHOTO_SIZE_BYTES) {
            throw new InvalidFileException("Photo must be smaller than 2MB");
        }

        StudentProfile profile = findByUserId(userId);

        String oldPhotoPath = profile.getProfilePhotoUrl();

        String storedPath = fileStorageService.store(
                photo, fileStorageConfig.getProfilePhotosSubdir(), "user_" + userId
        );
        profile.setProfilePhotoUrl(storedPath);
        StudentProfile saved = studentProfileRepository.save(profile);

        if (oldPhotoPath != null && !oldPhotoPath.isBlank()) {
            fileStorageService.delete(oldPhotoPath);
        }

        return StudentProfileMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<StudentProfileResponse> getAllStudents(String search, int page, int size) {
        Pageable pageable = PageRequest.of(
                Math.max(page, 0),
                Math.min(Math.max(size, 1), 100),
                Sort.by(Sort.Direction.ASC, "fullName")
        );
        Page<StudentProfile> result = studentProfileRepository.search(search, pageable);
        return PageResponse.from(result.map(StudentProfileMapper::toResponse));
    }

    @Override
    @Transactional
    public void deleteStudent(Long studentProfileId) {
        StudentProfile profile = studentProfileRepository.findById(studentProfileId)
                .orElseThrow(() -> new ResourceNotFoundException("StudentProfile", "id", studentProfileId));

        // Applications + their status history
        List<Application> applications = applicationRepository.findByStudentId(profile.getId());
        for (Application application : applications) {
            applicationStatusHistoryRepository
                    .findByApplicationIdOrderByChangedAtAsc(application.getId())
                    .forEach(applicationStatusHistoryRepository::delete);
        }
        applicationRepository.deleteAll(applications);

        // Resumes + their analyses + stored files
        List<Resume> resumes = resumeRepository.findByStudentIdOrderByVersionDesc(profile.getId());
        for (Resume resume : resumes) {
            resumeAnalysisRepository.findByResumeId(resume.getId())
                    .ifPresent(resumeAnalysisRepository::delete);
            fileStorageService.delete(resume.getFilePath());
        }
        resumeRepository.deleteAll(resumes);

        // Profile photo file, if any
        if (profile.getProfilePhotoUrl() != null && !profile.getProfilePhotoUrl().isBlank()) {
            fileStorageService.delete(profile.getProfilePhotoUrl());
        }

        Long userId = profile.getUser().getId();
        studentProfileRepository.delete(profile);
        userRepository.deleteById(userId);
    }

    private StudentProfile findByUserId(Long userId) {
        return studentProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("StudentProfile", "userId", userId));
    }
}
