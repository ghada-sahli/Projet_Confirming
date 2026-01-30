package com.quanticfy.confirmin.controller;

import com.quanticfy.confirmin.entity.Utilisateur;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

/**
 * Controller pour tester les endpoints protégés
 */
@RestController
@RequestMapping("/api/test")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class TestController {

    /**
     * Endpoint protégé - accessible uniquement avec un token JWT valide
     * GET /api/test/protected
     */
    @GetMapping("/protected")
    public ResponseEntity<?> testProtectedEndpoint() {
        // Récupère l'utilisateur connecté depuis le contexte de sécurité
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        Utilisateur utilisateur = (Utilisateur) authentication.getPrincipal();

        Map<String, Object> response = new HashMap<>();
        response.put("message", "✅ Accès autorisé ! Vous êtes authentifié.");
        response.put("utilisateur", utilisateur.getLogin());
        response.put("email", utilisateur.getEmail());
        response.put("type", utilisateur.getTypeUtilisateur());
        response.put("id", utilisateur.getId());

        return ResponseEntity.ok(response);
    }

    /**
     * Endpoint protégé - Informations de l'utilisateur connecté
     * GET /api/test/me
     */
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        Utilisateur utilisateur = (Utilisateur) authentication.getPrincipal();

        Map<String, Object> userInfo = new HashMap<>();
        userInfo.put("id", utilisateur.getId());
        userInfo.put("login", utilisateur.getLogin());
        userInfo.put("email", utilisateur.getEmail());
        userInfo.put("telephone", utilisateur.getTelephone());
        userInfo.put("typeUtilisateur", utilisateur.getTypeUtilisateur());
        userInfo.put("statut", utilisateur.getStatut());
        userInfo.put("dateCreation", utilisateur.getDateCreation());
        userInfo.put("dateDerniereConnexion", utilisateur.getDateDerniereConnexion());

        return ResponseEntity.ok(userInfo);
    }

    /**
     * Endpoint protégé réservé aux ADMINISTRATEURS uniquement
     * GET /api/test/admin-only
     */
    @GetMapping("/admin-only")
    public ResponseEntity<?> adminOnlyEndpoint() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        Utilisateur utilisateur = (Utilisateur) authentication.getPrincipal();

        // Vérifier si l'utilisateur est un administrateur
        if (!"ADMINISTRATEUR".equals(utilisateur.getTypeUtilisateur())) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "❌ Accès refusé ! Réservé aux administrateurs.");
            return ResponseEntity.status(403).body(error);
        }

        Map<String, String> response = new HashMap<>();
        response.put("message", "✅ Bienvenue Admin ! Vous avez accès à cette ressource.");
        response.put("admin", utilisateur.getLogin());

        return ResponseEntity.ok(response);
    }

    /**
     * Endpoint public - accessible sans authentification (pour comparaison)
     * GET /api/test/public
     */
    @GetMapping("/public")
    public ResponseEntity<?> publicEndpoint() {
        Map<String, String> response = new HashMap<>();
        response.put("message", "🌍 Endpoint public - accessible sans token JWT");

        return ResponseEntity.ok(response);
    }
}