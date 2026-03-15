package com.quanticfy.confirmin.service;

import com.quanticfy.confirmin.enums.StatutUtilisateur;

import com.quanticfy.confirmin.dto.*;
import com.quanticfy.confirmin.entity.*;
import com.quanticfy.confirmin.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service pour gérer les utilisateurs (CRUD)
 */
@Service
@RequiredArgsConstructor
public class UtilisateurService {

    private final UtilisateurRepository utilisateurRepository;
    private final GroupeRepository groupeRepository;
    private final BanqueRepository banqueRepository;
    private final ParametreService parametreService;
    private final PasswordEncoder passwordEncoder;

    /**
     * Liste tous les utilisateurs
     */
    public List<Utilisateur> getAllUtilisateurs() {
        return utilisateurRepository.findAll();
    }

    /**
     * Récupère un utilisateur par son ID
     */
    public Utilisateur getUtilisateurById(Long id) {
        return utilisateurRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé avec l'ID : " + id));
    }

    /**
     * Récupère un utilisateur par son login
     */
    public Utilisateur getUtilisateurByLogin(String login) {
        return utilisateurRepository.findByLogin(login)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé avec le login : " + login));
    }

    /**
     * Crée un nouvel utilisateur
     */
    @Transactional
    public Utilisateur createUtilisateur(CreateUtilisateurRequest request) {
        // Vérifier si le login existe déjà
        if (utilisateurRepository.existsByLogin(request.getLogin())) {
            throw new RuntimeException("Ce login existe déjà : " + request.getLogin());
        }

        // Vérifier si l'email existe déjà
        if (utilisateurRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Cet email existe déjà : " + request.getEmail());
        }

        // Récupérer le mot de passe par défaut depuis les paramètres
        String motDePasseParDefaut = parametreService.getDefaultPasswordAdmin();
        if (motDePasseParDefaut == null || motDePasseParDefaut.isEmpty()) {
            motDePasseParDefaut = "P@ssw0rd"; // Fallback
        }

        // Créer l'utilisateur selon son type
        Utilisateur utilisateur;

        switch (request.getTypeUtilisateur().toUpperCase()) {
            case "ADMINISTRATEUR":
                if (request.getNom() == null || request.getPrenom() == null) {
                    throw new RuntimeException("Nom et Prénom sont obligatoires pour un Administrateur");
                }
                Administrateur admin = new Administrateur();
                admin.setNom(request.getNom());
                admin.setPrenom(request.getPrenom());
                utilisateur = admin;
                break;

            case "AGENT_BANCAIRE":
                if (request.getMatricule() == null || request.getAgence() == null) {
                    throw new RuntimeException("Matricule et Agence sont obligatoires pour un Agent Bancaire");
                }
                AgentBancaire agent = new AgentBancaire();
                agent.setMatricule(request.getMatricule());
                agent.setNom(request.getNom());
                agent.setPrenom(request.getPrenom());
                agent.setRole(request.getRole());
                agent.setAgence(request.getAgence());
                utilisateur = agent;
                break;

            case "DONNEUR_ORDRE":
                if (request.getRaisonSociale() == null || request.getRegistreCommerce() == null) {
                    throw new RuntimeException("Raison Sociale et RC sont obligatoires pour un Donneur d'Ordre");
                }
                DonneurOrdre donneur = new DonneurOrdre();
                donneur.setRaisonSociale(request.getRaisonSociale());
                donneur.setAdresse(request.getAdresse());
                donneur.setSecteurActivite(request.getSecteurActivite());
                donneur.setRegistreCommerce(request.getRegistreCommerce());
                utilisateur = donneur;
                break;

            case "FOURNISSEUR":
                if (request.getRaisonSociale() == null || request.getNif() == null) {
                    throw new RuntimeException("Raison Sociale et NIF sont obligatoires pour un Fournisseur");
                }
                Fournisseur fournisseur = new Fournisseur();
                fournisseur.setRaisonSociale(request.getRaisonSociale());
                fournisseur.setNif(request.getNif());
                fournisseur.setAdresse(request.getAdresse());
                fournisseur.setSecteurActivite(request.getSecteurActivite());
                fournisseur.setRegistreCommerce(request.getRegistreCommerce());
                utilisateur = fournisseur;
                break;

            default:
                throw new RuntimeException("Type d'utilisateur invalide : " + request.getTypeUtilisateur());
        }

        // Remplir les champs communs
        utilisateur.setLogin(request.getLogin());
        utilisateur.setMotDePasse(passwordEncoder.encode(motDePasseParDefaut));
        utilisateur.setEmail(request.getEmail());
        utilisateur.setTelephone(request.getTelephone());
        utilisateur.setStatut(StatutUtilisateur.ACTIF);
        utilisateur.setBloque(false);
        utilisateur.setPremiereConnexion(true); // Doit changer son mot de passe
        utilisateur.setNombreTentativesEchouees(0);

        // Assigner le groupe
        if (request.getGroupeId() != null) {
            Groupe groupe = groupeRepository.findById(request.getGroupeId())
                    .orElseThrow(() -> new RuntimeException("Groupe non trouvé"));
            utilisateur.setGroupe(groupe);
        }

        // Assigner la banque
        if (request.getBanqueId() != null) {
            Banque banque = banqueRepository.findById(request.getBanqueId())
                    .orElseThrow(() -> new RuntimeException("Banque non trouvée"));
            utilisateur.setBanque(banque);
        }

        return utilisateurRepository.save(utilisateur);
    }

    /**
     * Met à jour un utilisateur
     */
    @Transactional
    public Utilisateur updateUtilisateur(Long id, UpdateUtilisateurRequest request) {
        Utilisateur utilisateur = getUtilisateurById(id);

        // Mettre à jour les champs communs
        if (request.getEmail() != null && !request.getEmail().equals(utilisateur.getEmail())) {
            if (utilisateurRepository.existsByEmail(request.getEmail())) {
                throw new RuntimeException("Cet email existe déjà");
            }
            utilisateur.setEmail(request.getEmail());
        }

        if (request.getTelephone() != null) {
            utilisateur.setTelephone(request.getTelephone());
        }

        if (request.getStatut() != null) {
            utilisateur.setStatut(request.getStatut());
        }

        // Mettre à jour le groupe
        if (request.getGroupeId() != null) {
            Groupe groupe = groupeRepository.findById(request.getGroupeId())
                    .orElseThrow(() -> new RuntimeException("Groupe non trouvé"));
            utilisateur.setGroupe(groupe);
        }

        // Mettre à jour la banque
        if (request.getBanqueId() != null) {
            Banque banque = banqueRepository.findById(request.getBanqueId())
                    .orElseThrow(() -> new RuntimeException("Banque non trouvée"));
            utilisateur.setBanque(banque);
        }

        // Mettre à jour les champs spécifiques selon le type
        if (utilisateur instanceof Administrateur) {
            Administrateur admin = (Administrateur) utilisateur;
            if (request.getNom() != null) admin.setNom(request.getNom());
            if (request.getPrenom() != null) admin.setPrenom(request.getPrenom());
        } else if (utilisateur instanceof AgentBancaire) {
            AgentBancaire agent = (AgentBancaire) utilisateur;
            if (request.getNom() != null) agent.setNom(request.getNom());
            if (request.getPrenom() != null) agent.setPrenom(request.getPrenom());
            if (request.getMatricule() != null) agent.setMatricule(request.getMatricule());
            if (request.getRole() != null) agent.setRole(request.getRole());
            if (request.getAgence() != null) agent.setAgence(request.getAgence());
        } else if (utilisateur instanceof DonneurOrdre) {
            DonneurOrdre donneur = (DonneurOrdre) utilisateur;
            if (request.getRaisonSociale() != null) donneur.setRaisonSociale(request.getRaisonSociale());
            if (request.getAdresse() != null) donneur.setAdresse(request.getAdresse());
            if (request.getSecteurActivite() != null) donneur.setSecteurActivite(request.getSecteurActivite());
            if (request.getRegistreCommerce() != null) donneur.setRegistreCommerce(request.getRegistreCommerce());
        } else if (utilisateur instanceof Fournisseur) {
            Fournisseur fournisseur = (Fournisseur) utilisateur;
            if (request.getRaisonSociale() != null) fournisseur.setRaisonSociale(request.getRaisonSociale());
            if (request.getNif() != null) fournisseur.setNif(request.getNif());
            if (request.getAdresse() != null) fournisseur.setAdresse(request.getAdresse());
            if (request.getSecteurActivite() != null) fournisseur.setSecteurActivite(request.getSecteurActivite());
            if (request.getRegistreCommerce() != null) fournisseur.setRegistreCommerce(request.getRegistreCommerce());
        }

        return utilisateurRepository.save(utilisateur);
    }

    /**
     * Bloque un utilisateur
     */
    @Transactional
    public Utilisateur bloquerUtilisateur(Long id) {
        Utilisateur utilisateur = getUtilisateurById(id);
        utilisateur.setBloque(true);
        utilisateur.setStatut(StatutUtilisateur.SUSPENDU);
        return utilisateurRepository.save(utilisateur);
    }

    /**
     * Débloque un utilisateur
     */
    @Transactional
    public Utilisateur debloquerUtilisateur(Long id) {
        Utilisateur utilisateur = getUtilisateurById(id);
        utilisateur.setBloque(false);
        utilisateur.setStatut(StatutUtilisateur.ACTIF);
        utilisateur.setNombreTentativesEchouees(0);
        return utilisateurRepository.save(utilisateur);
    }

    /**
     * Réinitialise le mot de passe d'un utilisateur (réservé admin)
     */
    @Transactional
    public void resetPassword(String login) {
        Utilisateur utilisateur = getUtilisateurByLogin(login);

        // Récupérer le mot de passe par défaut
        String motDePasseParDefaut = parametreService.getDefaultPasswordAdmin();
        if (motDePasseParDefaut == null || motDePasseParDefaut.isEmpty()) {
            motDePasseParDefaut = "P@ssw0rd";
        }

        utilisateur.setMotDePasse(passwordEncoder.encode(motDePasseParDefaut));
        utilisateur.setPremiereConnexion(true); // Doit changer son mot de passe
        utilisateur.setBloque(false);
        utilisateur.setNombreTentativesEchouees(0);

        utilisateurRepository.save(utilisateur);
    }

    /**
     * Change le mot de passe d'un utilisateur (par l'utilisateur lui-même)
     */
    @Transactional
    public void changePassword(String login, ChangePasswordRequest request) {
        Utilisateur utilisateur = getUtilisateurByLogin(login);

        // Vérifier l'ancien mot de passe
        if (!passwordEncoder.matches(request.getAncienMotDePasse(), utilisateur.getMotDePasse())) {
            throw new RuntimeException("L'ancien mot de passe est incorrect");
        }

        // Vérifier que les mots de passe correspondent
        if (!request.getNouveauMotDePasse().equals(request.getConfirmationMotDePasse())) {
            throw new RuntimeException("Les mots de passe ne correspondent pas");
        }

        // Vérifier la longueur minimale
        Integer minLength = parametreService.getPwdMinLength();
        if (request.getNouveauMotDePasse().length() < minLength) {
            throw new RuntimeException("Le mot de passe doit contenir au moins " + minLength + " caractères");
        }

        // Mettre à jour le mot de passe
        utilisateur.setMotDePasse(passwordEncoder.encode(request.getNouveauMotDePasse()));
        utilisateur.setPremiereConnexion(false); // N'est plus la première connexion

        utilisateurRepository.save(utilisateur);
    }

    /**
     * Vérifie si l'utilisateur doit changer son mot de passe
     */
    public boolean doitChangerMotDePasse(String login) {
        try {
            Utilisateur utilisateur = getUtilisateurByLogin(login);
            Boolean forceChange = parametreService.isPwdModifFirstCon();
            return forceChange && utilisateur.getPremiereConnexion();
        } catch (RuntimeException e) {
            return false; // Si l'utilisateur n'existe pas, retourner false
        }
    }
}