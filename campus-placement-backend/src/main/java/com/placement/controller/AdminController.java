package com.placement.controller;

import com.placement.dto.response.CompanyResponse;
import com.placement.dto.response.PageResponse;
import com.placement.dto.response.StudentProfileResponse;
import com.placement.service.CompanyService;
import com.placement.service.StudentProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final StudentProfileService studentProfileService;
    private final CompanyService companyService;

    @GetMapping("/students")
    public ResponseEntity<PageResponse<StudentProfileResponse>> getStudents(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(studentProfileService.getAllStudents(search, page, size));
    }

    @DeleteMapping("/students/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
        studentProfileService.deleteStudent(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/companies")
    public ResponseEntity<PageResponse<CompanyResponse>> getCompanies(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size) {
        return ResponseEntity.ok(
                companyService.getCompanies(search, null, null, page, size, "name", "asc")
        );
    }
}
