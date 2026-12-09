package com.jotaefi.crud.dto.response;

public record TokenResponseDTO(
        String token,
        String role,
        long expiration
) {
}
