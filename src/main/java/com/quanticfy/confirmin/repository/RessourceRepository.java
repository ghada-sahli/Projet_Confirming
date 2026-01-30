package com.quanticfy.confirmin.repository;

import com.quanticfy.confirmin.entity.Ressource;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository pour gérer les Ressources
 */
@Repository
public interface RessourceRepository extends JpaRepository<Ressource, Long> {

    /**
     * Trouve une ressource par son URL
     */
    Optional<Ressource> findByUrl(String url);

    /**
     * Trouve toutes les ressources par type
     */
    List<Ressource> findByType(String type);

    /**
     * Vérifie si une URL existe déjà
     */
    Boolean existsByUrl(String url);

    /**
     * Trouve les ressources dont l'URL contient un mot-clé
     */
    List<Ressource> findByUrlContaining(String keyword);
}