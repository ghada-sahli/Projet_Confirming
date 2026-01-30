package com.quanticfy.confirmin.controller;

import com.quanticfy.confirmin.entity.Parametre;
import com.quanticfy.confirmin.service.ParametreService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Controller pour gérer les paramètres système
 * Accessible uniquement par les administrateurs
 */
@RestController
@RequestMapping("/api/parametres")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class ParametreController {

    private final ParametreService parametreService;

    /**
     * Récupère tous les paramètres
     * GET /api/parametres
     */
    @GetMapping
    public ResponseEntity<List<Parametre>> getAllParametres() {
        List<Parametre> parametres = parametreService.getAllParametres();
        return ResponseEntity.ok(parametres);
    }

    /**
     * Récupère un paramètre par son code
     * GET /api/parametres/{code}
     */
    @GetMapping("/{code}")
    public ResponseEntity<?> getParametreByCode(@PathVariable String code) {
        try {
            Parametre parametre = parametreService.getParametre(code);
            return ResponseEntity.ok(parametre);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(404).body(error);
        }
    }

    /**
     * Récupère les paramètres par type
     * GET /api/parametres/type/{type}
     */
    @GetMapping("/type/{type}")
    public ResponseEntity<List<Parametre>> getParametresByType(@PathVariable String type) {
        List<Parametre> parametres = parametreService.getParametresByType(type);
        return ResponseEntity.ok(parametres);
    }

    /**
     * Met à jour la valeur d'un paramètre
     * PUT /api/parametres/{code}
     */
    @PutMapping("/{code}")
    public ResponseEntity<?> updateParametre(
            @PathVariable String code,
            @RequestBody Map<String, String> body) {
        try {
            String nouvelleValeur = body.get("valeur");

            if (nouvelleValeur == null || nouvelleValeur.trim().isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("message", "La valeur est obligatoire");
                return ResponseEntity.badRequest().body(error);
            }

            Parametre parametre = parametreService.updateParametre(code, nouvelleValeur);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Paramètre mis à jour avec succès");
            response.put("parametre", parametre);

            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    /**
     * Récupère la valeur d'un paramètre spécifique (simplifié)
     * GET /api/parametres/{code}/valeur
     */
    @GetMapping("/{code}/valeur")
    public ResponseEntity<?> getValeurParametre(@PathVariable String code) {
        try {
            String valeur = parametreService.getValeurParametre(code);

            Map<String, String> response = new HashMap<>();
            response.put("code", code);
            response.put("valeur", valeur);

            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Paramètre non trouvé : " + code);
            return ResponseEntity.status(404).body(error);
        }
    }

    /**
     * Endpoint pour obtenir les paramètres de sécurité (utilisé au frontend)
     * GET /api/parametres/security/config
     */
    @GetMapping("/security/config")
    public ResponseEntity<Map<String, Object>> getSecurityConfig() {
        Map<String, Object> config = new HashMap<>();

        config.put("defaultPassword", parametreService.getDefaultPasswordAdmin());
        config.put("pwdModifFirstCon", parametreService.isPwdModifFirstCon());
        config.put("pwdMinLength", parametreService.getPwdMinLength());
        config.put("nbFailureMax", parametreService.getNbFailureMax());
        config.put("sessionTimeout", parametreService.getSessionTimeout());

        return ResponseEntity.ok(config);
    }
}