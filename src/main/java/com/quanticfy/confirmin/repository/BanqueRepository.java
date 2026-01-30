package com.quanticfy.confirmin.repository;

import com.quanticfy.confirmin.entity.Banque;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository pour gérer les Banques
 */
@Repository
public interface BanqueRepository extends JpaRepository<Banque, Long> {

    /**
     * Trouve une banque par son code
     */
    Optional<Banque> findByCode(String code);

    /**
     * Vérifie si un code existe déjà
     */
    Boolean existsByCode(String code);

    /**
     * Trouve une banque par son nom
     */
    Optional<Banque> findByNom(String nom);
}