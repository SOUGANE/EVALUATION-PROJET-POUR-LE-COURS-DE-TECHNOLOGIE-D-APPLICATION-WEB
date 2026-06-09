package com.uchk.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;
import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
@SuperBuilder
@Entity
@Table(name = "etudiant")
@DiscriminatorValue("ETUDIANT")
public class Etudiant extends Utilisateur {

    @Column(unique = true)
    private String ine;

    private LocalDate dateNaissance;
    private String anneeDebut;
    private String anneeSortie;
    private String promo;
    private String autresFormations;

    @ManyToOne
    @JoinColumn(name = "formation_id")
    @JsonIgnoreProperties({"cours", "evaluations", "formateurs"})
    private Formation formation;

    @JsonIgnore
    @OneToMany(mappedBy = "etudiant")
    private List<Note> notes;

    @JsonIgnore
    @OneToMany(mappedBy = "etudiant")
    private List<Stage> stages;

    @JsonIgnore
    @OneToMany(mappedBy = "etudiant")
    private List<Diplome> diplomes;
}
