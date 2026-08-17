package com.placement.service.impl;

import com.placement.config.FileStorageConfig;
import com.placement.exception.InvalidFileException;
import com.placement.exception.ResourceNotFoundException;
import com.placement.service.FileStorageService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class LocalFileStorageServiceImpl implements FileStorageService {

    private final FileStorageConfig fileStorageConfig;

    @Override
    public String store(MultipartFile file, String subdirectory, String fileNamePrefix) {
        if (file == null || file.isEmpty()) {
            throw new InvalidFileException("Uploaded file must not be empty");
        }

        String originalName = StringUtils.cleanPath(
                file.getOriginalFilename() != null ? file.getOriginalFilename() : "file"
        );
        String extension = "";
        int dotIndex = originalName.lastIndexOf('.');
        if (dotIndex >= 0) {
            extension = originalName.substring(dotIndex);
        }

        String storedFileName = fileNamePrefix + "_" + UUID.randomUUID() + extension;

        try {
            Path targetDir = Paths.get(fileStorageConfig.getBaseDir(), subdirectory).toAbsolutePath().normalize();
            Files.createDirectories(targetDir);

            Path targetFile = targetDir.resolve(storedFileName).normalize();
            if (!targetFile.getParent().equals(targetDir)) {
                throw new InvalidFileException("Invalid file path detected");
            }

            file.transferTo(targetFile);
            log.info("Stored file at {}", targetFile);

            return subdirectory + "/" + storedFileName;
        } catch (IOException ex) {
            throw new InvalidFileException("Failed to store file: " + ex.getMessage());
        }
    }

    @Override
    public Resource loadAsResource(String relativePath) {
        try {
            Path filePath = Paths.get(fileStorageConfig.getBaseDir()).resolve(relativePath).normalize();
            Resource resource = new UrlResource(filePath.toUri());
            if (!resource.exists() || !resource.isReadable()) {
                throw new ResourceNotFoundException("File not found: " + relativePath);
            }
            return resource;
        } catch (MalformedURLException ex) {
            throw new ResourceNotFoundException("File not found: " + relativePath);
        }
    }

    @Override
    public void delete(String relativePath) {
        if (relativePath == null || relativePath.isBlank()) {
            return;
        }
        try {
            Path filePath = Paths.get(fileStorageConfig.getBaseDir()).resolve(relativePath).normalize();
            Files.deleteIfExists(filePath);
        } catch (IOException ex) {
            log.warn("Could not delete file {}: {}", relativePath, ex.getMessage());
        }
    }
}
