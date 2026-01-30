package com.quanticfy.confirmin.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Entité représentant un Fournisseur
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
@Entity
@Table(name = "fournisseurs")
public class Fournisseur extends Utilisateur {

    @Column(nullable = false, length = 200)
    private String raisonSociale;

    @Column(length = 50)
    private String nif; // Numéro d'Identification Fiscale

    @Column(length = 255)
    private String adresse;



    @Column(length = 20)
    private String fax;

    @Column(length = 100)
    private String secteurActivite;

    @Column(length = 50)
    private String registreCommerce;


    @Column
    private LocalDate dateInvitation;

    // Conditions de financement
    @Column(length = 50)
    private String typeFraisFinancement; // POURCENTAGE, MONTANT_FIXE

    @Column(length = 50)
    private String modeCalculFinancement;

    @Column(precision = 5, scale = 2)
    private BigDecimal tauxFinancement;

    @Column(precision = 15, scale = 2)
    private BigDecimal montantFlatFinancement;

    @Column(precision = 15, scale = 2)
    private BigDecimal seuilMinFinancement;

    @Column(precision = 15, scale = 2)
    private BigDecimal seuilMaxFinancement;

    @Column(precision = 5, scale = 2)
    private BigDecimal tauxFraisDossier;

    @Column(precision = 15, scale = 2)
    private BigDecimal montantPlafondFraisDossier;

    @Column(precision = 15, scale = 2)
    private BigDecimal montantPlancherFraisDossier;

    @Column(length = 50)
    private String niveauApplicationCondition;

    @Column
    private LocalDate dateApplicationConditionFrs;

    @Column
    private LocalDate dateModificationConditionFrs;

    @Column
    private Boolean conditionFrsActive = false;

    @Column
    private Boolean accepteFinancement = false;

    @Override
    public String getTypeUtilisateur() {
        return "FOURNISSEUR";
    }
}
