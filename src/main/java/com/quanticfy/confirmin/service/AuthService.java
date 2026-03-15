package com.quanticfy.confirmin.service;

import com.quanticfy.confirmin.enums.StatutUtilisateur;

import com.quanticfy.confirmin.dto.LoginRequest;
import com.quanticfy.confirmin.dto.LoginResponse;
import com.quanticfy.confirmin.entity.Utilisateur;
import com.quanticfy.confirmin.repository.UtilisateurRepository;
import com.quanticfy.confirmin.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

/**
 * Service pour gérer l'authentification
 */
@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UtilisateurRepository utilisateurRepository;
    private final JwtUtil jwtUtil;
    private final ParametreService parametreService; // ⭐ AJOUTÉ

    // private static final int MAX_TENTATIVES = 5; // Remplacé par paramètre dynamique

    /**
     * Authentifie un utilisateur et génère un token JWT
     */
    public LoginResponse login(LoginRequest loginRequest) {
        // Récupère l'utilisateur
        Utilisateur utilisateur = utilisateurRepository.findByLogin(loginRequest.getLogin())
                .orElseThrow(() -> new UsernameNotFoundException("Login ou mot de passe incorrect"));

        // Vérifie si le compte est bloqué
        if (utilisateur.getBloque()) {
            throw new RuntimeException("Votre compte est bloqué. Contactez l'administrateur.");
        }

        // Vérifie si le compte est actif
        if (utilisateur.getStatut() != StatutUtilisateur.ACTIF) {
            throw new RuntimeException("Votre compte est inactif. Contactez l'administrateur.");
        }

        try {
            // Authentifie l'utilisateur
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginRequest.getLogin(),
                            loginRequest.getMotDePasse()
                    )
            );

            // Réinitialise le compteur de tentatives échouées
            utilisateur.setNombreTentativesEchouees(0);
            utilisateur.setDateDerniereConnexion(LocalDateTime.now());
            utilisateurRepository.save(utilisateur);

            // Génère le token JWT
            String token = jwtUtil.generateToken(utilisateur);

            // Récupère les infos du groupe et de la banque
            Long groupeId = (utilisateur.getGroupe() != null) ? utilisateur.getGroupe().getId() : null;
            String groupeNom = (utilisateur.getGroupe() != null) ? utilisateur.getGroupe().getNomGroupe() : null;
            Long banqueId = (utilisateur.getBanque() != null) ? utilisateur.getBanque().getId() : null;
            String banqueNom = (utilisateur.getBanque() != null) ? utilisateur.getBanque().getNom() : null;
            String banqueCode = (utilisateur.getBanque() != null) ? utilisateur.getBanque().getCode() : null;

            // ⭐ NOUVEAUTÉ : Vérifier si l'utilisateur doit changer son mot de passe
            Boolean pwdModifFirstCon = parametreService.isPwdModifFirstCon();
            Boolean doitChangerPassword = pwdModifFirstCon && utilisateur.getPremiereConnexion();

            // Retourne la réponse avec le token et les infos complètes
            LoginResponse response = new LoginResponse(
                    token,
                    utilisateur.getId(),
                    utilisateur.getLogin(),
                    utilisateur.getEmail(),
                    utilisateur.getTypeUtilisateur(),
                    groupeId,
                    groupeNom,
                    banqueId,
                    banqueNom,
                    banqueCode
            );

            // ⭐ AJOUT : Ajouter l'info "doit changer mot de passe"
            // Note : Il faut ajouter ce champ dans LoginResponse.java (voir modification ci-dessous)
            response.setDoitChangerPassword(doitChangerPassword);

            return response;

        } catch (BadCredentialsException e) {
            // ⭐ EXEMPTION ADMIN : Les administrateurs ne sont pas soumis au blocage
            if ("ADMINISTRATEUR".equals(utilisateur.getTypeUtilisateur())) {
                throw new RuntimeException("Login ou mot de passe incorrect");
            }

            // Récupérer le nombre max de tentatives depuis les paramètres
            int maxTentatives = parametreService.getNbFailureMax();

            // Incrémente le nombre de tentatives échouées
            int tentatives = utilisateur.getNombreTentativesEchouees() + 1;
            utilisateur.setNombreTentativesEchouees(tentatives);

            // Bloque le compte après max tentatives
            if (tentatives >= maxTentatives) {
                utilisateur.setBloque(true);
                utilisateur.setStatut(StatutUtilisateur.SUSPENDU);
                utilisateurRepository.save(utilisateur);
                throw new RuntimeException("Compte bloqué après " + maxTentatives + " tentatives échouées.");
            }

            utilisateurRepository.save(utilisateur);

            int tentativesRestantes = maxTentatives - tentatives;
            throw new RuntimeException(
                    "Login ou mot de passe incorrect. Tentatives restantes: " + tentativesRestantes
            );
        }
    }

    /**
     * Récupère les informations d'un utilisateur par son login
     */
    public Utilisateur getUserByLogin(String login) {
        return utilisateurRepository.findByLogin(login)
                .orElseThrow(() -> new UsernameNotFoundException("Utilisateur non trouvé"));
    }
}