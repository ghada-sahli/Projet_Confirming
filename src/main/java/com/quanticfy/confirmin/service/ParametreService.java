package com.quanticfy.confirmin.service;

import com.quanticfy.confirmin.entity.Parametre;
import com.quanticfy.confirmin.repository.ParametreRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service pour gérer les paramètres système
 */
@Service
@RequiredArgsConstructor
public class ParametreService {

    private final ParametreRepository parametreRepository;

    /**
     * Récupère la valeur d'un paramètre par son code
     */
    public String getValeurParametre(String codeParametre) {
        return parametreRepository.findByCodeParametre(codeParametre)
                .map(Parametre::getValeurParametre)
                .orElse(null);
    }

    /**
     * Récupère un paramètre complet par son code
     */
    public Parametre getParametre(String codeParametre) {
        return parametreRepository.findByCodeParametre(codeParametre)
                .orElseThrow(() -> new RuntimeException("Paramètre non trouvé : " + codeParametre));
    }

    /**
     * Liste tous les paramètres
     */
    public List<Parametre> getAllParametres() {
        return parametreRepository.findAll();
    }

    /**
     * Liste les paramètres par type
     */
    public List<Parametre> getParametresByType(String type) {
        return parametreRepository.findByTypeParametre(type);
    }

    /**
     * Met à jour la valeur d'un paramètre
     */
    @Transactional
    public Parametre updateParametre(String codeParametre, String nouvelleValeur) {
        Parametre parametre = getParametre(codeParametre);

        if (!parametre.getModifiable()) {
            throw new RuntimeException("Ce paramètre n'est pas modifiable");
        }

        parametre.setValeurParametre(nouvelleValeur);
        return parametreRepository.save(parametre);
    }

    /**
     * Crée ou met à jour un paramètre
     */
    @Transactional
    public Parametre saveParametre(Parametre parametre) {
        return parametreRepository.save(parametre);
    }

    /**
     * Supprime un paramètre (seulement si modifiable)
     */
    @Transactional
    public void deleteParametre(String codeParametre) {
        Parametre parametre = getParametre(codeParametre);

        if (!parametre.getModifiable()) {
            throw new RuntimeException("Ce paramètre ne peut pas être supprimé");
        }

        parametreRepository.delete(parametre);
    }

    // ========================================
    // Méthodes utilitaires pour accéder facilement aux paramètres
    // ========================================

    public String getDefaultPasswordAdmin() {
        return getValeurParametre("DEFAULT_PASSWORD_ADMIN");
    }

    public Boolean isPwdModifFirstCon() {
        String valeur = getValeurParametre("PWD_MODIF_FIRST_CON");
        return "1".equals(valeur) || "true".equalsIgnoreCase(valeur);
    }

    public Integer getPwdMinLength() {
        String valeur = getValeurParametre("PWD_MIN_LENGTH");
        return valeur != null ? Integer.parseInt(valeur) : 8;
    }

    public Integer getNbFailureMax() {
        String valeur = getValeurParametre("NB_FAILURE_MAX");
        System.out.println("DEBUG: Valeur brute en base pour NB_FAILURE_MAX: '" + valeur + "'");
        return valeur != null ? Integer.parseInt(valeur) : 3;
    }

    public Integer getSessionTimeout() {
        String valeur = getValeurParametre("SESSION_TIMEOUT");
        return valeur != null ? Integer.parseInt(valeur) : 24;
    }
}