package com.placement.service;

import com.placement.dto.request.StudentProfileRequest;
import com.placement.dto.response.PageResponse;
import com.placement.dto.response.StudentProfileResponse;
import org.springframework.web.multipart.MultipartFile;

public interface StudentProfileService {

    StudentProfileResponse getMyProfile(Long userId);

    StudentProfileResponse updateMyProfile(Long userId, StudentProfileRequest request);

    StudentProfileResponse updateMyPhoto(Long userId, MultipartFile photo);

    PageResponse<StudentProfileResponse> getAllStudents(String search, int page, int size);

    void deleteStudent(Long studentProfileId);
}
