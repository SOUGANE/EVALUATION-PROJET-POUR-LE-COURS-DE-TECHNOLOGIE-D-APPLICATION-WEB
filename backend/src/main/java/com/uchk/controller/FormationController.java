package com.uchk.controller;

import com.uchk.entity.Formation;
import com.uchk.service.FormationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/formations")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class FormationController {

    private final FormationService formationService;

    @GetMapping
    public ResponseEntity<Map<String, Object>> findAll() {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", formationService.findAll());
        response.put("message", "Liste des formations");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> findById(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", formationService.findById(id));
        response.put("message", "Formation trouvée");
        return ResponseEntity.ok(response);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> create(@RequestBody Formation formation) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", formationService.create(formation));
        response.put("message", "Formation créée");
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> update(@PathVariable Long id,
                                                      @RequestBody Formation formation) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", formationService.update(id, formation));
        response.put("message", "Formation mise à jour");
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> delete(@PathVariable Long id) {
        formationService.delete(id);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", null);
        response.put("message", "Formation supprimée");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}/cours")
    public ResponseEntity<Map<String, Object>> getCours(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", formationService.getCoursByFormationId(id));
        response.put("message", "Cours de la formation");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}/evaluations")
    public ResponseEntity<Map<String, Object>> getEvaluations(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", formationService.getEvaluationsByFormationId(id));
        response.put("message", "Évaluations de la formation");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}/formateurs")
    public ResponseEntity<Map<String, Object>> getFormateurs(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", formationService.getFormateursByFormationId(id));
        response.put("message", "Formateurs de la formation");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/{id}/formateurs/{fid}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> assignerFormateur(@PathVariable Long id,
                                                                  @PathVariable Long fid) {
        formationService.assignerFormateur(id, fid);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", null);
        response.put("message", "Formateur assigné à la formation");
        return ResponseEntity.ok(response);
    }
}
