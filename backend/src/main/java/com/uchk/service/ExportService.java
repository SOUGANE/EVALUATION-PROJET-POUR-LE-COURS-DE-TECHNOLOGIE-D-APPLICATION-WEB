package com.uchk.service;

import com.itextpdf.io.font.constants.StandardFonts;
import com.itextpdf.kernel.colors.ColorConstants;
import com.itextpdf.kernel.colors.DeviceRgb;
import com.itextpdf.kernel.events.Event;
import com.itextpdf.kernel.events.IEventHandler;
import com.itextpdf.kernel.events.PdfDocumentEvent;
import com.itextpdf.kernel.font.PdfFont;
import com.itextpdf.kernel.font.PdfFontFactory;
import com.itextpdf.kernel.geom.PageSize;
import com.itextpdf.kernel.geom.Rectangle;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfPage;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.kernel.pdf.canvas.PdfCanvas;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Cell;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.element.Table;
import com.itextpdf.layout.properties.TextAlignment;
import com.itextpdf.layout.properties.UnitValue;
import com.uchk.entity.*;
import com.uchk.repository.*;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.ByteArrayOutputStream;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ExportService {

    private final EtudiantRepository etudiantRepository;
    private final NoteRepository noteRepository;
    private final FormationRepository formationRepository;
    private final CourrierRepository courrierRepository;

    private static final DeviceRgb UCHK_BLUE   = new DeviceRgb(63, 81, 181);
    private static final DeviceRgb ROW_ALT      = new DeviceRgb(235, 238, 255);
    private static final DateTimeFormatter DFMT  = DateTimeFormatter.ofPattern("dd/MM/yyyy");

    // ── PDF 1 : Relevé de notes ───────────────────────────────────────────────

    @Transactional(readOnly = true)
    public byte[] exportReleveNotes(Long etudiantId) {
        Etudiant etudiant = etudiantRepository.findById(etudiantId)
                .orElseThrow(() -> new RuntimeException("Étudiant introuvable : " + etudiantId));
        List<Note> notes   = noteRepository.findByEtudiantId(etudiantId);
        Double    moyenne  = noteRepository.calculerMoyenne(etudiantId);

        try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
            PdfWriter   writer   = new PdfWriter(baos);
            PdfDocument pdf      = new PdfDocument(writer);
            pdf.addEventHandler(PdfDocumentEvent.END_PAGE, new FooterHandler());

            Document document = new Document(pdf, PageSize.A4);
            document.setMargins(40, 36, 60, 36);

            PdfFont bold    = PdfFontFactory.createFont(StandardFonts.HELVETICA_BOLD);
            PdfFont regular = PdfFontFactory.createFont(StandardFonts.HELVETICA);

            // Entête institution
            document.add(new Paragraph("UNIVERSITÉ CHEIKH HAMIDOU KANE")
                    .setFont(bold).setFontSize(14)
                    .setFontColor(UCHK_BLUE)
                    .setTextAlignment(TextAlignment.CENTER));
            document.add(new Paragraph("Système d'Information Universitaire")
                    .setFont(regular).setFontSize(9)
                    .setTextAlignment(TextAlignment.CENTER));

            document.add(new Paragraph(" "));

            // Titre
            String nomComplet = (etudiant.getNom() != null ? etudiant.getNom().toUpperCase() : "") +
                                " " + (etudiant.getPrenom() != null ? etudiant.getPrenom() : "");
            String promo      = etudiant.getPromo() != null ? etudiant.getPromo() : "N/A";
            document.add(new Paragraph("RELEVÉ DE NOTES — " + nomComplet.trim() + " — Promo " + promo)
                    .setFont(bold).setFontSize(12)
                    .setTextAlignment(TextAlignment.CENTER));
            document.add(new Paragraph("INE : " + (etudiant.getIne() != null ? etudiant.getIne() : "N/A"))
                    .setFont(regular).setFontSize(10)
                    .setTextAlignment(TextAlignment.CENTER));
            document.add(new Paragraph(" "));

            // Tableau des notes
            Table table = new Table(UnitValue.createPercentArray(new float[]{40, 15, 15, 20}))
                    .useAllAvailableWidth();

            for (String h : new String[]{"Matière / Évaluation", "Coefficient", "Note /20", "Mention"}) {
                table.addHeaderCell(headerCell(h, bold));
            }

            boolean alt = false;
            for (Note note : notes) {
                String matiere = note.getEvaluation() != null
                        ? note.getEvaluation().getType().name().replace("_", " ") : "N/A";
                String coeff   = note.getEvaluation() != null && note.getEvaluation().getCoefficient() != null
                        ? String.valueOf(note.getEvaluation().getCoefficient()) : "1.0";
                String valeur  = note.getValeur()  != null ? String.format("%.2f", note.getValeur())  : "—";
                String mention = note.getMention() != null ? note.getMention() : "—";
                addRow(table, regular, alt ? ROW_ALT : null, matiere, coeff, valeur, mention);
                alt = !alt;
            }
            document.add(table);
            document.add(new Paragraph(" "));

            // Moyenne générale
            document.add(new Paragraph("Moyenne générale : " +
                    (moyenne != null ? String.format("%.2f / 20", moyenne) : "N/A"))
                    .setFont(bold).setFontSize(11)
                    .setTextAlignment(TextAlignment.RIGHT));

            document.close();
            return baos.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException("Erreur génération relevé de notes PDF", e);
        }
    }

    // ── PDF 2 : Liste des étudiants ───────────────────────────────────────────

    @Transactional(readOnly = true)
    public byte[] exportListeEtudiants(Long formationId) {
        Formation     formation = formationRepository.findById(formationId)
                .orElseThrow(() -> new RuntimeException("Formation introuvable : " + formationId));
        List<Etudiant> etudiants = etudiantRepository.findByFormationId(formationId);

        try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
            PdfWriter   writer   = new PdfWriter(baos);
            PdfDocument pdf      = new PdfDocument(writer);
            pdf.addEventHandler(PdfDocumentEvent.END_PAGE, new FooterHandler());

            Document document = new Document(pdf, PageSize.A4.rotate());
            document.setMargins(40, 36, 60, 36);

            PdfFont bold    = PdfFontFactory.createFont(StandardFonts.HELVETICA_BOLD);
            PdfFont regular = PdfFontFactory.createFont(StandardFonts.HELVETICA);

            document.add(new Paragraph("UNIVERSITÉ CHEIKH HAMIDOU KANE")
                    .setFont(bold).setFontSize(14)
                    .setFontColor(UCHK_BLUE)
                    .setTextAlignment(TextAlignment.CENTER));
            document.add(new Paragraph(" "));

            document.add(new Paragraph("LISTE DES ÉTUDIANTS — " +
                    (formation.getIntitule() != null ? formation.getIntitule().toUpperCase() : ""))
                    .setFont(bold).setFontSize(12)
                    .setTextAlignment(TextAlignment.CENTER));
            document.add(new Paragraph("Niveau : " + orDash(formation.getNiveau()) +
                    "   |   Total inscrits : " + etudiants.size())
                    .setFont(regular).setFontSize(9)
                    .setTextAlignment(TextAlignment.CENTER));
            document.add(new Paragraph(" "));

            Table table = new Table(UnitValue.createPercentArray(new float[]{5, 15, 18, 18, 12, 12}))
                    .useAllAvailableWidth();

            for (String h : new String[]{"N°", "INE", "Nom", "Prénom", "Promo", "Année début"}) {
                table.addHeaderCell(headerCell(h, bold));
            }

            int n = 1;
            boolean alt = false;
            for (Etudiant e : etudiants) {
                addRow(table, regular, alt ? ROW_ALT : null,
                        String.valueOf(n++),
                        orDash(e.getIne()),
                        e.getNom() != null ? e.getNom().toUpperCase() : "—",
                        orDash(e.getPrenom()),
                        orDash(e.getPromo()),
                        orDash(e.getAnneeDebut()));
                alt = !alt;
            }
            document.add(table);
            document.close();
            return baos.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException("Erreur génération liste étudiants PDF", e);
        }
    }

    // ── Excel 1 : Stats formations ────────────────────────────────────────────

    @Transactional(readOnly = true)
    public byte[] exportStatsFormationsExcel() {
        List<Formation> formations = formationRepository.findAll();

        try (XSSFWorkbook workbook = new XSSFWorkbook();
             ByteArrayOutputStream baos = new ByteArrayOutputStream()) {

            CellStyle hStyle  = headerStyle(workbook);
            CellStyle altStyle = altRowStyle(workbook);

            // Onglet 1 : Par formation
            Sheet s1 = workbook.createSheet("Par formation");
            createHeader(s1, hStyle, "Intitulé", "Niveau", "Nb Hommes", "Nb Femmes", "Total");
            int r = 1;
            for (Formation f : formations) {
                int h  = f.getNbFormesH() != null ? f.getNbFormesH() : 0;
                int fe = f.getNbFormesF() != null ? f.getNbFormesF() : 0;
                Row row = s1.createRow(r);
                CellStyle style = r % 2 == 0 ? altStyle : null;
                setCell(row, 0, orEmpty(f.getIntitule()),      style);
                setCell(row, 1, orEmpty(f.getNiveau()),        style);
                setCell(row, 2, String.valueOf(h),             style);
                setCell(row, 3, String.valueOf(fe),            style);
                setCell(row, 4, String.valueOf(h + fe),        style);
                r++;
            }
            autoSize(s1, 5);

            // Onglet 2 : Par financement
            Sheet s2 = workbook.createSheet("Par financement");
            createHeader(s2, hStyle, "Type de financement", "Montant total");
            Map<String, Double> parFinancement = formations.stream()
                    .filter(f -> f.getTypeFinancement() != null)
                    .collect(Collectors.groupingBy(
                            Formation::getTypeFinancement,
                            Collectors.summingDouble(f ->
                                    f.getMontantFinancement() != null ? f.getMontantFinancement() : 0.0)));

            int r2 = 1;
            for (Map.Entry<String, Double> entry : parFinancement.entrySet()) {
                Row row = s2.createRow(r2);
                CellStyle style = r2 % 2 == 0 ? altStyle : null;
                setCell(row, 0, entry.getKey(),                           style);
                setCell(row, 1, String.format("%.2f", entry.getValue()),  style);
                r2++;
            }
            autoSize(s2, 2);

            workbook.write(baos);
            return baos.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException("Erreur génération Excel stats formations", e);
        }
    }

    // ── Excel 2 : Registre courrier ───────────────────────────────────────────

    @Transactional(readOnly = true)
    public byte[] exportRegistreCourrier(Integer annee) {
        List<Courrier> courriers = courrierRepository.findByDateCourrierBetween(
                LocalDate.of(annee, 1, 1),
                LocalDate.of(annee, 12, 31));

        try (XSSFWorkbook workbook = new XSSFWorkbook();
             ByteArrayOutputStream baos = new ByteArrayOutputStream()) {

            CellStyle hStyle   = headerStyle(workbook);
            CellStyle altStyle = altRowStyle(workbook);

            Sheet sheet = workbook.createSheet("Registre " + annee);
            createHeader(sheet, hStyle, "N°", "Sens", "Date", "Objet", "Expéditeur", "Destinataire", "Statut");

            int r = 1;
            for (Courrier c : courriers) {
                Row row = sheet.createRow(r);
                CellStyle style = r % 2 == 0 ? altStyle : null;
                setCell(row, 0, String.valueOf(r),                                                    style);
                setCell(row, 1, c.getSens()           != null ? c.getSens().name()                 : "—", style);
                setCell(row, 2, c.getDateCourrier()   != null ? c.getDateCourrier().format(DFMT)   : "—", style);
                setCell(row, 3, orEmpty(c.getObjet()),                                                style);
                setCell(row, 4, orEmpty(c.getExpediteur()),                                           style);
                setCell(row, 5, orEmpty(c.getDestinataire()),                                         style);
                setCell(row, 6, orEmpty(c.getStatut()),                                               style);
                r++;
            }
            autoSize(sheet, 7);

            workbook.write(baos);
            return baos.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException("Erreur génération registre courrier Excel", e);
        }
    }

    // ── Helpers PDF ───────────────────────────────────────────────────────────

    private Cell headerCell(String text, PdfFont bold) {
        return new Cell()
                .add(new Paragraph(text).setFont(bold).setFontSize(10).setFontColor(ColorConstants.WHITE))
                .setBackgroundColor(UCHK_BLUE)
                .setTextAlignment(TextAlignment.CENTER);
    }

    private void addRow(Table table, PdfFont font, DeviceRgb bg, String... values) {
        for (String v : values) {
            Cell cell = new Cell()
                    .add(new Paragraph(v != null ? v : "—").setFont(font).setFontSize(9));
            if (bg != null) cell.setBackgroundColor(bg);
            table.addCell(cell);
        }
    }

    private String orDash(String s)  { return s != null && !s.isBlank() ? s : "—"; }
    private String orEmpty(String s) { return s != null ? s : ""; }

    // ── Helpers Excel ─────────────────────────────────────────────────────────

    private CellStyle headerStyle(Workbook wb) {
        CellStyle style = wb.createCellStyle();
        Font font = wb.createFont();
        font.setBold(true);
        font.setColor(IndexedColors.WHITE.getIndex());
        style.setFont(font);
        style.setFillForegroundColor(IndexedColors.INDIGO.getIndex());
        style.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        style.setAlignment(HorizontalAlignment.CENTER);
        style.setBorderBottom(BorderStyle.THIN);
        return style;
    }

    private CellStyle altRowStyle(Workbook wb) {
        CellStyle style = wb.createCellStyle();
        style.setFillForegroundColor(IndexedColors.PALE_BLUE.getIndex());
        style.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        return style;
    }

    private void createHeader(Sheet sheet, CellStyle style, String... headers) {
        Row row = sheet.createRow(0);
        for (int i = 0; i < headers.length; i++) {
            org.apache.poi.ss.usermodel.Cell cell = row.createCell(i);
            cell.setCellValue(headers[i]);
            cell.setCellStyle(style);
        }
    }

    private void setCell(Row row, int col, String value, CellStyle style) {
        org.apache.poi.ss.usermodel.Cell cell = row.createCell(col);
        cell.setCellValue(value != null ? value : "");
        if (style != null) cell.setCellStyle(style);
    }

    private void autoSize(Sheet sheet, int cols) {
        for (int i = 0; i < cols; i++) sheet.autoSizeColumn(i);
    }

    // ── Footer handler (pied de page PDF) ────────────────────────────────────

    private static class FooterHandler implements IEventHandler {
        @Override
        public void handleEvent(Event event) {
            PdfDocumentEvent docEvent = (PdfDocumentEvent) event;
            PdfDocument pdfDoc = docEvent.getDocument();
            PdfPage page = docEvent.getPage();
            Rectangle pageSize = page.getPageSize();
            try {
                PdfFont font = PdfFontFactory.createFont(StandardFonts.HELVETICA_OBLIQUE);
                PdfCanvas canvas = new PdfCanvas(
                        page.newContentStreamBefore(), page.getResources(), pdfDoc);
                String dateEdition = "Édité le : " +
                        LocalDate.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy"));
                canvas.beginText()
                        .setFontAndSize(font, 8)
                        .moveText(pageSize.getLeft() + 36, pageSize.getBottom() + 18)
                        .showText(dateEdition)
                        .endText()
                        .beginText()
                        .setFontAndSize(font, 8)
                        .moveText(pageSize.getRight() - 130, pageSize.getBottom() + 18)
                        .showText("Université Cheikh Hamidou Kane — UCHK")
                        .endText();
                canvas.release();
            } catch (Exception ignored) {
                // ne pas bloquer le rendu si le footer échoue
            }
        }
    }
}
