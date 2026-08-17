package com.placement.mapper;

import com.placement.dto.response.AtsAnalysisResponse;
import com.placement.dto.response.ResumeResponse;
import com.placement.entity.Resume;
import com.placement.entity.ResumeAnalysis;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.util.Collections;
import java.util.List;

public class ResumeMapper {

    private static final ObjectMapper JSON = new ObjectMapper();

    private ResumeMapper() {
    }

    public static ResumeResponse toResponse(Resume resume, boolean analyzed) {
        return ResumeResponse.builder()
                .id(resume.getId())
                .fileName(resume.getFileName())
                .version(resume.getVersion())
                .uploadedAt(resume.getUploadedAt())
                .analyzed(analyzed)
                .build();
    }

    public static AtsAnalysisResponse toAnalysisResponse(ResumeAnalysis analysis) {
        return AtsAnalysisResponse.builder()
                .resumeId(analysis.getResume().getId())
                .atsScore(analysis.getAtsScore())
                .contactScore(analysis.getContactScore())
                .educationScore(analysis.getEducationScore())
                .skillsScore(analysis.getSkillsScore())
                .projectsScore(analysis.getProjectsScore())
                .experienceScore(analysis.getExperienceScore())
                .achievementsScore(analysis.getAchievementsScore())
                .missingSections(readJsonList(analysis.getMissingSections()))
                .suggestions(readJsonList(analysis.getSuggestions()))
                .analyzedAt(analysis.getAnalyzedAt())
                .build();
    }

    public static String writeJsonList(List<String> values) {
        try {
            return JSON.writeValueAsString(values == null ? List.of() : values);
        } catch (Exception ex) {
            return "[]";
        }
    }

    private static List<String> readJsonList(String json) {
        if (json == null || json.isBlank()) {
            return Collections.emptyList();
        }
        try {
            return JSON.readValue(json, new TypeReference<List<String>>() {
            });
        } catch (Exception ex) {
            return Collections.emptyList();
        }
    }
}
