package com.placement.util;

import com.placement.entity.Company;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

public final class CompanySpecifications {

    private CompanySpecifications() {
    }

    public static Specification<Company> withFilters(
            String search, BigDecimal minPackage, BigDecimal maxCgpaRequired) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (search != null && !search.isBlank()) {
                String likePattern = "%" + search.trim().toLowerCase() + "%";
                Predicate nameMatch = cb.like(cb.lower(root.get("name")), likePattern);
                Predicate roleMatch = cb.like(cb.lower(root.get("role")), likePattern);
                predicates.add(cb.or(nameMatch, roleMatch));
            }

            if (minPackage != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("packageLpa"), minPackage));
            }

            // "Am I eligible?" filter: show companies whose minimum CGPA requirement
            // is at or below the CGPA the student passes in.
            if (maxCgpaRequired != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("minCgpa"), maxCgpaRequired));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}
