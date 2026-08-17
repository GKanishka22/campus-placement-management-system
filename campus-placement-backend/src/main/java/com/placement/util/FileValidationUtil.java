package com.placement.util;

import com.placement.exception.InvalidFileException;
import org.springframework.web.multipart.MultipartFile;

public final class FileValidationUtil {

    private static final long MAX_RESUME_SIZE_BYTES = 5L * 1024 * 1024; // 5MB
    private static final String PDF_CONTENT_TYPE = "application/pdf";

    private FileValidationUtil() {
    }

    public static void validateResume(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new InvalidFileException("Resume file must not be empty");
        }
        if (!PDF_CONTENT_TYPE.equals(file.getContentType())) {
            throw new InvalidFileException("Only PDF files are accepted for resumes");
        }
        String originalName = file.getOriginalFilename();
        if (originalName == null || !originalName.toLowerCase().endsWith(".pdf")) {
            throw new InvalidFileException("Resume file must have a .pdf extension");
        }
        if (file.getSize() > MAX_RESUME_SIZE_BYTES) {
            throw new InvalidFileException("Resume file must be smaller than 5MB");
        }
    }
}
