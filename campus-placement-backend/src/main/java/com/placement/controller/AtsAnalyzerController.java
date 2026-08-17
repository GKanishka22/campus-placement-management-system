package com.placement.controller;

import com.placement.dto.response.AtsAnalysisResponse;
import com.placement.security.UserPrincipal;
import com.placement.service.AtsAnalyzerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/resumes")
@RequiredArgsConstructor
public class AtsAnalyzerController {

    private final AtsAnalyzerService atsAnalyzerService;

    @PostMapping("/{id}/analyze")
    public ResponseEntity<AtsAnalysisResponse> analyze(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id) {
        return ResponseEntity.ok(atsAnalyzerService.analyze(principal.getId(), id));
    }

    @GetMapping("/{id}/analysis")
    public ResponseEntity<AtsAnalysisResponse> getAnalysis(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id) {
        return ResponseEntity.ok(atsAnalyzerService.getAnalysis(principal.getId(), id));
    }
}
