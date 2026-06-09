package com.uchk.repository;

import com.uchk.entity.Cours;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;

public interface CoursRepository extends JpaRepository<Cours, Long> {

    List<Cours> findByFormationId(Long formationId);

    List<Cours> findByDateHeureBetween(LocalDateTime debut, LocalDateTime fin);
}
