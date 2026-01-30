package com.quanticfy.confirmin.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO pour la réponse de connexion
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class LoginResponse {

    private String token;
    private String type = "Bearer";
    private Long id;
    private String login;
    private String email;
    private String typeUtilisateur;

    // Informations du Groupe (Rôle RBAC)
    private Long groupeId;
    private String groupeNom;

    // Informations de la Banque
    private Long banqueId;
    private String banqueNom;
    private String banqueCode;

    private String message;

    // ⭐ NOUVEAUTÉ : Indiquer si l'utilisateur doit changer son mot de passe
    private Boolean doitChangerPassword;

    // Constructeur avec toutes les infos (SANS doitChangerPassword car on le set après)
    public LoginResponse(String token, Long id, String login, String email, String typeUtilisateur,
                         Long groupeId, String groupeNom,
                         Long banqueId, String banqueNom, String banqueCode) {
        this.token = token;
        this.id = id;
        this.login = login;
        this.email = email;
        this.typeUtilisateur = typeUtilisateur;
        this.groupeId = groupeId;
        this.groupeNom = groupeNom;
        this.banqueId = banqueId;
        this.banqueNom = banqueNom;
        this.banqueCode = banqueCode;
        this.message = "Connexion réussie";
        this.doitChangerPassword = false; // Par défaut
    }
}