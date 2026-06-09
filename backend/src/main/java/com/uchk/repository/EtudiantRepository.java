package com.uchk.repository;

import com.uchk.entity.Etudiant;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface EtudiantRepository extends JpaRepository<Etudiant, Long> {

    Optional<Etudiant> findByIne(String ine);

    List<Etudiant> findByFormationId(Long formationId);

    List<Etudiant> findByPromo(String promo);
}
