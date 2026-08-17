package com.placement.service;

import com.placement.dto.request.CompanyRequest;
import com.placement.dto.response.CompanyResponse;
import com.placement.dto.response.PageResponse;

import java.math.BigDecimal;

public interface CompanyService {

    PageResponse<CompanyResponse> getCompanies(
            String search, BigDecimal minPackage, BigDecimal maxCgpaRequired,
            int page, int size, String sortBy, String sortDirection
    );

    CompanyResponse getCompanyById(Long id);

    CompanyResponse createCompany(CompanyRequest request);

    CompanyResponse updateCompany(Long id, CompanyRequest request);

    void deleteCompany(Long id);
}
