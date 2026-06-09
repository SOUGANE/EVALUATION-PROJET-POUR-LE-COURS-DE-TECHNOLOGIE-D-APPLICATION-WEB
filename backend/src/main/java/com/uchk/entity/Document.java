package com.uchk.entity;

import com.uchk.enums.NiveauAccesEnum;
import com.uchk.enums.TypeDocEnum;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "document")
public class Document {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private TypeDocEnum type;

    private String reference;
    private LocalDate dateCreation;
    private String cheminFichier;

    @Enumerated(EnumType.STRING)
    private NiveauAccesEnum niveauAcces;

    private String statut;

    @ManyToOne
    @JoinColumn(name = "createur_id")
    private Utilisateur createur;
}
