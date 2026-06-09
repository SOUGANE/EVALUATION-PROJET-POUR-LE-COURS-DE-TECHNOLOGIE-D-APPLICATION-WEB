package com.uchk.controller;

import com.uchk.service.ExportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/export")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class ExportController {

    private final ExportService exportService;

    private static final String PDF_MIME  = "application/pdf";
    private static final String XLSX_MIME =
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

    @GetMapping("/releve-notes/{etudiantId}")
    public ResponseEntity<byte[]> exportReleveNotes(@PathVariable Long etudiantId) {
        byte[] pdf = exportService.exportReleveNotes(etudiantId);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_TYPE, PDF_MIME)
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"releve_" + etudiantId + ".pdf\"")
                .contentLength(pdf.length)
                .body(pdf);
    }

    @GetMapping("/liste-etudiants/{formationId}")
    public ResponseEntity<byte[]> exportListeEtudiants(@PathVariable Long formationId) {
        byte[] pdf = exportService.exportListeEtudiants(formationId);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_TYPE, PDF_MIME)
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"liste_etudiants_" + formationId + ".pdf\"")
                .contentLength(pdf.length)
                .body(pdf);
    }

    @GetMapping("/stats-formations")
    public ResponseEntity<byte[]> exportStatsFormations() {
        byte[] xlsx = exportService.exportStatsFormationsExcel();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_TYPE, XLSX_MIME)
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"stats_formations.xlsx\"")
                .contentLength(xlsx.length)
                .body(xlsx);
    }

    @GetMapping("/registre-courrier")
    public ResponseEntity<byte[]> exportRegistreCourrier(
            @RequestParam(defaultValue = "2026") Integer annee) {
        byte[] xlsx = exportService.exportRegistreCourrier(annee);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_TYPE, XLSX_MIME)
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"registre_courrier_" + annee + ".xlsx\"")
                .contentLength(xlsx.length)
                .body(xlsx);
    }
}
