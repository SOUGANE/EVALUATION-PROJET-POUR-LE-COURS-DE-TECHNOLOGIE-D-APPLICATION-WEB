package com.uchk.repository;

import com.uchk.entity.Diplome;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DiplomeRepository extends JpaRepository<Diplome, Long> {

    List<Diplome> findByEtudiantId(Long etudiantId);
}
