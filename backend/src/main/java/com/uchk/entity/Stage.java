package com.uchk.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.uchk.enums.StatutStageEnum;
import com.uchk.enums.TypeInsertionEnum;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "stage")
public class Stage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate dateDebut;
    private LocalDate dateFin;
    private String entreprise;
    private String sujet;

    @Column(columnDefinition = "TEXT")
    private String bilan;

    @Enumerated(EnumType.STRING)
    private StatutStageEnum statut;

    @Enumerated(EnumType.STRING)
    private TypeInsertionEnum typeInsertion;

    @Column(columnDefinition = "TEXT")
    private String registreContact;

    @ManyToOne
    @JoinColumn(name = "etudiant_id")
    @JsonIgnoreProperties({"notes", "stages", "diplomes", "formation", "motDePasse"})
    private Etudiant etudiant;

    @ManyToOne
    @JoinColumn(name = "partenaire_id", nullable = true)
    private Partenaire partenaire;
}
