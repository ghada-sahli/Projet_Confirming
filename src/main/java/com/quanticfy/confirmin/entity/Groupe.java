package com.quanticfy.confirmin.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashSet;
import java.util.Set;

/**
 * Entité représentant un Groupe (Rôle)
 * Exemples: ADMIN_BANQUE, AGENT_BANQUE, CLIENT, FOURNISSEUR
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "groupes")
public class Groupe {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "groupe_seq")
    @SequenceGenerator(name = "groupe_seq", sequenceName = "groupe_sequence", allocationSize = 1)
    private Long id;

    @Column(unique = true, nullable = false, length = 100)
    private String nomGroupe; // "ADMIN_BANQUE", "AGENT_BANQUE", "CLIENT", "FOURNISSEUR"

    @Column(length = 255)
    private String description;
    @Column(nullable = false)
    private Boolean actif = true;


    // Relation avec les utilisateurs
    @OneToMany(mappedBy = "groupe")
    @JsonIgnore
    private Set<Utilisateur> utilisateurs = new HashSet<>();

    // Relation avec les habilitations
    @OneToMany(mappedBy = "groupe", cascade = CascadeType.ALL)
    @JsonIgnore
    private Set<Habilitation> habilitations = new HashSet<>();
}