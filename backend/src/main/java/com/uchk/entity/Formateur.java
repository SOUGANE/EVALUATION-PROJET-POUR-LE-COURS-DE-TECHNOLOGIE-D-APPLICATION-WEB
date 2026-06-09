package com.uchk.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.uchk.enums.TypeFormateurEnum;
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
@Table(name = "formateur")
@DiscriminatorValue("FORMATEUR")
public class Formateur extends Utilisateur {

    @Column(unique = true)
    private String matricule;

    private String specialite;

    @Enumerated(EnumType.STRING)
    private TypeFormateurEnum typeFormateur;

    private String grade;

    @JsonIgnore
    @ManyToMany(mappedBy = "formateurs")
    private List<Formation> formations;

    @JsonIgnore
    @ManyToMany(mappedBy = "formateurs")
    private List<Cours> cours;
}
