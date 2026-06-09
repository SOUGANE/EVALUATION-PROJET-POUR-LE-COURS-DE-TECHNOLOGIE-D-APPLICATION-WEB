package com.uchk.entity;

import com.uchk.enums.TypePartenaireEnum;
import jakarta.persistence.*;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "partenaire")
public class Partenaire {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String raisonSociale;
    private String secteur;
    private String contact;
    private String email;

    @Enumerated(EnumType.STRING)
    private TypePartenaireEnum typePartenariat;
}
