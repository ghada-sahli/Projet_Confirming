package com.quanticfy.confirmin.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO pour créer un utilisateur
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateUtilisateurRequest {

    @NotBlank(message = "Le login est obligatoire")
    private String login;

    @NotBlank(message = "L'email est obligatoire")
    @Email(message = "L'email doit être valide")
    private String email;

    private String telephone;

    @NotBlank(message = "Le type d'utilisateur est obligatoire")
    private String typeUtilisateur; // "ADMINISTRATEUR", "AGENT_BANCAIRE", "DONNEUR_ORDRE", "FOURNISSEUR"

    private Long groupeId;
    private Long banqueId;

    // Champs spécifiques selon le type
    // Pour Administrateur et AgentBancaire
    private String nom;
    private String prenom;
    private String matricule;
    private String role;
    private String agence;

    // Pour DonneurOrdre et Fournisseur
    private String raisonSociale;
    private String nif;
    private String adresse;
    private String secteurActivite;
    private String registreCommerce;
}