package com.uchk.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "budget_ligne")
public class BudgetLigne {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Integer annee;
    private String categorie;
    private Double montantPrevisionnel;
    private Double montantRealise;
    private String statut;

    @Column(columnDefinition = "TEXT")
    private String noteOrientation;

    @ManyToOne
    @JoinColumn(name = "administrateur_id")
    @JsonIgnoreProperties({"courriers", "budgetLignes", "motDePasse"})
    private Administrateur administrateur;
}
