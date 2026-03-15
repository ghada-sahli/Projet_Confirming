package com.quanticfy.confirmin.controller;

import com.quanticfy.confirmin.dto.ForgotPasswordRequest;
import com.quanticfy.confirmin.dto.ResetPasswordWithCodeRequest;
import com.quanticfy.confirmin.service.PasswordResetService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/password-reset")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class PasswordResetController {

    private final PasswordResetService passwordResetService;

    /**
     * Demander un code de réinitialisation
     * POST /api/password-reset/request
     */
    @PostMapping("/request")
    public ResponseEntity<?> demanderReinitialisation(@RequestBody ForgotPasswordRequest request) {
        try {
            String message = passwordResetService.demanderReinitialisationMotDePasse(request.getEmail());

            Map<String, String> response = new HashMap<>();
            response.put("message", message);

            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    /**
     * Réinitialiser le mot de passe avec le code
     * POST /api/password-reset/reset
     */
    @PostMapping("/reset")
    public ResponseEntity<?> reinitialiserAvecCode(@RequestBody ResetPasswordWithCodeRequest request) {
        try {
            String message = passwordResetService.reinitialiserMotDePasseAvecCode(
                    request.getEmail(),
                    request.getCode(),
                    request.getNouveauMotDePasse(),
                    request.getConfirmationMotDePasse()
            );

            Map<String, String> response = new HashMap<>();
            response.put("message", message);

            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }
}