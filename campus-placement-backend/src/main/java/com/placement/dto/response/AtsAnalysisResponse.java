package com.placement.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AtsAnalysisResponse {

    private Long resumeId;
    private BigDecimal atsScore;
    private BigDecimal contactScore;
    private BigDecimal educationScore;
    private BigDecimal skillsScore;
    private BigDecimal projectsScore;
    private BigDecimal experienceScore;
    private BigDecimal achievementsScore;
    private List<String> missingSections;
    private List<String> suggestions;
    private LocalDateTime analyzedAt;
}
