package com.placement.dto.request;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StudentProfileRequest {

    @Size(min = 2, max = 150, message = "Full name must be between 2 and 150 characters")
    private String fullName;

    @Size(max = 200, message = "College name must be at most 200 characters")
    private String college;

    @Size(max = 100, message = "Branch must be at most 100 characters")
    private String branch;

    @Min(value = 2020, message = "Graduation year must be 2020 or later")
    @Max(value = 2035, message = "Graduation year must be 2035 or earlier")
    private Integer graduationYear;

    @DecimalMin(value = "0.0", message = "CGPA cannot be negative")
    @DecimalMax(value = "10.0", message = "CGPA cannot exceed 10.0")
    private BigDecimal cgpa;

    @Size(max = 1000, message = "Skills must be at most 1000 characters")
    private String skills;

    @Pattern(
        regexp = "^$|^https?://(www\\.)?linkedin\\.com/.*$",
        message = "LinkedIn URL must be a valid linkedin.com URL"
    )
    private String linkedinUrl;

    @Pattern(
        regexp = "^$|^https?://(www\\.)?github\\.com/.*$",
        message = "GitHub URL must be a valid github.com URL"
    )
    private String githubUrl;
}
