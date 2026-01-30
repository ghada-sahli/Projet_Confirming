package com.quanticfy.confirmin.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashSet;
import java.util.Set;

/**
 * Entité représentant une Ressource
 * Une ressource peut être : un endpoint API, une route frontend, un bouton, etc.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "ressources")
public class Ressource {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "ressource_seq")
    @SequenceGenerator(name = "ressource_seq", sequenceName = "ressource_sequence", allocationSize = 1)
    private Long id;

    @Column(nullable = false, length = 255)
    private String url; // "/api/factures", "/dashboard/admin", "btn-valider-facture"

    @Column(nullable = false, length = 50)
    private String type; // "API", "ROUTE", "BUTTON", "MENU"

    @Column(length = 200)
    private String nom; // Nom descriptif de la ressource

    @Column(length = 500)
    private String description; // Description détaillée

    // Relation avec les habilitations
    @OneToMany(mappedBy = "ressource", cascade = CascadeType.ALL)
    @JsonIgnore
    private Set<Habilitation> habilitations = new HashSet<>();
}