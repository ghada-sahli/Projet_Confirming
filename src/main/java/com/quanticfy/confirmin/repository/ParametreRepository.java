package com.quanticfy.confirmin.repository;

import com.quanticfy.confirmin.entity.Parametre;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository pour gérer les Paramètres système
 */
@Repository
public interface ParametreRepository extends JpaRepository<Parametre, Long> {

    /**
     * Trouve un paramètre par son code
     */
    Optional<Parametre> findByCodeParametre(String codeParametre);

    /**
     * Trouve tous les paramètres par type
     */
    List<Parametre> findByTypeParametre(String typeParametre);

    /**
     * Vérifie si un code existe déjà
     */
    Boolean existsByCodeParametre(String codeParametre);

    /**
     * Trouve tous les paramètres modifiables
     */
    List<Parametre> findByModifiableTrue();
}