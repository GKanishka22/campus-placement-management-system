package com.placement.util;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Central home for the rule-based ATS scoring weights and the keyword sets used
 * to detect whether each resume section is present. Weights sum to 100 and are
 * kept here so they can be tuned without touching the scoring service logic.
 */
public final class AtsScoringRules {

    private AtsScoringRules() {
    }

    public static final String CONTACT = "CONTACT";
    public static final String EDUCATION = "EDUCATION";
    public static final String SKILLS = "SKILLS";
    public static final String PROJECTS = "PROJECTS";
    public static final String EXPERIENCE = "EXPERIENCE";
    public static final String ACHIEVEMENTS = "ACHIEVEMENTS";

    public static final Map<String, Integer> SECTION_WEIGHTS = new LinkedHashMap<>();
    static {
        SECTION_WEIGHTS.put(CONTACT, 10);
        SECTION_WEIGHTS.put(EDUCATION, 15);
        SECTION_WEIGHTS.put(SKILLS, 20);
        SECTION_WEIGHTS.put(PROJECTS, 25);
        SECTION_WEIGHTS.put(EXPERIENCE, 20);
        SECTION_WEIGHTS.put(ACHIEVEMENTS, 10);
    }

    // A section is reported as "missing" in the response when its own score
    // falls below this threshold (out of 100), regardless of its weight.
    public static final int MISSING_SECTION_THRESHOLD = 40;

    public static final Map<String, List<String>> SECTION_KEYWORDS = new LinkedHashMap<>();
    static {
        SECTION_KEYWORDS.put(EDUCATION, List.of(
                "education", "b.tech", "btech", "bachelor", "university", "college",
                "cgpa", "gpa", "degree", "institute", "m.tech", "mtech"
        ));
        SECTION_KEYWORDS.put(SKILLS, List.of(
                "skills", "technical skills", "programming languages", "technologies",
                "tools", "frameworks", "java", "python", "javascript", "react", "sql"
        ));
        SECTION_KEYWORDS.put(PROJECTS, List.of(
                "project", "projects", "built", "developed", "implemented", "github.com"
        ));
        SECTION_KEYWORDS.put(EXPERIENCE, List.of(
                "experience", "internship", "intern", "employed", "work history",
                "professional experience", "company"
        ));
        SECTION_KEYWORDS.put(ACHIEVEMENTS, List.of(
                "achievement", "achievements", "award", "certification", "certificate",
                "hackathon", "rank", "winner", "qualified"
        ));
    }
}
