package com.placement.repository;

import com.placement.entity.StudentProfile;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface StudentProfileRepository extends JpaRepository<StudentProfile, Long> {
    Optional<StudentProfile> findByUserId(Long userId);
    Optional<StudentProfile> findByUserEmail(String email);

    @Query("SELECT sp FROM StudentProfile sp WHERE :search IS NULL OR :search = '' " +
           "OR LOWER(sp.fullName) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(sp.user.email) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<StudentProfile> search(@Param("search") String search, Pageable pageable);
}
