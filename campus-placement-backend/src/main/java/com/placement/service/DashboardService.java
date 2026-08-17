package com.placement.service;

import com.placement.dto.response.DashboardResponse;

public interface DashboardService {

    DashboardResponse getStudentDashboard(Long userId);

    DashboardResponse getAdminDashboard();
}
