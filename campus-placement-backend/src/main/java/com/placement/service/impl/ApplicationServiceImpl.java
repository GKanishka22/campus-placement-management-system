package com.placement.service.impl;

import com.placement.dto.request.ApplicationRequest;
import com.placement.dto.request.ApplicationStatusUpdateRequest;
import com.placement.dto.response.ApplicationResponse;
import com.placement.dto.response.ApplicationSummaryResponse;
import com.placement.entity.Application;
import com.placement.entity.ApplicationStatus;
import com.placement.entity.ApplicationStatusHistory;
import com.placement.entity.Company;
import com.placement.entity.StudentProfile;
import com.placement.exception.ResourceNotFoundException;
import com.placement.mapper.ApplicationMapper;
import com.placement.repository.ApplicationRepository;
import com.placement.repository.ApplicationStatusHistoryRepository;
import com.placement.repository.CompanyRepository;
import com.placement.repository.StudentProfileRepository;
import com.placement.service.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ApplicationServiceImpl implements ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final ApplicationStatusHistoryRepository statusHistoryRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final CompanyRepository companyRepository;

    @Override
    @Transactional(readOnly = true)
    public List<ApplicationResponse> getMyApplications(Long userId) {
        StudentProfile student = findStudentProfile(userId);
        return applicationRepository.findByStudentIdOrderByCreatedAtDesc(student.getId()).stream()
                .map(app -> ApplicationMapper.toResponse(app, historyFor(app.getId())))
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public ApplicationResponse createApplication(Long userId, ApplicationRequest request) {
        StudentProfile student = findStudentProfile(userId);
        Company company = findCompany(request.getCompanyId());

        Application application = new Application();
        application.setStudent(student);
        application.setCompany(company);
        application.setAppliedDate(request.getAppliedDate());
        application.setNotes(request.getNotes());
        application.setCurrentStatus(ApplicationStatus.APPLIED);
        Application saved = applicationRepository.save(application);

        recordHistory(saved, ApplicationStatus.APPLIED);

        return ApplicationMapper.toResponse(saved, historyFor(saved.getId()));
    }

    @Override
    @Transactional
    public ApplicationResponse updateApplication(Long userId, Long applicationId, ApplicationRequest request) {
        Application application = findOwnedApplication(userId, applicationId);
        Company company = findCompany(request.getCompanyId());

        application.setCompany(company);
        application.setAppliedDate(request.getAppliedDate());
        application.setNotes(request.getNotes());
        Application saved = applicationRepository.save(application);

        return ApplicationMapper.toResponse(saved, historyFor(saved.getId()));
    }

    @Override
    @Transactional
    public ApplicationResponse updateStatus(Long userId, Long applicationId, ApplicationStatusUpdateRequest request) {
        Application application = findOwnedApplication(userId, applicationId);
        application.setCurrentStatus(request.getStatus());
        Application saved = applicationRepository.save(application);

        recordHistory(saved, request.getStatus());

        return ApplicationMapper.toResponse(saved, historyFor(saved.getId()));
    }

    @Override
    @Transactional
    public void deleteApplication(Long userId, Long applicationId) {
        Application application = findOwnedApplication(userId, applicationId);
        statusHistoryRepository.findByApplicationIdOrderByChangedAtAsc(application.getId())
                .forEach(statusHistoryRepository::delete);
        applicationRepository.delete(application);
    }

    @Override
    @Transactional(readOnly = true)
    public ApplicationSummaryResponse getSummary(Long userId) {
        StudentProfile student = findStudentProfile(userId);
        Long studentId = student.getId();

        long total = applicationRepository.countByStudentId(studentId);
        long offers = applicationRepository.countByStudentIdAndCurrentStatus(studentId, ApplicationStatus.OFFER_RECEIVED);
        long rejected = applicationRepository.countByStudentIdAndCurrentStatus(studentId, ApplicationStatus.REJECTED);
        long active = total - offers - rejected;

        BigDecimal successRate = total == 0
                ? BigDecimal.ZERO
                : BigDecimal.valueOf(offers)
                    .multiply(BigDecimal.valueOf(100))
                    .divide(BigDecimal.valueOf(total), 2, RoundingMode.HALF_UP);

        return ApplicationSummaryResponse.builder()
                .totalApplications(total)
                .activeApplications(active)
                .offers(offers)
                .rejected(rejected)
                .successRate(successRate)
                .build();
    }

    private void recordHistory(Application application, ApplicationStatus status) {
        ApplicationStatusHistory entry = new ApplicationStatusHistory();
        entry.setApplication(application);
        entry.setStatus(status);
        statusHistoryRepository.save(entry);
    }

    private List<ApplicationStatusHistory> historyFor(Long applicationId) {
        return statusHistoryRepository.findByApplicationIdOrderByChangedAtAsc(applicationId);
    }

    private StudentProfile findStudentProfile(Long userId) {
        return studentProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("StudentProfile", "userId", userId));
    }

    private Company findCompany(Long companyId) {
        return companyRepository.findById(companyId)
                .orElseThrow(() -> new ResourceNotFoundException("Company", "id", companyId));
    }

    /**
     * Loads an application and verifies it belongs to the requesting student.
     * Applications owned by someone else are reported as not found rather than
     * forbidden, so callers can't probe for the existence of other students' data.
     */
    private Application findOwnedApplication(Long userId, Long applicationId) {
        StudentProfile student = findStudentProfile(userId);
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application", "id", applicationId));

        if (!application.getStudent().getId().equals(student.getId())) {
            throw new ResourceNotFoundException("Application", "id", applicationId);
        }
        return application;
    }
}
