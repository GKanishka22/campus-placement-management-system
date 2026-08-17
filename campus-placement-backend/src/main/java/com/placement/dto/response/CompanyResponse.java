package com.placement.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CompanyResponse {

    private Long id;
    private String name;
    private String logoUrl;
    private String role;
    private BigDecimal packageLpa;
    private BigDecimal internshipStipend;
    private BigDecimal minCgpa;
    private String requiredSkills;
    private String recruitmentProcess;
    private String officialWebsite;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
