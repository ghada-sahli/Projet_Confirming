package com.quanticfy.confirmin.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * Entité représentant un paramètre système
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "parametres")
public class Parametre {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "parametre_seq")
    @SequenceGenerator(name = "parametre_seq", sequenceName = "parametre_sequence", allocationSize = 1)
    private Long id;

    @Column(unique = true, nullable = false, length = 100)
    private String codeParametre;

    @Column(nullable = false, length = 255)
    private String libelleParametre;

    @Column(nullable = false, length = 500)
    private String valeurParametre;

    @Column(length = 1000)
    private String description;

    @Column(length = 50)
    private String typeParametre; // SECURITY, SYSTEM, FILE

    @Column(nullable = false)
    private Boolean modifiable = true; // Peut-on modifier ce paramètre ?

    @Column(nullable = false, updatable = false)
    private LocalDateTime dateCreation;

    @Column
    private LocalDateTime dateModification;

    @PrePersist
    protected void onCreate() {
        this.dateCreation = LocalDateTime.now();
        if (this.modifiable == null) {
            this.modifiable = true;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        this.dateModification = LocalDateTime.now();
    }
}