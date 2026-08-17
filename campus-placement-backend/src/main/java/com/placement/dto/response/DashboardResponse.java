package com.placement.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardResponse {

    // Shared by both student and admin views
    private long totalApplications;
    private long activeApplications;
    private long offers;
    private long rejected;
    private BigDecimal successRate;
    private Map<String, Long> applicationsByStatus;
    private Map<String, Long> applicationsByCompany;
    private Map<String, Long> monthlyApplications;

    // Student-only
    private BigDecimal latestAtsScore;

    // Admin-only
    private Long totalStudents;
    private Long totalCompanies;
    private List<StudentProfileResponse> recentStudents;
}
