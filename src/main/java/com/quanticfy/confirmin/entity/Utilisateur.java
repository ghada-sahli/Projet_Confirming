package com.quanticfy.confirmin.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.quanticfy.confirmin.enums.StatutUtilisateur;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.Collections;

/**
 * Classe abstraite représentant un utilisateur du système
 * Implémente UserDetails pour l'intégration avec Spring Security
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "utilisateurs")
@Inheritance(strategy = InheritanceType.JOINED)
public abstract class Utilisateur implements UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "utilisateur_seq")
    @SequenceGenerator(name = "utilisateur_seq", sequenceName = "utilisateur_sequence", allocationSize = 1)
    private Long id;

    @Column(unique = true, nullable = false, length = 50)
    private String login;

    @Column(nullable = false, length = 255)
    @JsonIgnore
    private String motDePasse;

    @Column(unique = true, nullable = false, length = 100)
    private String email;

    @Column(length = 20)
    private String telephone;

    @Column(nullable = false, updatable = false)
    private LocalDateTime dateCreation;

    @Column
    private LocalDateTime dateDerniereConnexion;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private StatutUtilisateur statut = StatutUtilisateur.ACTIF;

    @Column(nullable = false)
    private Integer nombreTentativesEchouees = 0;

    @Column(nullable = false)
    private Boolean bloque = false;
    @Column(nullable = false)
    private Boolean premiereConnexion = true; // true = doit changer son mot de passe
    @Column(name = "code_reinitialisation")
    private String codeReinitialisation;

    @Column(name = "expiration_code_reinit")
    private LocalDateTime expirationCodeReinit;

    /**
     * Méthode appelée automatiquement avant la création de l'entité
     */
    @PrePersist
    protected void onCreate() {
        this.dateCreation = LocalDateTime.now();
        if (this.premiereConnexion == null) {
            this.premiereConnexion = true;
        }
        if (this.statut == null) {
            this.statut = StatutUtilisateur.ACTIF;
        }
        if (this.nombreTentativesEchouees == null) {
            this.nombreTentativesEchouees = 0;
        }
        if (this.bloque == null) {
            this.bloque = false;
        }
    }

    /**
     * Méthode abstraite pour obtenir le type d'utilisateur
     * Sera implémentée par les classes filles
     */
    public abstract String getTypeUtilisateur();

    // ==========================================
    // Implémentation de UserDetails (Spring Security)
    // ==========================================

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        // Retourne le rôle de l'utilisateur (ex: ROLE_ADMIN, ROLE_AGENT, etc.)
        return Collections.singletonList(
                new SimpleGrantedAuthority("ROLE_" + getTypeUtilisateur().toUpperCase())
        );
    }

    @Override
    public String getPassword() {
        return this.motDePasse;
    }

    @Override
    public String getUsername() {
        return this.login;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return !this.bloque;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return this.statut == StatutUtilisateur.ACTIF;
    }
    // AJOUTEZ CES LIGNES APRÈS LES ATTRIBUTS EXISTANTS (avant les méthodes)

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "groupe_id")
    private Groupe groupe;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "banque_id")
    private Banque banque;
}
