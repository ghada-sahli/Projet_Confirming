package com.quanticfy.confirmin.repository;

import com.quanticfy.confirmin.entity.Groupe;
import com.quanticfy.confirmin.entity.Habilitation;
import com.quanticfy.confirmin.entity.Ressource;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository pour gérer les Habilitations
 */
@Repository
public interface HabilitationRepository extends JpaRepository<Habilitation, Long> {

    /**
     * Trouve toutes les habilitations d'un groupe
     */
    List<Habilitation> findByGroupe(Groupe groupe);

    /**
     * Trouve toutes les habilitations pour une ressource
     */
    List<Habilitation> findByRessource(Ressource ressource);

    /**
     * Trouve une habilitation spécifique (groupe + ressource)
     */
    Optional<Habilitation> findByGroupeAndRessource(Groupe groupe, Ressource ressource);

    /**
     * Trouve toutes les habilitations actives d'un groupe
     */
    List<Habilitation> findByGroupeAndActifTrue(Groupe groupe);

    /**
     * Vérifie si un groupe a accès à une ressource (URL)
     */
    @Query("SELECT CASE WHEN COUNT(h) > 0 THEN true ELSE false END " +
            "FROM Habilitation h " +
            "WHERE h.groupe.id = :groupeId " +
            "AND h.ressource.url = :url " +
            "AND h.actif = true")
    Boolean hasAccessToResource(@Param("groupeId") Long groupeId, @Param("url") String url);

    /**
     * Récupère toutes les ressources accessibles par un groupe
     */
    @Query("SELECT h.ressource FROM Habilitation h " +
            "WHERE h.groupe.id = :groupeId " +
            "AND h.actif = true")
    List<Ressource> findAccessibleResourcesByGroupe(@Param("groupeId") Long groupeId);
}