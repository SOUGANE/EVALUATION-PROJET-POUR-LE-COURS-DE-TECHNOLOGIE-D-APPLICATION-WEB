package com.uchk.service;

import com.uchk.entity.Partenaire;
import com.uchk.entity.Stage;
import com.uchk.enums.StatutStageEnum;
import com.uchk.enums.TypeInsertionEnum;
import com.uchk.repository.EtudiantRepository;
import com.uchk.repository.PartenaireRepository;
import com.uchk.repository.StageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class InsertionService {

    private final StageRepository stageRepository;
    private final PartenaireRepository partenaireRepository;
    private final EtudiantRepository etudiantRepository;

    // ── Stages ────────────────────────────────────────────────────────────────

    public List<Stage> findAllStages() {
        return stageRepository.findAll();
    }

    public Stage findStageById(Long id) {
        return stageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Stage introuvable : " + id));
    }

    @Transactional
    public Stage createStage(Stage stage) {
        return stageRepository.save(stage);
    }

    @Transactional
    public Stage updateStage(Long id, Stage updates) {
        Stage existing = findStageById(id);
        existing.setDateDebut(updates.getDateDebut());
        existing.setDateFin(updates.getDateFin());
        existing.setEntreprise(updates.getEntreprise());
        existing.setSujet(updates.getSujet());
        existing.setBilan(updates.getBilan());
        existing.setStatut(updates.getStatut());
        existing.setTypeInsertion(updates.getTypeInsertion());
        existing.setRegistreContact(updates.getRegistreContact());
        existing.setPartenaire(updates.getPartenaire());
        return stageRepository.save(existing);
    }

    @Transactional
    public void deleteStage(Long id) {
        findStageById(id);
        stageRepository.deleteById(id);
    }

    public List<Stage> findStagesByStatut(StatutStageEnum statut) {
        return stageRepository.findByStatut(statut);
    }

    // ── Partenaires ───────────────────────────────────────────────────────────

    public List<Partenaire> findAllPartenaires() {
        return partenaireRepository.findAll();
    }

    @Transactional
    public Partenaire createPartenaire(Partenaire partenaire) {
        return partenaireRepository.save(partenaire);
    }

    @Transactional
    public Partenaire updatePartenaire(Long id, Partenaire updates) {
        Partenaire existing = partenaireRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Partenaire introuvable : " + id));
        existing.setRaisonSociale(updates.getRaisonSociale());
        existing.setSecteur(updates.getSecteur());
        existing.setContact(updates.getContact());
        existing.setEmail(updates.getEmail());
        existing.setTypePartenariat(updates.getTypePartenariat());
        return partenaireRepository.save(existing);
    }

    public List<Stage> findStagesByTypeInsertion(TypeInsertionEnum type) {
        return stageRepository.findByTypeInsertion(type);
    }

    // ── Stats ─────────────────────────────────────────────────────────────────

    public Map<String, Object> getStatsInsertion() {
        long totalSortants = etudiantRepository.count();
        long enStage  = stageRepository.findByStatut(StatutStageEnum.EN_COURS).size();
        long termines = stageRepository.findByStatut(StatutStageEnum.TERMINE).size();
        long valides  = stageRepository.findByStatut(StatutStageEnum.VALIDE).size();
        long autoEmploi    = stageRepository.findByTypeInsertion(TypeInsertionEnum.AUTO_EMPLOI).size();
        long emploiSalarie = stageRepository.findByTypeInsertion(TypeInsertionEnum.EMPLOI_SALARIE).size();
        long poursuiteEtudes = stageRepository.findByTypeInsertion(TypeInsertionEnum.POURSUITE_ETUDES).size();

        double taux = totalSortants > 0 ? (double) valides / totalSortants * 100 : 0;

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalSortants", totalSortants);
        stats.put("enStage", enStage);
        stats.put("termines", termines);
        stats.put("valides", valides);
        stats.put("tauxValidation", Math.round(taux * 100.0) / 100.0);
        stats.put("autoEmploi", autoEmploi);
        stats.put("emploiSalarie", emploiSalarie);
        stats.put("poursuiteEtudes", poursuiteEtudes);
        return stats;
    }
}
