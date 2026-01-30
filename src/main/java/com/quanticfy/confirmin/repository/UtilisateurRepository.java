package com.quanticfy.confirmin.repository;

import com.quanticfy.confirmin.entity.Groupe;
import com.quanticfy.confirmin.entity.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository pour gérer les utilisateurs
 */
@Repository
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> {

    /**
     * Trouve un utilisateur par son login
     * @param login le login de l'utilisateur
     * @return Optional contenant l'utilisateur si trouvé
     */
    Optional<Utilisateur> findByLogin(String login);

    /**
     * Trouve un utilisateur par son email
     * @param email l'email de l'utilisateur
     * @return Optional contenant l'utilisateur si trouvé
     */
    Optional<Utilisateur> findByEmail(String email);

    /**
     * Vérifie si un login existe déjà
     * @param login le login à vérifier
     * @return true si le login existe
     */
    Boolean existsByLogin(String login);

    /**
     * Vérifie si un email existe déjà
     * @param email l'email à vérifier
     * @return true si l'email existe
     */
    Boolean existsByEmail(String email);
    // ← NOUVELLES MÉTHODES
    List<Utilisateur> findByGroupe(Groupe groupe);

    Long countByGroupe(Groupe groupe);
}