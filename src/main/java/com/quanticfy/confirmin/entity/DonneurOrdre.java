package com.quanticfy.confirmin.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Entité représentant un Donneur d'Ordre (client de la banque)
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
@Entity
@Table(name = "donneurs_ordre")
public class DonneurOrdre extends Utilisateur {

    @Column(nullable = false, length = 200)
    private String raisonSociale;

    @Column(length = 255)
    private String adresse;

    @Column(length = 100)
    private String secteurActivite;

    @Column(length = 50)
    private String registreCommerce;

    @Column(length = 50)
    private String numeroCompte;

    @Column
    private LocalDate dateResiliation;

    @Column(length = 50)
    private String numeroCompteEngagement;

    @Column
    private LocalDate dateCreationCompteEngagement;

    // Informations APL (Autorisation de Prélèvement)
    @Column(length = 50)
    private String numeroAPL;

    @Column(precision = 15, scale = 2)
    private BigDecimal montantAutoriseAPL;

    @Column(precision = 15, scale = 2)
    private BigDecimal montantUtiliseAPL;

    @Column(precision = 15, scale = 2)
    private BigDecimal montantDisponibleAPL;

    @Column
    private LocalDate dateCreationAPL;

    @Column
    private LocalDate dateExpirationAPL;

    @Column(length = 20)
    private String statutAPL; // ACTIF, EXPIRE, SUSPENDU

    @Override
    public String getTypeUtilisateur() {
        return "DONNEUR_ORDRE";
    }
}





