package com.uchk.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
@SuperBuilder
@Entity
@Table(name = "administrateur")
@DiscriminatorValue("ADMINISTRATEUR")
public class Administrateur extends Utilisateur {

    private String service;
    private String poste;
    private String niveauHabilitation;

    @JsonIgnore
    @OneToMany(mappedBy = "administrateur")
    private List<Courrier> courriers;

    @JsonIgnore
    @OneToMany(mappedBy = "administrateur")
    private List<BudgetLigne> budgetLignes;
}
