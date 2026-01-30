# Backend - Système Confirming

## Configuration

1. Copiez `application.properties.example` vers `application.properties`
2. Modifiez les valeurs selon votre environnement :
    - `spring.datasource.url` : URL de votre base Oracle
    - `spring.datasource.username` : Votre utilisateur Oracle
    - `spring.datasource.password` : Votre mot de passe Oracle
    - `jwt.secret` : Générez une clé secrète forte

## Lancer l'application
```bash
mvn spring-boot:run
```

## Port

L'application démarre sur le port **8080**