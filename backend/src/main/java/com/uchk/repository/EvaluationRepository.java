package com.uchk.repository;

import com.uchk.entity.Evaluation;
import com.uchk.enums.TypeEvalEnum;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EvaluationRepository extends JpaRepository<Evaluation, Long> {

    List<Evaluation> findByFormationId(Long formationId);

    List<Evaluation> findByType(TypeEvalEnum type);
}
