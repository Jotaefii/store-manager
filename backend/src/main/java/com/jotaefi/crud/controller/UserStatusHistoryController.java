package com.jotaefi.crud.controller;

import com.jotaefi.crud.dto.response.UserStatusHistoryResponseDTO;
import com.jotaefi.crud.service.UserStatusHistoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/status-history")
@RequiredArgsConstructor
public class UserStatusHistoryController {

    private final UserStatusHistoryService historyService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Page<UserStatusHistoryResponseDTO>> findAll(Pageable pageable) {
        return ResponseEntity.ok(historyService.findAll(pageable));
    }
}
