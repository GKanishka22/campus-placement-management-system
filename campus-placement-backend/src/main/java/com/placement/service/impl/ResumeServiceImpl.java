package com.placement.service.impl;

import com.placement.config.FileStorageConfig;
import com.placement.dto.response.ResumeResponse;
import com.placement.entity.Resume;
import com.placement.entity.StudentProfile;
import com.placement.exception.ResourceNotFoundException;
import com.placement.mapper.ResumeMapper;
import com.placement.repository.ResumeAnalysisRepository;
import com.placement.repository.ResumeRepository;
import com.placement.repository.StudentProfileRepository;
import com.placement.service.FileStorageService;
import com.placement.service.ResumeService;
import com.placement.util.FileValidationUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ResumeServiceImpl implements ResumeService {

    private final ResumeRepository resumeRepository;
    private final ResumeAnalysisRepository resumeAnalysisRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final FileStorageService fileStorageService;
    private final FileStorageConfig fileStorageConfig;

    @Override
    @Transactional(readOnly = true)
    public List<ResumeResponse> getMyResumes(Long userId) {
        StudentProfile student = findStudentProfile(userId);
        return resumeRepository.findByStudentIdOrderByVersionDesc(student.getId()).stream()
                .map(resume -> ResumeMapper.toResponse(resume, resumeAnalysisRepository.findByResumeId(resume.getId()).isPresent()))
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public ResumeResponse uploadResume(Long userId, MultipartFile file) {
        FileValidationUtil.validateResume(file);
        StudentProfile student = findStudentProfile(userId);

        int nextVersion = resumeRepository.findTopByStudentIdOrderByVersionDesc(student.getId())
                .map(existing -> existing.getVersion() + 1)
                .orElse(1);

        String originalName = StringUtils.cleanPath(file.getOriginalFilename());
        String storedPath = fileStorageService.store(
                file, fileStorageConfig.getResumesSubdir(), "student_" + student.getId() + "_v" + nextVersion
        );

        Resume resume = new Resume();
        resume.setStudent(student);
        resume.setFileName(originalName);
        resume.setFilePath(storedPath);
        resume.setVersion(nextVersion);
        Resume saved = resumeRepository.save(resume);

        return ResumeMapper.toResponse(saved, false);
    }

    @Override
    @Transactional(readOnly = true)
    public Resource downloadResume(Long userId, Long resumeId) {
        Resume resume = findOwnedResume(userId, resumeId);
        return fileStorageService.loadAsResource(resume.getFilePath());
    }

    @Override
    @Transactional(readOnly = true)
    public String getResumeFileName(Long userId, Long resumeId) {
        return findOwnedResume(userId, resumeId).getFileName();
    }

    @Override
    @Transactional
    public void deleteResume(Long userId, Long resumeId) {
        Resume resume = findOwnedResume(userId, resumeId);

        resumeAnalysisRepository.findByResumeId(resume.getId())
                .ifPresent(resumeAnalysisRepository::delete);

        fileStorageService.delete(resume.getFilePath());
        resumeRepository.delete(resume);
    }

    private StudentProfile findStudentProfile(Long userId) {
        return studentProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("StudentProfile", "userId", userId));
    }

    /**
     * Loads a resume and verifies it belongs to the requesting student, reporting
     * someone else's resume as not found rather than forbidden.
     */
    private Resume findOwnedResume(Long userId, Long resumeId) {
        StudentProfile student = findStudentProfile(userId);
        Resume resume = resumeRepository.findById(resumeId)
                .orElseThrow(() -> new ResourceNotFoundException("Resume", "id", resumeId));

        if (!resume.getStudent().getId().equals(student.getId())) {
            throw new ResourceNotFoundException("Resume", "id", resumeId);
        }
        return resume;
    }
}
