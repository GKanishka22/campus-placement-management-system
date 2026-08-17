package com.placement.dto.response;

import com.placement.entity.ApplicationStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApplicationResponse {

    private Long id;
    private Long companyId;
    private String companyName;
    private String companyRole;
    private String companyLogoUrl;
    private LocalDate appliedDate;
    private ApplicationStatus currentStatus;
    private String notes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<ApplicationStatusHistoryResponse> statusHistory;
}
