package com.uchk.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.uchk.enums.TypeReunionEnum;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "compte_rendu")
public class CompteRendu {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private TypeReunionEnum type;

    private String titre;
    private LocalDateTime dateReunion;
    private String lieu;

    @Column(columnDefinition = "TEXT")
    private String contenu;

    private String statut;

    @ManyToOne
    @JoinColumn(name = "formation_id", nullable = true)
    @JsonIgnoreProperties({"cours", "evaluations", "formateurs"})
    private Formation formation;

    @ManyToMany
    @JoinTable(
        name = "compte_rendu_participant",
        joinColumns = @JoinColumn(name = "compte_rendu_id"),
        inverseJoinColumns = @JoinColumn(name = "utilisateur_id")
    )
    @JsonIgnoreProperties({"notes", "stages", "diplomes", "formation", "motDePasse", "cours", "formations"})
    private List<Utilisateur> participants;
}
