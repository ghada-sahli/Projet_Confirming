package com.quanticfy.confirmin;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordEncoder {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        String rawPassword = "admin123";
        String encodedPassword = encoder.encode(rawPassword);

        System.out.println("Mot de passe en clair : " + rawPassword);
        System.out.println("Mot de passe encodé : " + encodedPassword);

        // Vérification
        boolean matches = encoder.matches(rawPassword, encodedPassword);
        System.out.println("Vérification : " + matches);
    }
}