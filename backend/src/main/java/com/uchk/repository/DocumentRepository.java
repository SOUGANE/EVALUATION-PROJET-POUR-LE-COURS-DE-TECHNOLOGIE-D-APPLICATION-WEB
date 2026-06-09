package com.uchk.repository;

import com.uchk.entity.Document;
import com.uchk.enums.NiveauAccesEnum;
import com.uchk.enums.TypeDocEnum;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DocumentRepository extends JpaRepository<Document, Long> {

    List<Document> findByType(TypeDocEnum type);

    List<Document> findByNiveauAcces(NiveauAccesEnum niveau);
}
