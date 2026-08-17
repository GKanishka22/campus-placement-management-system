package com.placement.mapper;

import com.placement.dto.request.CompanyRequest;
import com.placement.dto.response.CompanyResponse;
import com.placement.entity.Company;

public class CompanyMapper {

    private CompanyMapper() {
    }

    public static CompanyResponse toResponse(Company company) {
        return CompanyResponse.builder()
                .id(company.getId())
                .name(company.getName())
                .logoUrl(company.getLogoUrl())
                .role(company.getRole())
                .packageLpa(company.getPackageLpa())
                .internshipStipend(company.getInternshipStipend())
                .minCgpa(company.getMinCgpa())
                .requiredSkills(company.getRequiredSkills())
                .recruitmentProcess(company.getRecruitmentProcess())
                .officialWebsite(company.getOfficialWebsite())
                .createdAt(company.getCreatedAt())
                .updatedAt(company.getUpdatedAt())
                .build();
    }

    public static Company toEntity(CompanyRequest request) {
        Company company = new Company();
        applyUpdate(company, request);
        return company;
    }

    public static void applyUpdate(Company company, CompanyRequest request) {
        company.setName(request.getName().trim());
        company.setLogoUrl(request.getLogoUrl());
        company.setRole(request.getRole());
        company.setPackageLpa(request.getPackageLpa());
        company.setInternshipStipend(request.getInternshipStipend());
        company.setMinCgpa(request.getMinCgpa());
        company.setRequiredSkills(request.getRequiredSkills());
        company.setRecruitmentProcess(request.getRecruitmentProcess());
        company.setOfficialWebsite(request.getOfficialWebsite());
    }
}
