package com.uchk.repository;

import com.uchk.entity.BudgetLigne;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BudgetLigneRepository extends JpaRepository<BudgetLigne, Long> {

    List<BudgetLigne> findByAnnee(Integer annee);
}
