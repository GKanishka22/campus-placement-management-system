package com.placement.mapper;

import com.placement.dto.response.ApplicationResponse;
import com.placement.dto.response.ApplicationStatusHistoryResponse;
import com.placement.entity.Application;
import com.placement.entity.ApplicationStatusHistory;

import java.util.List;
import java.util.stream.Collectors;

public class ApplicationMapper {

    private ApplicationMapper() {
    }

    public static ApplicationResponse toResponse(Application application, List<ApplicationStatusHistory> history) {
        return ApplicationResponse.builder()
                .id(application.getId())
                .companyId(application.getCompany().getId())
                .companyName(application.getCompany().getName())
                .companyRole(application.getCompany().getRole())
                .companyLogoUrl(application.getCompany().getLogoUrl())
                .appliedDate(application.getAppliedDate())
                .currentStatus(application.getCurrentStatus())
                .notes(application.getNotes())
                .createdAt(application.getCreatedAt())
                .updatedAt(application.getUpdatedAt())
                .statusHistory(
                        history == null ? List.of() :
                                history.stream().map(ApplicationMapper::toHistoryResponse).collect(Collectors.toList())
                )
                .build();
    }

    public static ApplicationStatusHistoryResponse toHistoryResponse(ApplicationStatusHistory entry) {
        return ApplicationStatusHistoryResponse.builder()
                .status(entry.getStatus())
                .changedAt(entry.getChangedAt())
                .build();
    }
}
