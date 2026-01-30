package com.quanticfy.confirmin;



import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ConfirminApplication {

    public static void main(String[] args) {
        SpringApplication.run(ConfirminApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("✅ Application Confirming démarrée !");
        System.out.println("🌐 URL: http://localhost:8080/api");
        System.out.println("========================================\n");
    }
}