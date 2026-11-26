package com.jotaefi.crud.service;

import com.jotaefi.crud.dto.response.UserStatusHistoryResponseDTO;
import com.jotaefi.crud.repository.UserStatusHistoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserStatusHistoryService {

    private final UserStatusHistoryRepository historyRepository;

    public Page<UserStatusHistoryResponseDTO> findAll(Pageable pageable) {
        return historyRepository.findAll(pageable)
                .map(h -> new UserStatusHistoryResponseDTO(
                        h.getId(),
                        h.getEmployee().getUser().getName(),
                        h.getOldStatus(),
                        h.getNewStatus(),
                        h.getChangeAt()
                ));
    }
}
