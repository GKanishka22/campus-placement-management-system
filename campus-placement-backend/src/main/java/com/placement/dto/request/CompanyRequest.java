package com.placement.dto.request;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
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
public class CompanyRequest {

    @NotBlank(message = "Company name is required")
    @Size(max = 150, message = "Company name must be at most 150 characters")
    private String name;

    @Size(max = 255, message = "Logo URL must be at most 255 characters")
    private String logoUrl;

    @Size(max = 150, message = "Role must be at most 150 characters")
    private String role;

    @DecimalMin(value = "0.0", message = "Package cannot be negative")
    @DecimalMax(value = "9999.99", message = "Package is too large")
    private BigDecimal packageLpa;

    @DecimalMin(value = "0.0", message = "Internship stipend cannot be negative")
    private BigDecimal internshipStipend;

    @DecimalMin(value = "0.0", message = "Minimum CGPA cannot be negative")
    @DecimalMax(value = "10.0", message = "Minimum CGPA cannot exceed 10.0")
    private BigDecimal minCgpa;

    @Size(max = 1000, message = "Required skills must be at most 1000 characters")
    private String requiredSkills;

    @Size(max = 1000, message = "Recruitment process must be at most 1000 characters")
    private String recruitmentProcess;

    @Pattern(
        regexp = "^$|^https?://.*$",
        message = "Official website must be a valid URL"
    )
    private String officialWebsite;
}
