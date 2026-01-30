package com.quanticfy.confirmin.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Entité représentant une Banque
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "banques")
public class Banque {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "banque_seq")
    @SequenceGenerator(name = "banque_seq", sequenceName = "banque_sequence", allocationSize = 1)
    private Long id;

    @Column(nullable = false, length = 200)
    private String nom;

    @Column(unique = true, nullable = false, length = 50)
    private String code;

    @Column(length = 255)
    private String adresse;
}