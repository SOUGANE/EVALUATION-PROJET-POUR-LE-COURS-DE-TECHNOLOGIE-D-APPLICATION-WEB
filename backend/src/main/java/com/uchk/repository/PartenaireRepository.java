package com.uchk.repository;

import com.uchk.entity.Partenaire;
import com.uchk.enums.TypePartenaireEnum;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PartenaireRepository extends JpaRepository<Partenaire, Long> {

    List<Partenaire> findByTypePartenariat(TypePartenaireEnum type);
}
