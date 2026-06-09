import {
  DataTableComponent
} from "./chunk-PONFKRPM.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogModule,
  MatDialogTitle
} from "./chunk-4BRNKFWS.js";
import "./chunk-KX5IWUWH.js";
import "./chunk-5SNDU27T.js";
import "./chunk-CCLWIYAC.js";
import "./chunk-H42V6ZMZ.js";
import "./chunk-UZPQATBO.js";
import {
  EtudiantService
} from "./chunk-3ZKG7U6J.js";
import {
  HeaderComponent,
  MatIconModule,
  SidebarComponent
} from "./chunk-YHFENR5F.js";
import "./chunk-KB2W7WHS.js";
import {
  MatCard,
  MatCardContent,
  MatCardModule
} from "./chunk-Y4E7QZQL.js";
import {
  CommonModule,
  MatButton,
  MatButtonModule
} from "./chunk-ZWWRNPE3.js";
import {
  Component,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-ROAZGC2F.js";
import "./chunk-WDMUDEB6.js";

// src/app/features/etudiant/notes/etudiant-notes.component.ts
var EVAL_LABELS = {
  DEVOIR: "Devoir",
  EXAMEN_FINAL: "Examen final",
  EXAMEN_BLANC: "Examen blanc",
  RATTRAPAGE: "Rattrapage",
  TP: "Travaux pratiques",
  PROJET: "Projet"
};
var NoteDetailDialogComponent = class _NoteDetailDialogComponent {
  note = inject(MAT_DIALOG_DATA);
  label(type) {
    return type ? EVAL_LABELS[type] ?? type : "\u2014";
  }
  static \u0275fac = function NoteDetailDialogComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NoteDetailDialogComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NoteDetailDialogComponent, selectors: [["app-note-detail-dialog"]], decls: 42, vars: 7, consts: [["mat-dialog-title", ""], [2, "width", "100%", "border-collapse", "collapse", "font-size", "14px"], [2, "border-bottom", "1px solid #eee", "padding", "8px 0"], [2, "padding", "10px 0", "color", "#666", "width", "45%"], [2, "padding", "10px 0", "font-weight", "500"], [2, "border-bottom", "1px solid #eee"], [2, "padding", "10px 0", "color", "#666"], [2, "padding", "10px 0", "font-weight", "500", "font-size", "18px"], ["align", "end"], ["mat-button", "", "mat-dialog-close", ""]], template: function NoteDetailDialogComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h2", 0);
      \u0275\u0275text(1, "D\xE9tail de la note");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "mat-dialog-content")(3, "table", 1)(4, "tr", 2)(5, "td", 3);
      \u0275\u0275text(6, "Formation");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "td", 4);
      \u0275\u0275text(8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "tr", 5)(10, "td", 6);
      \u0275\u0275text(11, "Type d'\xE9valuation");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "td", 4);
      \u0275\u0275text(13);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "tr", 5)(15, "td", 6);
      \u0275\u0275text(16, "Note obtenue");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "td", 7);
      \u0275\u0275text(18);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "tr", 5)(20, "td", 6);
      \u0275\u0275text(21, "Mention");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "td", 4);
      \u0275\u0275text(23);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "tr", 5)(25, "td", 6);
      \u0275\u0275text(26, "Coefficient");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "td", 4);
      \u0275\u0275text(28);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "tr", 5)(30, "td", 6);
      \u0275\u0275text(31, "Salle");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "td", 4);
      \u0275\u0275text(33);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "tr")(35, "td", 6);
      \u0275\u0275text(36, "Date de saisie");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "td", 4);
      \u0275\u0275text(38);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(39, "mat-dialog-actions", 8)(40, "button", 9);
      \u0275\u0275text(41, "Fermer");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate((ctx.note.evaluation == null ? null : ctx.note.evaluation.formation == null ? null : ctx.note.evaluation.formation.intitule) ?? "\u2014");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.label(ctx.note.evaluation == null ? null : ctx.note.evaluation.type));
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("", ctx.note.valeur ?? "\u2014", " / 20");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.note.mention ?? "\u2014");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate((ctx.note.evaluation == null ? null : ctx.note.evaluation.coefficient) ?? "\u2014");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate((ctx.note.evaluation == null ? null : ctx.note.evaluation.salle) ?? "\u2014");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.note.dateSaisie ?? "\u2014");
    }
  }, dependencies: [CommonModule, MatButtonModule, MatButton, MatDialogModule, MatDialogClose, MatDialogTitle, MatDialogActions, MatDialogContent, MatIconModule], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NoteDetailDialogComponent, [{
    type: Component,
    args: [{
      selector: "app-note-detail-dialog",
      standalone: true,
      imports: [CommonModule, MatButtonModule, MatDialogModule, MatIconModule],
      template: `
    <h2 mat-dialog-title>D\xE9tail de la note</h2>
    <mat-dialog-content>
      <table style="width:100%; border-collapse: collapse; font-size: 14px;">
        <tr style="border-bottom: 1px solid #eee; padding: 8px 0;">
          <td style="padding: 10px 0; color: #666; width: 45%">Formation</td>
          <td style="padding: 10px 0; font-weight: 500">{{ note.evaluation?.formation?.intitule ?? '\u2014' }}</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px 0; color: #666">Type d'\xE9valuation</td>
          <td style="padding: 10px 0; font-weight: 500">{{ label(note.evaluation?.type) }}</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px 0; color: #666">Note obtenue</td>
          <td style="padding: 10px 0; font-weight: 500; font-size: 18px;">{{ note.valeur ?? '\u2014' }} / 20</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px 0; color: #666">Mention</td>
          <td style="padding: 10px 0; font-weight: 500">{{ note.mention ?? '\u2014' }}</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px 0; color: #666">Coefficient</td>
          <td style="padding: 10px 0; font-weight: 500">{{ note.evaluation?.coefficient ?? '\u2014' }}</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px 0; color: #666">Salle</td>
          <td style="padding: 10px 0; font-weight: 500">{{ note.evaluation?.salle ?? '\u2014' }}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #666">Date de saisie</td>
          <td style="padding: 10px 0; font-weight: 500">{{ note.dateSaisie ?? '\u2014' }}</td>
        </tr>
      </table>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Fermer</button>
    </mat-dialog-actions>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NoteDetailDialogComponent, { className: "NoteDetailDialogComponent", filePath: "src/app/features/etudiant/notes/etudiant-notes.component.ts", lineNumber: 65 });
})();
var EtudiantNotesComponent = class _EtudiantNotesComponent {
  etudiantService = inject(EtudiantService);
  dialog = inject(MatDialog);
  notes = signal([], ...ngDevMode ? [{ debugName: "notes" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  readonlyActions = ["view"];
  columns = [
    { key: "evaluation.formation.intitule", label: "Formation" },
    {
      key: "evaluation.type",
      label: "\xC9valuation",
      format: (v) => EVAL_LABELS[v] ?? v
    },
    { key: "valeur", label: "Note /20" },
    { key: "mention", label: "Mention" },
    { key: "dateSaisie", label: "Date" }
  ];
  ngOnInit() {
    const raw = localStorage.getItem("uchk_user");
    if (!raw)
      return;
    const user = JSON.parse(raw);
    if (!user.id) {
      this.loading.set(false);
      return;
    }
    this.etudiantService.getNotes(user.id).subscribe({
      next: (data) => {
        this.notes.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
  onView(note) {
    this.dialog.open(NoteDetailDialogComponent, { data: note, width: "420px" });
  }
  static \u0275fac = function EtudiantNotesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EtudiantNotesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EtudiantNotesComponent, selectors: [["app-etudiant-notes"]], decls: 10, vars: 4, consts: [[1, "page-container"], [1, "main-layout"], [1, "content-area"], [3, "viewRow", "columns", "data", "loading", "actions"]], template: function EtudiantNotesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-header");
      \u0275\u0275elementStart(2, "div", 1);
      \u0275\u0275element(3, "app-sidebar");
      \u0275\u0275elementStart(4, "div", 2)(5, "h2");
      \u0275\u0275text(6, "Mes notes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "mat-card")(8, "mat-card-content")(9, "app-data-table", 3);
      \u0275\u0275listener("viewRow", function EtudiantNotesComponent_Template_app_data_table_viewRow_9_listener($event) {
        return ctx.onView($event);
      });
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275property("columns", ctx.columns)("data", ctx.notes())("loading", ctx.loading())("actions", ctx.readonlyActions);
    }
  }, dependencies: [CommonModule, MatCardModule, MatCard, MatCardContent, MatDialogModule, HeaderComponent, SidebarComponent, DataTableComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EtudiantNotesComponent, [{
    type: Component,
    args: [{ selector: "app-etudiant-notes", standalone: true, imports: [CommonModule, MatCardModule, MatDialogModule, HeaderComponent, SidebarComponent, DataTableComponent], template: '<div class="page-container">\n  <app-header></app-header>\n  <div class="main-layout">\n    <app-sidebar></app-sidebar>\n    <div class="content-area">\n      <h2>Mes notes</h2>\n      <mat-card>\n        <mat-card-content>\n          <app-data-table\n            [columns]="columns"\n            [data]="$any(notes())"\n            [loading]="loading()"\n            [actions]="readonlyActions"\n            (viewRow)="onView($event)">\n          </app-data-table>\n        </mat-card-content>\n      </mat-card>\n    </div>\n  </div>\n</div>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EtudiantNotesComponent, { className: "EtudiantNotesComponent", filePath: "src/app/features/etudiant/notes/etudiant-notes.component.ts", lineNumber: 79 });
})();
export {
  EtudiantNotesComponent,
  NoteDetailDialogComponent
};
//# sourceMappingURL=chunk-TULJ4EMN.js.map
