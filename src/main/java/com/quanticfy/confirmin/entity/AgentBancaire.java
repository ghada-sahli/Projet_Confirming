package com.quanticfy.confirmin.entity;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * Entité représentant un Agent Bancaire
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
@Entity
@Table(name = "agents_bancaires")
public class AgentBancaire extends Utilisateur {

    @Column(unique = true, nullable = false, length = 50)
    private String matricule;

    @Column(nullable = false, length = 100)
    private String nom;

    @Column(nullable = false, length = 100)
    private String prenom;

    @Column(nullable = false, length = 50)
    private String role; // Ex: "GESTIONNAIRE", "VALIDATEUR", etc.

    @Column(length = 100)
    private String agence;

    @Override
    public String getTypeUtilisateur() {
        return "AGENT_BANCAIRE";
    }
}
