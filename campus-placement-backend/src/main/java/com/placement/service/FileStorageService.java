package com.placement.service;

import org.springframework.core.io.Resource;
import org.springframework.web.multipart.MultipartFile;

public interface FileStorageService {

    /**
     * Stores a file under the given subdirectory and returns a relative path/key
     * that can be persisted in the database (works for local paths today and
     * S3 object keys later — the DB schema doesn't need to change).
     */
    String store(MultipartFile file, String subdirectory, String fileNamePrefix);

    Resource loadAsResource(String relativePath);

    void delete(String relativePath);
}
