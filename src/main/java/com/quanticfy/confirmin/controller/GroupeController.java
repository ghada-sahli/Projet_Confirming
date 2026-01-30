package com.quanticfy.confirmin.controller;

import com.quanticfy.confirmin.entity.Groupe;
import com.quanticfy.confirmin.entity.Utilisateur;
import com.quanticfy.confirmin.repository.GroupeRepository;
import com.quanticfy.confirmin.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/groupes")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class GroupeController {

    private final GroupeRepository groupeRepository;
    private final UtilisateurRepository utilisateurRepository;

    /**
     * Récupère tous les groupes
     */
    @GetMapping
    public ResponseEntity<List<Groupe>> getAllGroupes() {
        return ResponseEntity.ok(groupeRepository.findAll());
    }

    /**
     * Récupère tous les groupes avec le nombre d'utilisateurs
     */
    @GetMapping("/with-users")
    public ResponseEntity<List<Map<String, Object>>> getAllGroupesWithUsers() {
        List<Groupe> groupes = groupeRepository.findAll();

        List<Map<String, Object>> result = groupes.stream().map(groupe -> {
            Map<String, Object> map = new HashMap<>();
            map.put("id", groupe.getId());
            map.put("nomGroupe", groupe.getNomGroupe());
            map.put("description", groupe.getDescription());
            map.put("actif", groupe.getActif());

            // Compter les utilisateurs
            Long count = utilisateurRepository.countByGroupe(groupe);
            map.put("nombreUtilisateurs", count);

            return map;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(result);
    }

    /**
     * Récupère les utilisateurs d'un groupe
     */
    @GetMapping("/{groupeId}/users")
    public ResponseEntity<List<Utilisateur>> getUsersByGroupe(@PathVariable Long groupeId) {
        Groupe groupe = groupeRepository.findById(groupeId)
                .orElseThrow(() -> new RuntimeException("Groupe non trouvé"));

        List<Utilisateur> users = utilisateurRepository.findByGroupe(groupe);
        return ResponseEntity.ok(users);
    }

    /**
     * Ajoute des utilisateurs à un groupe
     */
    @PostMapping("/{groupeId}/users")
    public ResponseEntity<?> addUsersToGroupe(
            @PathVariable Long groupeId,
            @RequestBody Map<String, List<Long>> body) {

        try {
            Groupe groupe = groupeRepository.findById(groupeId)
                    .orElseThrow(() -> new RuntimeException("Groupe non trouvé"));

            List<Long> userIds = body.get("userIds");

            for (Long userId : userIds) {
                Utilisateur user = utilisateurRepository.findById(userId)
                        .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
                user.setGroupe(groupe);
                utilisateurRepository.save(user);
            }

            Map<String, String> response = new HashMap<>();
            response.put("message", "Utilisateurs ajoutés au groupe");

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    /**
     * Retire un utilisateur d'un groupe
     */
    @DeleteMapping("/{groupeId}/users/{userId}")
    public ResponseEntity<?> removeUserFromGroupe(
            @PathVariable Long groupeId,
            @PathVariable Long userId) {

        try {
            Utilisateur user = utilisateurRepository.findById(userId)
                    .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

            user.setGroupe(null);
            utilisateurRepository.save(user);

            Map<String, String> response = new HashMap<>();
            response.put("message", "Utilisateur retiré du groupe");

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    /**
     * Crée un nouveau groupe
     */
    @PostMapping
    public ResponseEntity<?> createGroupe(@RequestBody Groupe groupe) {
        try {
            if (groupeRepository.existsByNomGroupe(groupe.getNomGroupe())) {
                Map<String, String> error = new HashMap<>();
                error.put("message", "Ce nom de groupe existe déjà");
                return ResponseEntity.badRequest().body(error);
            }

            groupe.setActif(true);
            Groupe saved = groupeRepository.save(groupe);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Groupe créé avec succès");
            response.put("groupe", saved);

            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Erreur lors de la création du groupe");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    /**
     * Met à jour un groupe
     */
    @PutMapping("/{id}")
    public ResponseEntity<?> updateGroupe(@PathVariable Long id, @RequestBody Groupe groupeData) {
        try {
            Groupe groupe = groupeRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Groupe non trouvé"));

            if (!groupe.getNomGroupe().equals(groupeData.getNomGroupe()) &&
                    groupeRepository.existsByNomGroupe(groupeData.getNomGroupe())) {
                Map<String, String> error = new HashMap<>();
                error.put("message", "Ce nom de groupe existe déjà");
                return ResponseEntity.badRequest().body(error);
            }

            groupe.setNomGroupe(groupeData.getNomGroupe());
            groupe.setDescription(groupeData.getDescription());

            Groupe updated = groupeRepository.save(groupe);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Groupe modifié avec succès");
            response.put("groupe", updated);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    /**
     * Active/Désactive un groupe
     */
    @PutMapping("/{id}/toggle")
    public ResponseEntity<?> toggleActivation(@PathVariable Long id, @RequestBody Map<String, Boolean> body) {
        try {
            Groupe groupe = groupeRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Groupe non trouvé"));

            groupe.setActif(body.get("actif"));
            groupeRepository.save(groupe);

            Map<String, String> response = new HashMap<>();
            response.put("message", "Statut du groupe mis à jour");

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }
}