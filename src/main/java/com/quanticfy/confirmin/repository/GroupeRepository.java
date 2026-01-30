package com.quanticfy.confirmin.repository;

import com.quanticfy.confirmin.entity.Groupe;
import com.quanticfy.confirmin.entity.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository pour gérer les Groupes (Rôles)
 */
@Repository
public interface GroupeRepository extends JpaRepository<Groupe, Long> {

    /**
     * Trouve un groupe par son nom
     */
    Optional<Groupe> findByNomGroupe(String nomGroupe);

    /**
     * Vérifie si un nom de groupe existe déjà
     */
    Boolean existsByNomGroupe(String nomGroupe);

}