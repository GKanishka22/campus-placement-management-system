package com.placement.service.impl;

import com.placement.dto.response.AtsAnalysisResponse;
import com.placement.entity.Resume;
import com.placement.entity.ResumeAnalysis;
import com.placement.entity.StudentProfile;
import com.placement.exception.ResourceNotFoundException;
import com.placement.mapper.ResumeMapper;
import com.placement.repository.ResumeAnalysisRepository;
import com.placement.repository.ResumeRepository;
import com.placement.repository.StudentProfileRepository;
import com.placement.service.AtsAnalyzerService;
import com.placement.service.FileStorageService;
import com.placement.util.AtsScoringRules;
import com.placement.util.PdfTextExtractor;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
@RequiredArgsConstructor
public class AtsAnalyzerServiceImpl implements AtsAnalyzerService {

    private static final Pattern EMAIL_PATTERN =
            Pattern.compile("[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}");
    private static final Pattern PHONE_PATTERN =
            Pattern.compile("(\\+?\\d{1,3}[-.\\s]?)?\\d{10}");

    // Number of distinct keyword matches in a section required for a full 100 score.
    private static final int FULL_CREDIT_KEYWORD_MATCHES = 3;

    private static final Map<String, String> SECTION_LABELS = new LinkedHashMap<>();
    static {
        SECTION_LABELS.put(AtsScoringRules.CONTACT, "Contact Information");
        SECTION_LABELS.put(AtsScoringRules.EDUCATION, "Education");
        SECTION_LABELS.put(AtsScoringRules.SKILLS, "Skills");
        SECTION_LABELS.put(AtsScoringRules.PROJECTS, "Projects");
        SECTION_LABELS.put(AtsScoringRules.EXPERIENCE, "Experience");
        SECTION_LABELS.put(AtsScoringRules.ACHIEVEMENTS, "Achievements");
    }

    private static final Map<String, String> SECTION_SUGGESTIONS = new LinkedHashMap<>();
    static {
        SECTION_SUGGESTIONS.put(AtsScoringRules.CONTACT,
                "Add a clear email address and phone number near the top of your resume.");
        SECTION_SUGGESTIONS.put(AtsScoringRules.EDUCATION,
                "Include your degree, institution name, and CGPA in a dedicated Education section.");
        SECTION_SUGGESTIONS.put(AtsScoringRules.SKILLS,
                "Add a Skills section listing your programming languages, frameworks, and tools.");
        SECTION_SUGGESTIONS.put(AtsScoringRules.PROJECTS,
                "Describe 2-3 projects with what you built, the tech stack used, and a link if available.");
        SECTION_SUGGESTIONS.put(AtsScoringRules.EXPERIENCE,
                "Add an Experience or Internship section, even if brief, describing your role and impact.");
        SECTION_SUGGESTIONS.put(AtsScoringRules.ACHIEVEMENTS,
                "List any awards, certifications, or hackathon results to strengthen your profile.");
    }

    private final ResumeRepository resumeRepository;
    private final ResumeAnalysisRepository resumeAnalysisRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final FileStorageService fileStorageService;
    private final PdfTextExtractor pdfTextExtractor;

    @Override
    @Transactional
    public AtsAnalysisResponse analyze(Long userId, Long resumeId) {
        Resume resume = findOwnedResume(userId, resumeId);

        String text = extractText(resume);
        String lowerText = text.toLowerCase();

        Map<String, BigDecimal> sectionScores = new LinkedHashMap<>();
        sectionScores.put(AtsScoringRules.CONTACT, scoreContactSection(text));
        for (String section : List.of(
                AtsScoringRules.EDUCATION, AtsScoringRules.SKILLS, AtsScoringRules.PROJECTS,
                AtsScoringRules.EXPERIENCE, AtsScoringRules.ACHIEVEMENTS)) {
            sectionScores.put(section, scoreKeywordSection(lowerText, section));
        }

        BigDecimal atsScore = BigDecimal.ZERO;
        for (Map.Entry<String, Integer> weightEntry : AtsScoringRules.SECTION_WEIGHTS.entrySet()) {
            BigDecimal sectionScore = sectionScores.get(weightEntry.getKey());
            BigDecimal weight = BigDecimal.valueOf(weightEntry.getValue());
            atsScore = atsScore.add(sectionScore.multiply(weight).divide(BigDecimal.valueOf(100), 4, RoundingMode.HALF_UP));
        }
        atsScore = atsScore.setScale(2, RoundingMode.HALF_UP);

        List<String> missingSections = new ArrayList<>();
        List<String> suggestions = new ArrayList<>();
        for (Map.Entry<String, BigDecimal> entry : sectionScores.entrySet()) {
            if (entry.getValue().compareTo(BigDecimal.valueOf(AtsScoringRules.MISSING_SECTION_THRESHOLD)) < 0) {
                missingSections.add(SECTION_LABELS.get(entry.getKey()));
                suggestions.add(SECTION_SUGGESTIONS.get(entry.getKey()));
            }
        }
        if (suggestions.isEmpty()) {
            suggestions.add("Your resume covers all core sections well. Consider tailoring keywords to each job description.");
        }

        ResumeAnalysis analysis = resumeAnalysisRepository.findByResumeId(resume.getId())
                .orElseGet(ResumeAnalysis::new);
        analysis.setResume(resume);
        analysis.setAtsScore(atsScore);
        analysis.setContactScore(sectionScores.get(AtsScoringRules.CONTACT));
        analysis.setEducationScore(sectionScores.get(AtsScoringRules.EDUCATION));
        analysis.setSkillsScore(sectionScores.get(AtsScoringRules.SKILLS));
        analysis.setProjectsScore(sectionScores.get(AtsScoringRules.PROJECTS));
        analysis.setExperienceScore(sectionScores.get(AtsScoringRules.EXPERIENCE));
        analysis.setAchievementsScore(sectionScores.get(AtsScoringRules.ACHIEVEMENTS));
        analysis.setMissingSections(ResumeMapper.writeJsonList(missingSections));
        analysis.setSuggestions(ResumeMapper.writeJsonList(suggestions));

        ResumeAnalysis saved = resumeAnalysisRepository.save(analysis);
        return ResumeMapper.toAnalysisResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public AtsAnalysisResponse getAnalysis(Long userId, Long resumeId) {
        Resume resume = findOwnedResume(userId, resumeId);
        ResumeAnalysis analysis = resumeAnalysisRepository.findByResumeId(resume.getId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "This resume has not been analyzed yet. Run the ATS analysis first."));
        return ResumeMapper.toAnalysisResponse(analysis);
    }

    private BigDecimal scoreContactSection(String text) {
        boolean hasEmail = EMAIL_PATTERN.matcher(text).find();
        Matcher phoneMatcher = PHONE_PATTERN.matcher(text);
        boolean hasPhone = phoneMatcher.find();

        int score = (hasEmail ? 50 : 0) + (hasPhone ? 50 : 0);
        return BigDecimal.valueOf(score);
    }

    private BigDecimal scoreKeywordSection(String lowerText, String section) {
        List<String> keywords = AtsScoringRules.SECTION_KEYWORDS.get(section);
        long matches = keywords.stream().filter(lowerText::contains).count();
        int score = (int) Math.min(100, Math.round((matches * 100.0) / FULL_CREDIT_KEYWORD_MATCHES));
        return BigDecimal.valueOf(score);
    }

    private String extractText(Resume resume) {
        Resource resource = fileStorageService.loadAsResource(resume.getFilePath());
        try {
            return pdfTextExtractor.extractText(resource.getFile());
        } catch (IOException ex) {
            throw new ResourceNotFoundException("Could not access resume file for analysis");
        }
    }

    private StudentProfile findStudentProfile(Long userId) {
        return studentProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("StudentProfile", "userId", userId));
    }

    private Resume findOwnedResume(Long userId, Long resumeId) {
        StudentProfile student = findStudentProfile(userId);
        Resume resume = resumeRepository.findById(resumeId)
                .orElseThrow(() -> new ResourceNotFoundException("Resume", "id", resumeId));

        if (!resume.getStudent().getId().equals(student.getId())) {
            throw new ResourceNotFoundException("Resume", "id", resumeId);
        }
        return resume;
    }
}
