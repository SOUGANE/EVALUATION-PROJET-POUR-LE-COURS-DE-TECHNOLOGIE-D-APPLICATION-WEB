package com.uchk.controller;

import com.uchk.entity.CompteRendu;
import com.uchk.enums.TypeReunionEnum;
import com.uchk.service.CommunicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/communication")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class CommunicationController {

    private final CommunicationService communicationService;

    @GetMapping("/comptes-rendus")
    public ResponseEntity<Map<String, Object>> findAll(
            @RequestParam(required = false) TypeReunionEnum type) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", type != null
                ? communicationService.findByType(type)
                : communicationService.findAll());
        response.put("message", "Liste des comptes rendus");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/comptes-rendus/{id}")
    public ResponseEntity<Map<String, Object>> findById(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", communicationService.findById(id));
        response.put("message", "Compte rendu trouvé");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/comptes-rendus")
    public ResponseEntity<Map<String, Object>> create(@RequestBody CompteRendu compteRendu) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", communicationService.create(compteRendu));
        response.put("message", "Compte rendu créé");
        return ResponseEntity.ok(response);
    }

    @PutMapping("/comptes-rendus/{id}")
    public ResponseEntity<Map<String, Object>> update(@PathVariable Long id,
                                                      @RequestBody CompteRendu compteRendu) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", communicationService.update(id, compteRendu));
        response.put("message", "Compte rendu mis à jour");
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/comptes-rendus/{id}")
    public ResponseEntity<Map<String, Object>> delete(@PathVariable Long id) {
        communicationService.delete(id);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", null);
        response.put("message", "Compte rendu supprimé");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/comptes-rendus/{id}/notifier")
    public ResponseEntity<Map<String, Object>> notifier(@PathVariable Long id) {
        communicationService.notifierParticipants(id);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", null);
        response.put("message", "Participants notifiés");
        return ResponseEntity.ok(response);
    }
}
