package com.jotaefi.crud.dto.request;

import jakarta.validation.constraints.*;

public record EmployeeUpdateDTO(
        @NotBlank(message = "O nome é obrigatório.")
        String name,

        @NotBlank(message = "O e-mail é obrigatório.")
        @Email(message = "Informe um e-mail válido.")
        String email,

        @NotNull(message = "O departamento é obrigatório.")
        @Positive(message = "O ID do departamento deve ser positivo.")
        Long departmentId
) {
}
