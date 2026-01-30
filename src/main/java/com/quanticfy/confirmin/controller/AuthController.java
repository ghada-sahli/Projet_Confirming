package com.quanticfy.confirmin.controller;

import com.quanticfy.confirmin.dto.ErrorResponse;
import com.quanticfy.confirmin.dto.LoginRequest;
import com.quanticfy.confirmin.dto.LoginResponse;
import com.quanticfy.confirmin.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

/**
 * Controller pour gérer l'authentification
 */
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    private final AuthService authService;

    /**
     * Endpoint de connexion
     * POST /api/auth/login
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest loginRequest) {
        try {
            LoginResponse response = authService.login(loginRequest);
            return ResponseEntity.ok(response);
        } catch (UsernameNotFoundException e) {
            ErrorResponse error = new ErrorResponse(
                    "Échec de l'authentification",
                    "Login ou mot de passe incorrect",
                    HttpStatus.UNAUTHORIZED.value()
            );
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        } catch (RuntimeException e) {
            ErrorResponse error = new ErrorResponse(
                    "Erreur d'authentification",
                    e.getMessage(),
                    HttpStatus.UNAUTHORIZED.value()
            );
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        } catch (Exception e) {
            ErrorResponse error = new ErrorResponse(
                    "Erreur serveur",
                    "Une erreur inattendue s'est produite",
                    HttpStatus.INTERNAL_SERVER_ERROR.value()
            );
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    /**
     * Endpoint de test (accessible sans authentification)
     * GET /api/auth/test
     */
    @GetMapping("/test")
    public ResponseEntity<String> test() {
        return ResponseEntity.ok("API Confirming fonctionne correctement ! ✅");
    }

    /**
     * Endpoint protégé (nécessite un token JWT)
     * GET /api/auth/me
     */
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(@RequestHeader("Authorization") String token) {
        try {
            // Enlève "Bearer " du token
            String login = token.substring(7);
            return ResponseEntity.ok("Vous êtes connecté !");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Token invalide");
        }
    }
    @PostMapping("/logout")
    public ResponseEntity<?> logout(
            @RequestHeader("Authorization") String authorizationHeader,
            Authentication authentication) {

        try {
            String login = authentication.getName();

            // Logger l'événement
            System.out.println("🚪 Déconnexion de l'utilisateur: " + login);

            // Optionnel : Mettre à jour la dernière déconnexion
            // (vous pouvez ajouter un champ dateDerniereDeconnexion dans Utilisateur)

            Map<String, String> response = new HashMap<>();
            response.put("message", "Déconnexion réussie");

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Erreur lors de la déconnexion");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
}