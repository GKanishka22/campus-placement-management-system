package com.placement.service;

import com.placement.dto.response.AtsAnalysisResponse;

public interface AtsAnalyzerService {

    AtsAnalysisResponse analyze(Long userId, Long resumeId);

    AtsAnalysisResponse getAnalysis(Long userId, Long resumeId);
}
