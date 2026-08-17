package com.placement.repository;

import com.placement.entity.Resume;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ResumeRepository extends JpaRepository<Resume, Long> {
    List<Resume> findByStudentIdOrderByVersionDesc(Long studentId);
    Optional<Resume> findTopByStudentIdOrderByVersionDesc(Long studentId);
}
