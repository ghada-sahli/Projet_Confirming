package com.quanticfy.confirmin.dto;

import lombok.Data;

@Data
public class ResetPasswordWithCodeRequest {
    private String email;
    private String code;
    private String nouveauMotDePasse;
    private String confirmationMotDePasse;
}