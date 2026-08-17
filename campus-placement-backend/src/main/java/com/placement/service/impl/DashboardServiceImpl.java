package com.placement.service.impl;

import com.placement.dto.response.DashboardResponse;
import com.placement.dto.response.StudentProfileResponse;
import com.placement.entity.Application;
import com.placement.entity.ApplicationStatus;
import com.placement.entity.Resume;
import com.placement.entity.StudentProfile;
import com.placement.exception.ResourceNotFoundException;
import com.placement.mapper.StudentProfileMapper;
import com.placement.repository.ApplicationRepository;
import com.placement.repository.CompanyRepository;
import com.placement.repository.ResumeAnalysisRepository;
import com.placement.repository.ResumeRepository;
import com.placement.repository.StudentProfileRepository;
import com.placement.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.format.DateTimeFormatter;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private static final DateTimeFormatter MONTH_FORMAT = DateTimeFormatter.ofPattern("yyyy-MM");
    private static final int TOP_COMPANIES_LIMIT = 5;
    private static final int RECENT_STUDENTS_LIMIT = 5;

    private final ApplicationRepository applicationRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final ResumeRepository resumeRepository;
    private final ResumeAnalysisRepository resumeAnalysisRepository;
    private final CompanyRepository companyRepository;

    @Override
    @Transactional(readOnly = true)
    public DashboardResponse getStudentDashboard(Long userId) {
        StudentProfile student = studentProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("StudentProfile", "userId", userId));

        List<Application> applications = applicationRepository.findByStudentIdOrderByCreatedAtDesc(student.getId());
        DashboardResponse.DashboardResponseBuilder builder = buildStatsFromApplications(applications);

        resumeRepository.findTopByStudentIdOrderByVersionDesc(student.getId())
                .flatMap(resume -> resumeAnalysisRepository.findByResumeId(resume.getId()))
                .ifPresent(analysis -> builder.latestAtsScore(analysis.getAtsScore()));

        return builder.build();
    }

    @Override
    @Transactional(readOnly = true)
    public DashboardResponse getAdminDashboard() {
        List<Application> applications = applicationRepository.findAll();
        DashboardResponse.DashboardResponseBuilder builder = buildStatsFromApplications(applications);

        builder.totalStudents(studentProfileRepository.count());
        builder.totalCompanies(companyRepository.count());

        List<StudentProfileResponse> recentStudents =
                studentProfileRepository.findAll(
                                PageRequest.of(0, RECENT_STUDENTS_LIMIT, Sort.by(Sort.Direction.DESC, "createdAt"))
                        ).getContent().stream()
                        .map(StudentProfileMapper::toResponse)
                        .collect(Collectors.toList());
        builder.recentStudents(recentStudents);

        return builder.build();
    }

    private DashboardResponse.DashboardResponseBuilder buildStatsFromApplications(List<Application> applications) {
        long total = applications.size();
        long offers = applications.stream()
                .filter(a -> a.getCurrentStatus() == ApplicationStatus.OFFER_RECEIVED)
                .count();
        long rejected = applications.stream()
                .filter(a -> a.getCurrentStatus() == ApplicationStatus.REJECTED)
                .count();
        long active = total - offers - rejected;

        BigDecimal successRate = total == 0
                ? BigDecimal.ZERO
                : BigDecimal.valueOf(offers)
                    .multiply(BigDecimal.valueOf(100))
                    .divide(BigDecimal.valueOf(total), 2, RoundingMode.HALF_UP);

        Map<String, Long> byStatus = applications.stream()
                .collect(Collectors.groupingBy(
                        a -> a.getCurrentStatus().name(),
                        LinkedHashMap::new,
                        Collectors.counting()
                ));

        Map<String, Long> byCompany = applications.stream()
                .collect(Collectors.groupingBy(a -> a.getCompany().getName(), Collectors.counting()))
                .entrySet().stream()
                .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
                .limit(TOP_COMPANIES_LIMIT)
                .collect(Collectors.toMap(
                        Map.Entry::getKey, Map.Entry::getValue, (a, b) -> a, LinkedHashMap::new
                ));

        Map<String, Long> byMonth = applications.stream()
                .filter(a -> a.getAppliedDate() != null)
                .collect(Collectors.groupingBy(
                        a -> a.getAppliedDate().format(MONTH_FORMAT),
                        Collectors.counting()
                ))
                .entrySet().stream()
                .sorted(Map.Entry.comparingByKey())
                .collect(Collectors.toMap(
                        Map.Entry::getKey, Map.Entry::getValue, (a, b) -> a, LinkedHashMap::new
                ));

        return DashboardResponse.builder()
                .totalApplications(total)
                .activeApplications(active)
                .offers(offers)
                .rejected(rejected)
                .successRate(successRate)
                .applicationsByStatus(byStatus)
                .applicationsByCompany(byCompany)
                .monthlyApplications(byMonth);
    }
}
