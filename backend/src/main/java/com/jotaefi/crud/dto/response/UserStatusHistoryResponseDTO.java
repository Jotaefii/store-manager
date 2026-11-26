package com.jotaefi.crud.dto.response;

import com.jotaefi.crud.enums.UserStatus;

import java.time.LocalDateTime;

public record UserStatusHistoryResponseDTO(
        Long id,
        String employeeName,
        UserStatus oldStatus,
        UserStatus newStatus,
        LocalDateTime changeAt
) {
}
