package com.placement.mapper;

import com.placement.dto.response.AuthResponse;
import com.placement.entity.StudentProfile;
import com.placement.entity.User;

public class UserMapper {

    private UserMapper() {
    }

    public static AuthResponse toAuthResponse(User user, StudentProfile profile, String token) {
        return AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .fullName(profile != null ? profile.getFullName() : null)
                .email(user.getEmail())
                .role(user.getRole().getName())
                .build();
    }
}
