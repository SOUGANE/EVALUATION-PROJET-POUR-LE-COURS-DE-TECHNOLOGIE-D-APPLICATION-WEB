package com.uchk.service;

import com.uchk.entity.CompteRendu;
import com.uchk.enums.TypeReunionEnum;
import com.uchk.repository.CompteRenduRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class CommunicationService {

    private final CompteRenduRepository compteRenduRepository;

    public List<CompteRendu> findAll() {
        return compteRenduRepository.findAll();
    }

    public CompteRendu findById(Long id) {
        return compteRenduRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Compte rendu introuvable : " + id));
    }

    @Transactional
    public CompteRendu create(CompteRendu compteRendu) {
        return compteRenduRepository.save(compteRendu);
    }

    @Transactional
    public CompteRendu update(Long id, CompteRendu updates) {
        CompteRendu existing = findById(id);
        existing.setType(updates.getType());
        existing.setTitre(updates.getTitre());
        existing.setDateReunion(updates.getDateReunion());
        existing.setLieu(updates.getLieu());
        existing.setContenu(updates.getContenu());
        existing.setStatut(updates.getStatut());
        existing.setParticipants(updates.getParticipants());
        return compteRenduRepository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        findById(id);
        compteRenduRepository.deleteById(id);
    }

    public List<CompteRendu> findByType(TypeReunionEnum type) {
        return compteRenduRepository.findByType(type);
    }

    public List<CompteRendu> findByStatut(String statut) {
        return compteRenduRepository.findByStatut(statut);
    }

    public void notifierParticipants(Long id) {
        CompteRendu compteRendu = findById(id);
        log.info("=== Notifications pour : {} [{}] ===", compteRendu.getTitre(), compteRendu.getType());
        if (compteRendu.getParticipants() != null) {
            compteRendu.getParticipants().forEach(p ->
                log.info("  → Notification envoyée à {} {} ({})", p.getNom(), p.getPrenom(), p.getEmail())
            );
        }
    }
}
