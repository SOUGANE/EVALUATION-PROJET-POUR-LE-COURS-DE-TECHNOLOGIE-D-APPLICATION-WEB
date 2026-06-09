package com.uchk.controller;

import com.uchk.entity.Partenaire;
import com.uchk.entity.Stage;
import com.uchk.enums.StatutStageEnum;
import com.uchk.service.InsertionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/insertion")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class InsertionController {

    private final InsertionService insertionService;

    // ── Stages ────────────────────────────────────────────────────────────────

    @GetMapping("/stages")
    public ResponseEntity<Map<String, Object>> findAllStages(
            @RequestParam(required = false) StatutStageEnum statut) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", statut != null
                ? insertionService.findStagesByStatut(statut)
                : insertionService.findAllStages());
        response.put("message", "Liste des stages");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/stages/{id}")
    public ResponseEntity<Map<String, Object>> findStageById(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", insertionService.findStageById(id));
        response.put("message", "Stage trouvé");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/stages")
    public ResponseEntity<Map<String, Object>> createStage(@RequestBody Stage stage) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", insertionService.createStage(stage));
        response.put("message", "Stage créé");
        return ResponseEntity.ok(response);
    }

    @PutMapping("/stages/{id}")
    public ResponseEntity<Map<String, Object>> updateStage(@PathVariable Long id,
                                                           @RequestBody Stage stage) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", insertionService.updateStage(id, stage));
        response.put("message", "Stage mis à jour");
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/stages/{id}")
    public ResponseEntity<Map<String, Object>> deleteStage(@PathVariable Long id) {
        insertionService.deleteStage(id);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", null);
        response.put("message", "Stage supprimé");
        return ResponseEntity.ok(response);
    }

    // ── Partenaires ───────────────────────────────────────────────────────────

    @GetMapping("/partenaires")
    public ResponseEntity<Map<String, Object>> findAllPartenaires() {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", insertionService.findAllPartenaires());
        response.put("message", "Liste des partenaires");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/partenaires")
    public ResponseEntity<Map<String, Object>> createPartenaire(@RequestBody Partenaire partenaire) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", insertionService.createPartenaire(partenaire));
        response.put("message", "Partenaire créé");
        return ResponseEntity.ok(response);
    }

    @PutMapping("/partenaires/{id}")
    public ResponseEntity<Map<String, Object>> updatePartenaire(@PathVariable Long id,
                                                                @RequestBody Partenaire partenaire) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", insertionService.updatePartenaire(id, partenaire));
        response.put("message", "Partenaire mis à jour");
        return ResponseEntity.ok(response);
    }

    // ── Stats ─────────────────────────────────────────────────────────────────

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", insertionService.getStatsInsertion());
        response.put("message", "Statistiques d'insertion");
        return ResponseEntity.ok(response);
    }
}
