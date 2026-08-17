package com.placement.repository;

import com.placement.entity.Application;
import com.placement.entity.ApplicationStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByStudentIdOrderByCreatedAtDesc(Long studentId);
    List<Application> findByStudentId(Long studentId);
    long countByStudentIdAndCurrentStatus(Long studentId, ApplicationStatus status);
    long countByStudentId(Long studentId);
}
