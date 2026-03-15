package com.quanticfy.confirmin.service;

import com.quanticfy.confirmin.enums.StatutUtilisateur;

import com.quanticfy.confirmin.entity.Utilisateur;
import com.quanticfy.confirmin.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

/**
 * Service pour charger les détails d'un utilisateur
 * Implémente UserDetailsService de Spring Security
 */
@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final UtilisateurRepository utilisateurRepository;

    @Override
    public UserDetails loadUserByUsername(String login) throws UsernameNotFoundException {
        Utilisateur utilisateur = utilisateurRepository.findByLogin(login)
                .orElseThrow(() -> new UsernameNotFoundException(
                        "Utilisateur non trouvé avec le login: " + login
                ));

        // Vérifie si l'utilisateur est bloqué
        if (utilisateur.getBloque()) {
            throw new RuntimeException("Compte bloqué. Contactez l'administrateur.");
        }

        // Vérifie si le compte est actif
        if (utilisateur.getStatut() != StatutUtilisateur.ACTIF) {
            throw new RuntimeException("Compte inactif. Contactez l'administrateur.");
        }

        return utilisateur;
    }
}