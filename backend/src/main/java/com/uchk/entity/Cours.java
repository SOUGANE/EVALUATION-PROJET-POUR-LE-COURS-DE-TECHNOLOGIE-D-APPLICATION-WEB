package com.uchk.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.uchk.enums.TypeCoursEnum;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "cours")
public class Cours {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String intitule;
    private String matiere;
    private Integer volumeHoraire;
    private String salle;
    private LocalDateTime dateHeure;

    @Enumerated(EnumType.STRING)
    private TypeCoursEnum type;

    @ManyToOne
    @JoinColumn(name = "formation_id")
    @JsonIgnoreProperties({"cours", "evaluations", "formateurs"})
    private Formation formation;

    @ManyToMany
    @JoinTable(
        name = "cours_formateur",
        joinColumns = @JoinColumn(name = "cours_id"),
        inverseJoinColumns = @JoinColumn(name = "formateur_id")
    )
    private List<Formateur> formateurs;
}
