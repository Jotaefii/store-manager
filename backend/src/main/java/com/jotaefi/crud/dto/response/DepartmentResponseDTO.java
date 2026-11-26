package com.jotaefi.crud.dto.response;

import java.time.LocalDateTime;

import lombok.Builder;

@Builder
public record DepartmentResponseDTO(
        Long id,
        String name,
        LocalDateTime createdAt
) {
}
