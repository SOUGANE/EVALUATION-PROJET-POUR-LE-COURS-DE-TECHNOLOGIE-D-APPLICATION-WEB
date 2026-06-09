package com.uchk.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.uchk.enums.TypeEvalEnum;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "evaluation")
public class Evaluation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private TypeEvalEnum type;

    private LocalDate date;
    private String salle;
    private Double coefficient;
    private String statut;

    @ManyToOne
    @JoinColumn(name = "formation_id")
    @JsonIgnoreProperties({"cours", "evaluations", "formateurs"})
    private Formation formation;

    @JsonIgnore
    @OneToMany(mappedBy = "evaluation")
    private List<Note> notes;
}
