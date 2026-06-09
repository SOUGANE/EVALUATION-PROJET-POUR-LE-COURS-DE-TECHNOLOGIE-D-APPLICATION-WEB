package com.uchk.service;

import com.uchk.entity.*;
import com.uchk.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EtudiantService {

    private final EtudiantRepository etudiantRepository;
    private final NoteRepository noteRepository;
    private final StageRepository stageRepository;
    private final DiplomeRepository diplomeRepository;
    private final CoursRepository coursRepository;

    public Page<Etudiant> findAll(Pageable pageable) {
        return etudiantRepository.findAll(pageable);
    }

    public Etudiant findById(Long id) {
        return etudiantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Étudiant introuvable : " + id));
    }

    @Transactional
    public Etudiant create(Etudiant etudiant) {
        return etudiantRepository.save(etudiant);
    }

    @Transactional
    public Etudiant update(Long id, Etudiant updates) {
        Etudiant existing = findById(id);
        existing.setNom(updates.getNom());
        existing.setPrenom(updates.getPrenom());
        existing.setEmail(updates.getEmail());
        existing.setActif(updates.isActif());
        existing.setIne(updates.getIne());
        existing.setDateNaissance(updates.getDateNaissance());
        existing.setAnneeDebut(updates.getAnneeDebut());
        existing.setAnneeSortie(updates.getAnneeSortie());
        existing.setPromo(updates.getPromo());
        existing.setAutresFormations(updates.getAutresFormations());
        existing.setFormation(updates.getFormation());
        return etudiantRepository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        findById(id);
        etudiantRepository.deleteById(id);
    }

    public List<Note> getNotesByEtudiantId(Long id) {
        return noteRepository.findByEtudiantId(id);
    }

    public Double getMoyenneByEtudiantId(Long id) {
        return noteRepository.calculerMoyenne(id);
    }

    @Transactional(readOnly = true)
    public List<Stage> getStagesByEtudiantId(Long id) {
        return stageRepository.findByEtudiantId(id);
    }

    public List<Diplome> getDiplomesByEtudiantId(Long id) {
        return diplomeRepository.findByEtudiantId(id);
    }

    public List<Cours> getCoursByEtudiantFormation(Long id) {
        Etudiant etudiant = findById(id);
        if (etudiant.getFormation() == null) {
            return List.of();
        }
        return coursRepository.findByFormationId(etudiant.getFormation().getId());
    }
}
