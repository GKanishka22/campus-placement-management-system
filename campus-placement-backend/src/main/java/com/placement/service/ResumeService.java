package com.placement.service;

import com.placement.dto.response.ResumeResponse;
import org.springframework.core.io.Resource;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface ResumeService {

    List<ResumeResponse> getMyResumes(Long userId);

    ResumeResponse uploadResume(Long userId, MultipartFile file);

    Resource downloadResume(Long userId, Long resumeId);

    String getResumeFileName(Long userId, Long resumeId);

    void deleteResume(Long userId, Long resumeId);
}
