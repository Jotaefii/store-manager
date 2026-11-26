package com.jotaefi.crud.dto.request;

import jakarta.validation.constraints.NotBlank;

public record DepartmentUpdateDTO(
        @NotBlank(message = "O nome é obrigatório.")
        String name
) {
}
