package com.uchk.repository;

import com.uchk.entity.Stage;
import com.uchk.enums.StatutStageEnum;
import com.uchk.enums.TypeInsertionEnum;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StageRepository extends JpaRepository<Stage, Long> {

    List<Stage> findByEtudiantId(Long etudiantId);

    List<Stage> findByStatut(StatutStageEnum statut);

    List<Stage> findByTypeInsertion(TypeInsertionEnum typeInsertion);
}
