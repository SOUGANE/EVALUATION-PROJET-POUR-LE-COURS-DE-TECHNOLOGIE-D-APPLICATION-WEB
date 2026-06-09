package com.uchk.controller;

import com.uchk.dto.request.UtilisateurRequest;
import com.uchk.entity.BudgetLigne;
import com.uchk.entity.Courrier;
import com.uchk.entity.Document;
import com.uchk.enums.SensCourrierEnum;
import com.uchk.enums.TypeDocEnum;
import com.uchk.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    // ── Courrier ──────────────────────────────────────────────────────────────

    @GetMapping("/courrier")
    public ResponseEntity<Map<String, Object>> getCourriers(
            @RequestParam(required = false) SensCourrierEnum sens) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", sens != null
                ? adminService.findCourriersBySens(sens)
                : adminService.findAllCourriers());
        response.put("message", "Liste des courriers");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/courrier/{id}")
    public ResponseEntity<Map<String, Object>> getCourrierById(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", adminService.findCourrierById(id));
        response.put("message", "Courrier trouvé");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/courrier")
    public ResponseEntity<Map<String, Object>> createCourrier(@RequestBody Courrier courrier) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", adminService.createCourrier(courrier));
        response.put("message", "Courrier créé");
        return ResponseEntity.ok(response);
    }

    @PutMapping("/courrier/{id}")
    public ResponseEntity<Map<String, Object>> updateCourrier(@PathVariable Long id,
                                                              @RequestBody Courrier courrier) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", adminService.updateCourrier(id, courrier));
        response.put("message", "Courrier mis à jour");
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/courrier/{id}")
    public ResponseEntity<Map<String, Object>> deleteCourrier(@PathVariable Long id) {
        adminService.deleteCourrier(id);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", null);
        response.put("message", "Courrier supprimé");
        return ResponseEntity.ok(response);
    }

    // ── Document ──────────────────────────────────────────────────────────────

    @GetMapping("/documents")
    public ResponseEntity<Map<String, Object>> getDocuments(
            @RequestParam(required = false) TypeDocEnum type) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", type != null
                ? adminService.findDocumentsByType(type)
                : adminService.findAllDocuments());
        response.put("message", "Liste des documents");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/documents")
    public ResponseEntity<Map<String, Object>> createDocument(@RequestBody Document document) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", adminService.createDocument(document));
        response.put("message", "Document créé");
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/documents/{id}")
    public ResponseEntity<Map<String, Object>> deleteDocument(@PathVariable Long id) {
        adminService.deleteDocument(id);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", null);
        response.put("message", "Document supprimé");
        return ResponseEntity.ok(response);
    }

    // ── Budget ────────────────────────────────────────────────────────────────

    @GetMapping("/budget/{annee}")
    public ResponseEntity<Map<String, Object>> getBudgetByAnnee(@PathVariable Integer annee) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", adminService.findBudgetByAnnee(annee));
        response.put("message", "Budget " + annee);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/budget")
    public ResponseEntity<Map<String, Object>> createBudgetLigne(@RequestBody BudgetLigne budgetLigne) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", adminService.createBudgetLigne(budgetLigne));
        response.put("message", "Ligne budgétaire créée");
        return ResponseEntity.ok(response);
    }

    @PutMapping("/budget/{id}")
    public ResponseEntity<Map<String, Object>> updateBudgetLigne(@PathVariable Long id,
                                                                  @RequestBody BudgetLigne budgetLigne) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", adminService.updateBudgetLigne(id, budgetLigne));
        response.put("message", "Ligne budgétaire mise à jour");
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/budget/{id}")
    public ResponseEntity<Map<String, Object>> deleteBudgetLigne(@PathVariable Long id) {
        adminService.deleteBudgetLigne(id);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", null);
        response.put("message", "Ligne budgétaire supprimée");
        return ResponseEntity.ok(response);
    }

    // ── RH ────────────────────────────────────────────────────────────────────

    @GetMapping("/personnel/formateurs")
    public ResponseEntity<Map<String, Object>> getFormateurs() {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", adminService.findAllFormateurs());
        response.put("message", "Liste des formateurs");
        return ResponseEntity.ok(response);
    }

    // ── Utilisateurs ──────────────────────────────────────────────────────────

    @GetMapping("/utilisateurs")
    public ResponseEntity<Map<String, Object>> getUtilisateurs() {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", adminService.findAllUtilisateurs());
        response.put("message", "Liste des utilisateurs");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/utilisateurs/{id}")
    public ResponseEntity<Map<String, Object>> getUtilisateurById(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", adminService.findUtilisateurById(id));
        response.put("message", "Utilisateur trouvé");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/utilisateurs")
    public ResponseEntity<Map<String, Object>> createUtilisateur(@RequestBody UtilisateurRequest req) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", adminService.createUtilisateur(req));
        response.put("message", "Utilisateur créé");
        return ResponseEntity.ok(response);
    }

    @PutMapping("/utilisateurs/{id}")
    public ResponseEntity<Map<String, Object>> updateUtilisateur(@PathVariable Long id,
                                                                  @RequestBody UtilisateurRequest req) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", adminService.updateUtilisateur(id, req));
        response.put("message", "Utilisateur mis à jour");
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/utilisateurs/{id}")
    public ResponseEntity<Map<String, Object>> deleteUtilisateur(@PathVariable Long id) {
        adminService.deleteUtilisateur(id);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", null);
        response.put("message", "Utilisateur supprimé");
        return ResponseEntity.ok(response);
    }

    // ── Stats ─────────────────────────────────────────────────────────────────

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", adminService.getStatsGlobales());
        response.put("message", "Statistiques globales");
        return ResponseEntity.ok(response);
    }
}
