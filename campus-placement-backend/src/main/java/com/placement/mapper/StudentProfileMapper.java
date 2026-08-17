package com.placement.mapper;

import com.placement.dto.request.StudentProfileRequest;
import com.placement.dto.response.StudentProfileResponse;
import com.placement.entity.StudentProfile;

public class StudentProfileMapper {

    private StudentProfileMapper() {
    }

    public static StudentProfileResponse toResponse(StudentProfile profile) {
        return StudentProfileResponse.builder()
                .id(profile.getId())
                .email(profile.getUser().getEmail())
                .fullName(profile.getFullName())
                .college(profile.getCollege())
                .branch(profile.getBranch())
                .graduationYear(profile.getGraduationYear())
                .cgpa(profile.getCgpa())
                .skills(profile.getSkills())
                .linkedinUrl(profile.getLinkedinUrl())
                .githubUrl(profile.getGithubUrl())
                .profilePhotoUrl(profile.getProfilePhotoUrl())
                .createdAt(profile.getCreatedAt())
                .updatedAt(profile.getUpdatedAt())
                .build();
    }

    public static void applyUpdate(StudentProfile profile, StudentProfileRequest request) {
        if (request.getFullName() != null) {
            profile.setFullName(request.getFullName().trim());
        }
        if (request.getCollege() != null) {
            profile.setCollege(request.getCollege().trim());
        }
        if (request.getBranch() != null) {
            profile.setBranch(request.getBranch().trim());
        }
        if (request.getGraduationYear() != null) {
            profile.setGraduationYear(request.getGraduationYear());
        }
        if (request.getCgpa() != null) {
            profile.setCgpa(request.getCgpa());
        }
        if (request.getSkills() != null) {
            profile.setSkills(request.getSkills().trim());
        }
        if (request.getLinkedinUrl() != null) {
            profile.setLinkedinUrl(request.getLinkedinUrl().trim());
        }
        if (request.getGithubUrl() != null) {
            profile.setGithubUrl(request.getGithubUrl().trim());
        }
    }
}
