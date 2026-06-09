package com.uchk.repository;

import com.uchk.entity.Courrier;
import com.uchk.enums.SensCourrierEnum;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface CourrierRepository extends JpaRepository<Courrier, Long> {

    List<Courrier> findBySens(SensCourrierEnum sens);

    List<Courrier> findByStatut(String statut);

    List<Courrier> findByDateCourrierBetween(LocalDate debut, LocalDate fin);
}
