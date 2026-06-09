package com.uchk.service;

import com.uchk.entity.Cours;
import com.uchk.entity.Evaluation;
import com.uchk.entity.Formation;
import com.uchk.entity.Formateur;
import com.uchk.repository.CoursRepository;
import com.uchk.repository.EvaluationRepository;
import com.uchk.repository.FormateurRepository;
import com.uchk.repository.FormationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FormationService {

    private final FormationRepository formationRepository;
    private final CoursRepository coursRepository;
    private final EvaluationRepository evaluationRepository;
    private final FormateurRepository formateurRepository;

    public List<Formation> findAll() {
        return formationRepository.findAll();
    }

    public Formation findById(Long id) {
        return formationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Formation introuvable : " + id));
    }

    @Transactional
    public Formation create(Formation formation) {
        return formationRepository.save(formation);
    }

    @Transactional
    public Formation update(Long id, Formation updates) {
        Formation existing = findById(id);
        existing.setIntitule(updates.getIntitule());
        existing.setType(updates.getType());
        existing.setNiveau(updates.getNiveau());
        existing.setDateDebut(updates.getDateDebut());
        existing.setDateFin(updates.getDateFin());
        existing.setMontantFinancement(updates.getMontantFinancement());
        existing.setTypeFinancement(updates.getTypeFinancement());
        existing.setNbFormesH(updates.getNbFormesH());
        existing.setNbFormesF(updates.getNbFormesF());
        return formationRepository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        findById(id);
        formationRepository.deleteById(id);
    }

    public List<Cours> getCoursByFormationId(Long id) {
        return coursRepository.findByFormationId(id);
    }

    public List<Evaluation> getEvaluationsByFormationId(Long id) {
        return evaluationRepository.findByFormationId(id);
    }

    public List<Formateur> getFormateursByFormationId(Long id) {
        return findById(id).getFormateurs();
    }

    @Transactional
    public void assignerFormateur(Long formationId, Long formateurId) {
        Formation formation = findById(formationId);
        Formateur formateur = formateurRepository.findById(formateurId)
                .orElseThrow(() -> new RuntimeException("Formateur introuvable : " + formateurId));
        if (formation.getFormateurs() == null) {
            formation.setFormateurs(new ArrayList<>());
        }
        if (!formation.getFormateurs().contains(formateur)) {
            formation.getFormateurs().add(formateur);
            formationRepository.save(formation);
        }
    }
}
