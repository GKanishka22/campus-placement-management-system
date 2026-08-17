package com.placement.service;

import com.placement.dto.request.ApplicationRequest;
import com.placement.dto.request.ApplicationStatusUpdateRequest;
import com.placement.dto.response.ApplicationResponse;
import com.placement.dto.response.ApplicationSummaryResponse;

import java.util.List;

public interface ApplicationService {

    List<ApplicationResponse> getMyApplications(Long userId);

    ApplicationResponse createApplication(Long userId, ApplicationRequest request);

    ApplicationResponse updateApplication(Long userId, Long applicationId, ApplicationRequest request);

    ApplicationResponse updateStatus(Long userId, Long applicationId, ApplicationStatusUpdateRequest request);

    void deleteApplication(Long userId, Long applicationId);

    ApplicationSummaryResponse getSummary(Long userId);
}
