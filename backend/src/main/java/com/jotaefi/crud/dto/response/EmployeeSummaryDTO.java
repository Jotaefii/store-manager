package com.jotaefi.crud.dto.response;

public record EmployeeSummaryDTO(
        Long total,
        Long active,
        Long vacation,
        Long terminated
) {
}
