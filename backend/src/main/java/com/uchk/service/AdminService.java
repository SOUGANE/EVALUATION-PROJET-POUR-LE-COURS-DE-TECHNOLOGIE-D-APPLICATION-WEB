package com.uchk.service;

import com.uchk.dto.request.UtilisateurRequest;
import com.uchk.entity.BudgetLigne;
import com.uchk.entity.Courrier;
import com.uchk.entity.Document;
import com.uchk.entity.Utilisateur;
import com.uchk.enums.SensCourrierEnum;
import com.uchk.enums.TypeDocEnum;
import com.uchk.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final CourrierRepository courrierRepository;
    private final DocumentRepository documentRepository;
    private final BudgetLigneRepository budgetLigneRepository;
    private final EtudiantRepository etudiantRepository;
    private final FormationRepository formationRepository;
    private final FormateurRepository formateurRepository;
    private final UtilisateurRepository utilisateurRepository;
    private final PasswordEncoder passwordEncoder;

    // ── Courrier ──────────────────────────────────────────────────────────────

    public List<Courrier> findAllCourriers() {
        return courrierRepository.findAll();
    }

    public Courrier findCourrierById(Long id) {
        return courrierRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Courrier introuvable : " + id));
    }

    @Transactional
    public Courrier createCourrier(Courrier courrier) {
        return courrierRepository.save(courrier);
    }

    @Transactional
    public Courrier updateCourrier(Long id, Courrier updates) {
        Courrier existing = findCourrierById(id);
        existing.setSens(updates.getSens());
        existing.setObjet(updates.getObjet());
        existing.setDateCourrier(updates.getDateCourrier());
        existing.setExpediteur(updates.getExpediteur());
        existing.setDestinataire(updates.getDestinataire());
        existing.setStatut(updates.getStatut());
        existing.setNumeroEnregistrement(updates.getNumeroEnregistrement());
        return courrierRepository.save(existing);
    }

    @Transactional
    public void deleteCourrier(Long id) {
        findCourrierById(id);
        courrierRepository.deleteById(id);
    }

    public List<Courrier> findCourriersBySens(SensCourrierEnum sens) {
        return courrierRepository.findBySens(sens);
    }

    // ── Document ──────────────────────────────────────────────────────────────

    public List<Document> findAllDocuments() {
        return documentRepository.findAll();
    }

    @Transactional
    public Document createDocument(Document document) {
        return documentRepository.save(document);
    }

    @Transactional
    public void deleteDocument(Long id) {
        documentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Document introuvable : " + id));
        documentRepository.deleteById(id);
    }

    @Transactional
    public void deleteBudgetLigne(Long id) {
        budgetLigneRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ligne budgétaire introuvable : " + id));
        budgetLigneRepository.deleteById(id);
    }

    public List<Document> findDocumentsByType(TypeDocEnum type) {
        return documentRepository.findByType(type);
    }

    // ── Budget ────────────────────────────────────────────────────────────────

    public List<BudgetLigne> findBudgetByAnnee(Integer annee) {
        return budgetLigneRepository.findByAnnee(annee);
    }

    @Transactional
    public BudgetLigne createBudgetLigne(BudgetLigne budgetLigne) {
        return budgetLigneRepository.save(budgetLigne);
    }

    @Transactional
    public BudgetLigne updateBudgetLigne(Long id, BudgetLigne updates) {
        BudgetLigne existing = budgetLigneRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ligne budgétaire introuvable : " + id));
        existing.setAnnee(updates.getAnnee());
        existing.setCategorie(updates.getCategorie());
        existing.setMontantPrevisionnel(updates.getMontantPrevisionnel());
        existing.setMontantRealise(updates.getMontantRealise());
        existing.setStatut(updates.getStatut());
        return budgetLigneRepository.save(existing);
    }

    // ── RH ────────────────────────────────────────────────────────────────────

    public List<com.uchk.entity.Formateur> findAllFormateurs() {
        return formateurRepository.findAll();
    }

    // ── Utilisateurs ──────────────────────────────────────────────────────────

    public List<Utilisateur> findAllUtilisateurs() {
        return utilisateurRepository.findAll();
    }

    public Utilisateur findUtilisateurById(Long id) {
        return utilisateurRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable : " + id));
    }

    @Transactional
    public Utilisateur createUtilisateur(UtilisateurRequest req) {
        Utilisateur u = new Utilisateur();
        u.setNom(req.getNom());
        u.setPrenom(req.getPrenom());
        u.setEmail(req.getEmail());
        u.setMotDePasse(passwordEncoder.encode(req.getMotDePasse()));
        u.setRole(req.getRole());
        u.setActif(req.getActif() != null ? req.getActif() : true);
        u.setDateCreation(LocalDateTime.now());
        return utilisateurRepository.save(u);
    }

    @Transactional
    public Utilisateur updateUtilisateur(Long id, UtilisateurRequest req) {
        Utilisateur u = findUtilisateurById(id);
        if (req.getNom()    != null) u.setNom(req.getNom());
        if (req.getPrenom() != null) u.setPrenom(req.getPrenom());
        if (req.getEmail()  != null) u.setEmail(req.getEmail());
        if (req.getRole()   != null) u.setRole(req.getRole());
        if (req.getActif()  != null) u.setActif(req.getActif());
        if (req.getMotDePasse() != null && !req.getMotDePasse().isBlank())
            u.setMotDePasse(passwordEncoder.encode(req.getMotDePasse()));
        return utilisateurRepository.save(u);
    }

    @Transactional
    public void deleteUtilisateur(Long id) {
        utilisateurRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable : " + id));
        utilisateurRepository.deleteById(id);
    }

    // ── Stats ─────────────────────────────────────────────────────────────────

    public Map<String, Object> getStatsGlobales() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("nbEtudiants", etudiantRepository.count());
        stats.put("nbFormations", formationRepository.count());
        stats.put("nbCourriers", courrierRepository.count());
        stats.put("nbFormateurs", formateurRepository.count());
        return stats;
    }
}
