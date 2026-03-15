package com.quanticfy.confirmin.dto;

import com.quanticfy.confirmin.enums.StatutUtilisateur;

import jakarta.validation.constraints.Email;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO pour modifier un utilisateur
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateUtilisateurRequest {

    @Email(message = "L'email doit être valide")
    private String email;

    private String telephone;
    private Long groupeId;
    private Long banqueId;
    private StatutUtilisateur statut; // ACTIF, INACTIF, SUSPENDU

    // Champs spécifiques
    private String nom;
    private String prenom;
    private String matricule;
    private String role;
    private String agence;
    private String raisonSociale;
    private String nif;
    private String adresse;
    private String secteurActivite;
    private String registreCommerce;
}