package com.uchk.controller;

import com.uchk.entity.Etudiant;
import com.uchk.service.EtudiantService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/etudiants")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class EtudiantController {

    private final EtudiantService etudiantService;

    @GetMapping
    public ResponseEntity<Map<String, Object>> findAll(Pageable pageable) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", etudiantService.findAll(pageable));
        response.put("message", "Liste des étudiants");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> findById(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", etudiantService.findById(id));
        response.put("message", "Étudiant trouvé");
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@RequestBody Etudiant etudiant) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", etudiantService.create(etudiant));
        response.put("message", "Étudiant créé");
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> update(@PathVariable Long id,
                                                      @RequestBody Etudiant etudiant) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", etudiantService.update(id, etudiant));
        response.put("message", "Étudiant mis à jour");
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> delete(@PathVariable Long id) {
        etudiantService.delete(id);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", null);
        response.put("message", "Étudiant supprimé");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}/notes")
    public ResponseEntity<Map<String, Object>> getNotes(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", etudiantService.getNotesByEtudiantId(id));
        response.put("message", "Notes de l'étudiant");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}/moyenne")
    public ResponseEntity<Map<String, Object>> getMoyenne(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", etudiantService.getMoyenneByEtudiantId(id));
        response.put("message", "Moyenne de l'étudiant");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}/stages")
    public ResponseEntity<Map<String, Object>> getStages(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", etudiantService.getStagesByEtudiantId(id));
        response.put("message", "Stages de l'étudiant");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}/diplomes")
    public ResponseEntity<Map<String, Object>> getDiplomes(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", etudiantService.getDiplomesByEtudiantId(id));
        response.put("message", "Diplômes de l'étudiant");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}/cours")
    public ResponseEntity<Map<String, Object>> getCours(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", etudiantService.getCoursByEtudiantFormation(id));
        response.put("message", "Cours de la formation de l'étudiant");
        return ResponseEntity.ok(response);
    }
}
