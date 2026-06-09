package com.uchk.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "note")
public class Note {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double valeur;
    private String mention;
    private LocalDate dateSaisie;

    @ManyToOne
    @JoinColumn(name = "evaluation_id")
    @JsonIgnoreProperties({"notes"})
    private Evaluation evaluation;

    @ManyToOne
    @JoinColumn(name = "etudiant_id")
    @JsonIgnoreProperties({"notes", "stages", "diplomes", "formation", "motDePasse"})
    private Etudiant etudiant;
}
