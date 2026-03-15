package com.quanticfy.confirmin.service;

import com.quanticfy.confirmin.entity.Utilisateur;
import com.quanticfy.confirmin.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class PasswordResetService {

    private final UtilisateurRepository utilisateurRepository;
    private final PasswordEncoder passwordEncoder;

    /**
     * Génère un code de réinitialisation et l'envoie par email
     */
    @Transactional
    public String demanderReinitialisationMotDePasse(String email) {
        // Vérifier si l'utilisateur existe
        Utilisateur utilisateur = utilisateurRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Aucun utilisateur trouvé avec cet email"));

        // Générer un code à 6 chiffres
        String code = genererCode();

        // Stocker le code et sa date d'expiration (15 minutes)
        utilisateur.setCodeReinitialisation(code);
        utilisateur.setExpirationCodeReinit(LocalDateTime.now().plusMinutes(15));

        utilisateurRepository.save(utilisateur);

        // TODO: Envoyer le code par email
        System.out.println("📧 CODE DE RÉINITIALISATION pour " + email + " : " + code);
        System.out.println("⏰ Valide jusqu'à : " + utilisateur.getExpirationCodeReinit());

        return "Un code de réinitialisation a été envoyé à votre adresse email";
    }

    /**
     * Réinitialise le mot de passe avec le code
     */
    @Transactional
    public String reinitialiserMotDePasseAvecCode(
            String email,
            String code,
            String nouveauMotDePasse,
            String confirmationMotDePasse) {

        // Vérifier si l'utilisateur existe
        Utilisateur utilisateur = utilisateurRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

        // Vérifier si le code existe
        if (utilisateur.getCodeReinitialisation() == null) {
            throw new RuntimeException("Aucun code de réinitialisation n'a été demandé");
        }

        // Vérifier si le code est expiré
        if (LocalDateTime.now().isAfter(utilisateur.getExpirationCodeReinit())) {
            throw new RuntimeException("Le code de réinitialisation a expiré");
        }

        // Vérifier si le code correspond
        if (!utilisateur.getCodeReinitialisation().equals(code)) {
            throw new RuntimeException("Code de réinitialisation invalide");
        }

        // Vérifier que les mots de passe correspondent
        if (!nouveauMotDePasse.equals(confirmationMotDePasse)) {
            throw new RuntimeException("Les mots de passe ne correspondent pas");
        }

        // Vérifier la longueur minimale (8 caractères)
        if (nouveauMotDePasse.length() < 8) {
            throw new RuntimeException("Le mot de passe doit contenir au moins 8 caractères");
        }

        // Mettre à jour le mot de passe
        utilisateur.setMotDePasse(passwordEncoder.encode(nouveauMotDePasse));
        utilisateur.setCodeReinitialisation(null);
        utilisateur.setExpirationCodeReinit(null);
        utilisateur.setPremiereConnexion(false);
        utilisateur.setBloque(false);
        utilisateur.setNombreTentativesEchouees(0);

        utilisateurRepository.save(utilisateur);

        return "Mot de passe réinitialisé avec succès";
    }

    /**
     * Génère un code aléatoire à 6 chiffres
     */
    private String genererCode() {
        Random random = new Random();
        int code = 100000 + random.nextInt(900000);
        return String.valueOf(code);
    }
}