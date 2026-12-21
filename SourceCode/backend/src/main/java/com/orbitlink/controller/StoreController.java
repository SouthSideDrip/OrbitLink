package com.orbitlink.controller;

import com.orbitlink.dto.StoreRequest.*;
import com.orbitlink.service.StoreService;

import java.util.Map;

import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.ResponseEntity;
import org.springframework.dao.DataIntegrityViolationException;

@RestController
@RequestMapping("/api/store")
public class StoreController {

    private final StoreService storeService;

    public StoreController(StoreService storeService) {
        this.storeService = storeService;
    }

    @PostMapping("/orders")
    public Object createOrder(
        @AuthenticationPrincipal Jwt jwt,
        @RequestBody Checkout request
    ) {

        return storeService.checkout(
            jwt.getSubject(),
            request
        );
    }

    @GetMapping("/orders")
    public Object getOrderHistory(
        @AuthenticationPrincipal Jwt jwt
    ) {

        return storeService.getOrderHistory(
            jwt.getSubject()
        );
    }

    @PostMapping("/questions/{id}")
    public void askQuestion(
        @AuthenticationPrincipal Jwt jwt,
        @PathVariable("id") long id,
        @RequestBody Message request
    ) {

        storeService.askQuestion(
            jwt.getSubject(),
            id,
            request
        );
    }

    @GetMapping("/questions")
    public Object getMyQuestions(
        @AuthenticationPrincipal Jwt jwt
    ) {

        return storeService.getMyQuestions(
            jwt.getSubject()
        );
    }

    @PreAuthorize(
        "@userService.isAdmin(authentication.name)"
    )
    @GetMapping("/admin/questions")
    public Object getAllQuestions() {

        return storeService.getAllQuestions();
    }

    @PreAuthorize(
        "@userService.isAdmin(authentication.name)"
    )
    @PostMapping("/admin/questions/{id}")
    public void answerQuestion(
        @AuthenticationPrincipal Jwt jwt,
        @PathVariable("id") long id,
        @RequestBody Message request
    ) {

        storeService.answerQuestion(
            jwt.getSubject(),
            id,
            request
        );
    }

    @PreAuthorize(
        "@userService.isAdmin(authentication.name)"
    )
    @PostMapping("/admin/services")
    public Object createService(
        @RequestBody Product request
    ) {

        long id = storeService.createService(request);

        return Map.of("id", id);
    }

    @PreAuthorize(
        "@userService.isAdmin(authentication.name)"
    )
    @PutMapping("/admin/stock/{id}")
    public void updateStock(
        @PathVariable("id") long id,
        @RequestBody Stock request
    ) {

        storeService.updateStock(id, request);
    }

    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<?> handleStoreException(
        ResponseStatusException exception
    ) {

        return ResponseEntity
            .status(exception.getStatusCode())
            .body(
                Map.of(
                    "message",
                    String.valueOf(exception.getReason())
                )
            );
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<?> handleDatabaseException() {

        return ResponseEntity
            .status(409)
            .body(
                Map.of(
                    "message",
                    "Invalid or duplicate database values."
                )
            );
    }
    @PreAuthorize(
        "@userService.isAdmin(authentication.name)"
    )
    @DeleteMapping("/admin/services/{id}")
    public void deactivateService(
        @PathVariable("id") long id
    ) {

        storeService.deactivateService(id);
    }

}