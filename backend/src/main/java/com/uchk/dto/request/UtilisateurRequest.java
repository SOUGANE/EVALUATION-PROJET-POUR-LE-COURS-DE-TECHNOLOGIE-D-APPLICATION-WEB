package com.uchk.dto.request;

import com.uchk.enums.RoleEnum;
import lombok.Data;

@Data
public class UtilisateurRequest {
    private String nom;
    private String prenom;
    private String email;
    private String motDePasse;
    private RoleEnum role;
    private Boolean actif;
}
