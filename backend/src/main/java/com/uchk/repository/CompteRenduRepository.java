package com.uchk.repository;

import com.uchk.entity.CompteRendu;
import com.uchk.enums.TypeReunionEnum;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CompteRenduRepository extends JpaRepository<CompteRendu, Long> {

    List<CompteRendu> findByType(TypeReunionEnum type);

    List<CompteRendu> findByStatut(String statut);
}
