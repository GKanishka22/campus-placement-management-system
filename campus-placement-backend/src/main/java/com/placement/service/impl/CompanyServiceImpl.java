package com.placement.service.impl;

import com.placement.dto.request.CompanyRequest;
import com.placement.dto.response.CompanyResponse;
import com.placement.dto.response.PageResponse;
import com.placement.entity.Company;
import com.placement.exception.ResourceNotFoundException;
import com.placement.mapper.CompanyMapper;
import com.placement.repository.CompanyRepository;
import com.placement.service.CompanyService;
import com.placement.util.CompanySpecifications;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class CompanyServiceImpl implements CompanyService {

    private static final Set<String> SORTABLE_FIELDS =
            Set.of("name", "packageLpa", "minCgpa", "createdAt");

    private final CompanyRepository companyRepository;

    @Override
    @Transactional(readOnly = true)
    public PageResponse<CompanyResponse> getCompanies(
            String search, BigDecimal minPackage, BigDecimal maxCgpaRequired,
            int page, int size, String sortBy, String sortDirection) {

        String resolvedSortField = SORTABLE_FIELDS.contains(sortBy) ? sortBy : "name";
        Sort.Direction direction = "desc".equalsIgnoreCase(sortDirection)
                ? Sort.Direction.DESC
                : Sort.Direction.ASC;

        Pageable pageable = PageRequest.of(
                Math.max(page, 0),
                Math.min(Math.max(size, 1), 100),
                Sort.by(direction, resolvedSortField)
        );

        Page<Company> companyPage = companyRepository.findAll(
                CompanySpecifications.withFilters(search, minPackage, maxCgpaRequired),
                pageable
        );

        return PageResponse.from(companyPage.map(CompanyMapper::toResponse));
    }

    @Override
    @Transactional(readOnly = true)
    public CompanyResponse getCompanyById(Long id) {
        return CompanyMapper.toResponse(findById(id));
    }

    @Override
    @Transactional
    public CompanyResponse createCompany(CompanyRequest request) {
        Company company = CompanyMapper.toEntity(request);
        Company saved = companyRepository.save(company);
        return CompanyMapper.toResponse(saved);
    }

    @Override
    @Transactional
    public CompanyResponse updateCompany(Long id, CompanyRequest request) {
        Company company = findById(id);
        CompanyMapper.applyUpdate(company, request);
        Company saved = companyRepository.save(company);
        return CompanyMapper.toResponse(saved);
    }

    @Override
    @Transactional
    public void deleteCompany(Long id) {
        Company company = findById(id);
        companyRepository.delete(company);
    }

    private Company findById(Long id) {
        return companyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Company", "id", id));
    }
}
