package com.quanticfy.confirmin.controller;

import com.quanticfy.confirmin.dto.*;
import com.quanticfy.confirmin.entity.Utilisateur;
import com.quanticfy.confirmin.service.UtilisateurService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Controller pour gérer les utilisateurs (CRUD)
 * Accessible principalement par les administrateurs
 */
@RestController
@RequestMapping("/api/utilisateurs")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class UtilisateurController {

    private final UtilisateurService utilisateurService;

    /**
     * Liste tous les utilisateurs
     * GET /api/utilisateurs
     */
    @GetMapping
    public ResponseEntity<List<Utilisateur>> getAllUtilisateurs() {
        List<Utilisateur> utilisateurs = utilisateurService.getAllUtilisateurs();
        return ResponseEntity.ok(utilisateurs);
    }

    /**
     * Récupère un utilisateur par son ID
     * GET /api/utilisateurs/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getUtilisateurById(@PathVariable Long id) {
        try {
            Utilisateur utilisateur = utilisateurService.getUtilisateurById(id);
            return ResponseEntity.ok(utilisateur);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    /**
     * Crée un nouvel utilisateur
     * POST /api/utilisateurs
     */
    @PostMapping
    public ResponseEntity<?> createUtilisateur(@Valid @RequestBody CreateUtilisateurRequest request) {
        try {
            Utilisateur utilisateur = utilisateurService.createUtilisateur(request);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Utilisateur créé avec succès");
            response.put("utilisateur", utilisateur);

            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Met à jour un utilisateur
     * PUT /api/utilisateurs/{id}
     */
    @PutMapping("/{id}")
    public ResponseEntity<?> updateUtilisateur(
            @PathVariable Long id,
            @Valid @RequestBody UpdateUtilisateurRequest request) {
        try {
            Utilisateur utilisateur = utilisateurService.updateUtilisateur(id, request);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Utilisateur modifié avec succès");
            response.put("utilisateur", utilisateur);

            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Bloque un utilisateur
     * PUT /api/utilisateurs/{id}/bloquer
     */
    @PutMapping("/{id}/bloquer")
    public ResponseEntity<?> bloquerUtilisateur(@PathVariable Long id) {
        try {
            Utilisateur utilisateur = utilisateurService.bloquerUtilisateur(id);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Utilisateur bloqué avec succès");
            response.put("utilisateur", utilisateur);

            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Débloque un utilisateur
     * PUT /api/utilisateurs/{id}/debloquer
     */
    @PutMapping("/{id}/debloquer")
    public ResponseEntity<?> debloquerUtilisateur(@PathVariable Long id) {
        try {
            Utilisateur utilisateur = utilisateurService.debloquerUtilisateur(id);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Utilisateur débloqué avec succès");
            response.put("utilisateur", utilisateur);

            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Réinitialise le mot de passe d'un utilisateur (admin uniquement)
     * POST /api/utilisateurs/reset-password
     */
    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        try {
            utilisateurService.resetPassword(request.getLogin());

            Map<String, String> response = new HashMap<>();
            response.put("message", "Mot de passe réinitialisé avec succès. L'utilisateur devra changer son mot de passe à la prochaine connexion.");

            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Change le mot de passe de l'utilisateur connecté
     * POST /api/utilisateurs/change-password
     */
    @PostMapping("/change-password")
    public ResponseEntity<?> changePassword(@Valid @RequestBody ChangePasswordRequest request) {
        try {
            // Récupérer l'utilisateur connecté
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String login = authentication.getName();

            utilisateurService.changePassword(login, request);

            Map<String, String> response = new HashMap<>();
            response.put("message", "Mot de passe changé avec succès");

            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Vérifie si l'utilisateur doit changer son mot de passe
     * GET /api/utilisateurs/doit-changer-password
     */
    @GetMapping("/doit-changer-password")
    public ResponseEntity<?> doitChangerMotDePasse() {
        try {
            // Récupérer l'utilisateur connecté
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String login = authentication.getName();

            boolean doitChanger = utilisateurService.doitChangerMotDePasse(login);

            Map<String, Object> response = new HashMap<>();
            response.put("doitChanger", doitChanger);
            response.put("login", login);

            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Récupère les informations de l'utilisateur connecté
     * GET /api/utilisateurs/me
     */
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            Utilisateur utilisateur = (Utilisateur) authentication.getPrincipal();

            Map<String, Object> userInfo = new HashMap<>();
            userInfo.put("id", utilisateur.getId());
            userInfo.put("login", utilisateur.getLogin());
            userInfo.put("email", utilisateur.getEmail());
            userInfo.put("telephone", utilisateur.getTelephone());
            userInfo.put("typeUtilisateur", utilisateur.getTypeUtilisateur());
            userInfo.put("statut", utilisateur.getStatut());
            userInfo.put("premiereConnexion", utilisateur.getPremiereConnexion());
            userInfo.put("dateCreation", utilisateur.getDateCreation());
            userInfo.put("dateDerniereConnexion", utilisateur.getDateDerniereConnexion());

            if (utilisateur.getGroupe() != null) {
                userInfo.put("groupeId", utilisateur.getGroupe().getId());
                userInfo.put("groupeNom", utilisateur.getGroupe().getNomGroupe());
            }

            if (utilisateur.getBanque() != null) {
                userInfo.put("banqueId", utilisateur.getBanque().getId());
                userInfo.put("banqueNom", utilisateur.getBanque().getNom());
            }

            return ResponseEntity.ok(userInfo);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Erreur lors de la récupération de l'utilisateur connecté");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
}