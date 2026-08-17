package com.placement.config;

import lombok.Getter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

@Getter
@Configuration
public class FileStorageConfig {

    @Value("${app.storage.local.base-dir:./uploads}")
    private String baseDir;

    @Value("${app.storage.local.profile-photos-subdir:profile-photos}")
    private String profilePhotosSubdir;

    @Value("${app.storage.local.resumes-subdir:resumes}")
    private String resumesSubdir;
}
