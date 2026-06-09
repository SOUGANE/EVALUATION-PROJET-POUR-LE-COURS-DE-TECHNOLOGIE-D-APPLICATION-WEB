package com.uchk.repository;

import com.uchk.entity.Formateur;
import com.uchk.enums.TypeFormateurEnum;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface FormateurRepository extends JpaRepository<Formateur, Long> {

    List<Formateur> findByTypeFormateur(TypeFormateurEnum type);

    Optional<Formateur> findByMatricule(String matricule);
}
