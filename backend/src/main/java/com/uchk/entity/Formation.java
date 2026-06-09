package com.uchk.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "formation")
public class Formation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String intitule;
    private String type;
    private String niveau;
    private LocalDate dateDebut;
    private LocalDate dateFin;
    private Double montantFinancement;
    private String typeFinancement;
    @Column(name = "nb_formes_h")
    private Integer nbFormesH;

    @Column(name = "nb_formes_f")
    private Integer nbFormesF;

    @OneToMany(mappedBy = "formation")
    private List<Cours> cours;

    @OneToMany(mappedBy = "formation")
    private List<Evaluation> evaluations;

    @ManyToMany
    @JoinTable(
        name = "formation_formateur",
        joinColumns = @JoinColumn(name = "formation_id"),
        inverseJoinColumns = @JoinColumn(name = "formateur_id")
    )
    private List<Formateur> formateurs;
}
