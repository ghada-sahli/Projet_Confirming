package com.quanticfy.confirmin.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Entité représentant une Habilitation
 * Lie un Groupe à une Ressource avec des actions autorisées
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "habilitations",
        uniqueConstraints = @UniqueConstraint(
                columnNames = {"groupe_id", "ressource_id"},
                name = "uk_groupe_ressource"
        )
)
public class Habilitation {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "habilitation_seq")
    @SequenceGenerator(name = "habilitation_seq", sequenceName = "habilitation_sequence", allocationSize = 1)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "groupe_id", nullable = false)
    @JsonIgnore
    private Groupe groupe;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ressource_id", nullable = false)
    @JsonIgnore
    private Ressource ressource;

    @Column(length = 255)
    private String actions; // "READ,WRITE,DELETE" ou "CREATE,UPDATE,DELETE"

    @Column
    private Boolean actif = true; // Pour activer/désactiver une habilitation
}