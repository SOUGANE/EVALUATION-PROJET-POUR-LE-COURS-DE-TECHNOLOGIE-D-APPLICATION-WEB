package com.uchk.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.uchk.enums.SensCourrierEnum;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "courrier")
public class Courrier {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private SensCourrierEnum sens;

    private String objet;
    private LocalDate dateCourrier;
    private String expediteur;
    private String destinataire;
    private String statut;
    private String numeroEnregistrement;

    @ManyToOne
    @JoinColumn(name = "administrateur_id")
    @JsonIgnoreProperties({"courriers", "budgetLignes", "motDePasse"})
    private Administrateur administrateur;
}
