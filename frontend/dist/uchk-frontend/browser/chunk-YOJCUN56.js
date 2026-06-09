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
  MatDialogRef,
  MatDialogTitle
} from "./chunk-4BRNKFWS.js";
import "./chunk-KX5IWUWH.js";
import "./chunk-5SNDU27T.js";
import "./chunk-CCLWIYAC.js";
import "./chunk-H42V6ZMZ.js";
import "./chunk-UZPQATBO.js";
import {
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-J75XK7A3.js";
import {
  EtudiantService
} from "./chunk-3ZKG7U6J.js";
import {
  HeaderComponent,
  MatIcon,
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
  DatePipe,
  MatButton,
  MatButtonModule
} from "./chunk-ZWWRNPE3.js";
import {
  Component,
  Inject,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-ROAZGC2F.js";
import "./chunk-WDMUDEB6.js";

// src/app/features/etudiant/stages/etudiant-stages.component.ts
function StageDetailDialogComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "span", 4);
    \u0275\u0275text(2, "Type d'insertion");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 5);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.typeLabel);
  }
}
function StageDetailDialogComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "span", 4);
    \u0275\u0275text(2, "Partenaire");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 5);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.data.partenaire.raisonSociale);
  }
}
function StageDetailDialogComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "span", 4);
    \u0275\u0275text(2, "Contact");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 5);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.data.registreContact);
  }
}
function StageDetailDialogComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "span", 4);
    \u0275\u0275text(2, "Bilan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 5);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.data.bilan);
  }
}
function EtudiantStagesComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "mat-icon");
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.erreur());
  }
}
var STATUT_LABELS = {
  EN_ATTENTE: "En attente",
  EN_COURS: "En cours",
  TERMINE: "Termin\xE9",
  VALIDE: "Valid\xE9"
};
var STATUT_COLORS = {
  EN_ATTENTE: "#ff9800",
  EN_COURS: "#2196f3",
  TERMINE: "#9c27b0",
  VALIDE: "#4caf50"
};
var TYPE_LABELS = {
  AUTO_EMPLOI: "Auto-emploi",
  EMPLOI_SALARIE: "Emploi salari\xE9",
  POURSUITE_ETUDES: "Poursuite d'\xE9tudes",
  NON_RENSEIGNE: "Non renseign\xE9"
};
var StageDetailDialogComponent = class _StageDetailDialogComponent {
  dialogRef;
  data;
  constructor(dialogRef, data) {
    this.dialogRef = dialogRef;
    this.data = data;
  }
  get statutLabel() {
    return STATUT_LABELS[this.data.statut] ?? this.data.statut ?? "\u2014";
  }
  get statutColor() {
    return STATUT_COLORS[this.data.statut] ?? "#888";
  }
  get typeLabel() {
    return TYPE_LABELS[this.data.typeInsertion] ?? this.data.typeInsertion ?? "\u2014";
  }
  static \u0275fac = function StageDetailDialogComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StageDetailDialogComponent)(\u0275\u0275directiveInject(MatDialogRef), \u0275\u0275directiveInject(MAT_DIALOG_DATA));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StageDetailDialogComponent, selectors: [["app-stage-detail-dialog"]], decls: 41, vars: 17, consts: [["mat-dialog-title", "", 2, "display", "flex", "align-items", "center", "gap", "8px"], [2, "min-width", "380px", "padding-top", "8px"], [1, "detail-grid"], [1, "detail-item"], [1, "label"], [1, "value"], [2, "color", "#fff", "padding", "2px 10px", "border-radius", "12px", "font-size", "13px"], [1, "detail-item", "full"], ["align", "end"], ["mat-button", "", "mat-dialog-close", ""]], template: function StageDetailDialogComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h2", 0)(1, "mat-icon");
      \u0275\u0275text(2, "work");
      \u0275\u0275elementEnd();
      \u0275\u0275text(3, " D\xE9tail du stage ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "mat-dialog-content", 1)(5, "div", 2)(6, "div", 3)(7, "span", 4);
      \u0275\u0275text(8, "Entreprise");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "span", 5);
      \u0275\u0275text(10);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "div", 3)(12, "span", 4);
      \u0275\u0275text(13, "Sujet");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "span", 5);
      \u0275\u0275text(15);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "div", 3)(17, "span", 4);
      \u0275\u0275text(18, "D\xE9but");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "span", 5);
      \u0275\u0275text(20);
      \u0275\u0275pipe(21, "date");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "div", 3)(23, "span", 4);
      \u0275\u0275text(24, "Fin");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "span", 5);
      \u0275\u0275text(26);
      \u0275\u0275pipe(27, "date");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "div", 3)(29, "span", 4);
      \u0275\u0275text(30, "Statut");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "span", 5)(32, "span", 6);
      \u0275\u0275text(33);
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(34, StageDetailDialogComponent_Conditional_34_Template, 5, 1, "div", 3);
      \u0275\u0275conditionalCreate(35, StageDetailDialogComponent_Conditional_35_Template, 5, 1, "div", 3);
      \u0275\u0275conditionalCreate(36, StageDetailDialogComponent_Conditional_36_Template, 5, 1, "div", 3);
      \u0275\u0275conditionalCreate(37, StageDetailDialogComponent_Conditional_37_Template, 5, 1, "div", 7);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(38, "mat-dialog-actions", 8)(39, "button", 9);
      \u0275\u0275text(40, "Fermer");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.data.entreprise || "\u2014");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.data.sujet || "\u2014");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(21, 11, ctx.data.dateDebut, "dd/MM/yyyy"));
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(27, 14, ctx.data.dateFin, "dd/MM/yyyy"));
      \u0275\u0275advance(6);
      \u0275\u0275styleProp("background", ctx.statutColor);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.statutLabel, " ");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.data.typeInsertion ? 34 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((ctx.data.partenaire == null ? null : ctx.data.partenaire.raisonSociale) ? 35 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.data.registreContact ? 36 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.data.bilan ? 37 : -1);
    }
  }, dependencies: [CommonModule, MatDialogModule, MatDialogClose, MatDialogTitle, MatDialogActions, MatDialogContent, MatButtonModule, MatButton, MatIconModule, MatIcon, DatePipe], styles: ["\n\n.detail-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px 28px;\n}\n.detail-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.detail-item.full[_ngcontent-%COMP%] {\n  grid-column: 1 / -1;\n}\n.label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #888;\n  text-transform: uppercase;\n  letter-spacing: .5px;\n}\n.value[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #222;\n}\n/*# sourceMappingURL=etudiant-stages.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StageDetailDialogComponent, [{
    type: Component,
    args: [{
      selector: "app-stage-detail-dialog",
      standalone: true,
      imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
      template: `
    <h2 mat-dialog-title style="display:flex;align-items:center;gap:8px">
      <mat-icon>work</mat-icon> D\xE9tail du stage
    </h2>
    <mat-dialog-content style="min-width:380px;padding-top:8px">
      <div class="detail-grid">
        <div class="detail-item">
          <span class="label">Entreprise</span>
          <span class="value">{{ data.entreprise || '\u2014' }}</span>
        </div>
        <div class="detail-item">
          <span class="label">Sujet</span>
          <span class="value">{{ data.sujet || '\u2014' }}</span>
        </div>
        <div class="detail-item">
          <span class="label">D\xE9but</span>
          <span class="value">{{ data.dateDebut | date:'dd/MM/yyyy' }}</span>
        </div>
        <div class="detail-item">
          <span class="label">Fin</span>
          <span class="value">{{ data.dateFin | date:'dd/MM/yyyy' }}</span>
        </div>
        <div class="detail-item">
          <span class="label">Statut</span>
          <span class="value">
            <span [style.background]="statutColor"
                  style="color:#fff;padding:2px 10px;border-radius:12px;font-size:13px">
              {{ statutLabel }}
            </span>
          </span>
        </div>
        @if (data.typeInsertion) {
          <div class="detail-item">
            <span class="label">Type d'insertion</span>
            <span class="value">{{ typeLabel }}</span>
          </div>
        }
        @if (data.partenaire?.raisonSociale) {
          <div class="detail-item">
            <span class="label">Partenaire</span>
            <span class="value">{{ data.partenaire!.raisonSociale }}</span>
          </div>
        }
        @if (data.registreContact) {
          <div class="detail-item">
            <span class="label">Contact</span>
            <span class="value">{{ data.registreContact }}</span>
          </div>
        }
        @if (data.bilan) {
          <div class="detail-item full">
            <span class="label">Bilan</span>
            <span class="value">{{ data.bilan }}</span>
          </div>
        }
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Fermer</button>
    </mat-dialog-actions>
    <style>
      .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 28px; }
      .detail-item { display: flex; flex-direction: column; gap: 2px; }
      .detail-item.full { grid-column: 1 / -1; }
      .label { font-size: 11px; color: #888; text-transform: uppercase; letter-spacing: .5px; }
      .value { font-size: 15px; color: #222; }
    </style>
  `
    }]
  }], () => [{ type: MatDialogRef }, { type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StageDetailDialogComponent, { className: "StageDetailDialogComponent", filePath: "src/app/features/etudiant/stages/etudiant-stages.component.ts", lineNumber: 107 });
})();
var EtudiantStagesComponent = class _EtudiantStagesComponent {
  etudiantService = inject(EtudiantService);
  snackBar = inject(MatSnackBar);
  dialog = inject(MatDialog);
  stages = signal([], ...ngDevMode ? [{ debugName: "stages" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  erreur = signal(null, ...ngDevMode ? [{ debugName: "erreur" }] : []);
  readonlyActions = ["view"];
  columns = [
    { key: "entreprise", label: "Entreprise" },
    { key: "sujet", label: "Sujet" },
    { key: "dateDebut", label: "D\xE9but", format: (v) => v ?? "\u2014" },
    { key: "dateFin", label: "Fin", format: (v) => v ?? "En cours" },
    { key: "statut", label: "Statut", format: (v) => STATUT_LABELS[v] ?? v }
  ];
  ngOnInit() {
    const raw = localStorage.getItem("uchk_user");
    if (!raw) {
      this.erreur.set("Session introuvable \u2014 veuillez vous reconnecter.");
      this.loading.set(false);
      return;
    }
    const user = JSON.parse(raw);
    if (!user.id) {
      this.erreur.set("Identifiant utilisateur manquant \u2014 veuillez vous reconnecter.");
      this.loading.set(false);
      return;
    }
    this.etudiantService.getStages(user.id).subscribe({
      next: (data) => {
        this.stages.set(Array.isArray(data) ? data : []);
        this.loading.set(false);
      },
      error: (err) => {
        const msg = err.status === 0 ? "Impossible de joindre le serveur (backend arr\xEAt\xE9 ?)" : `Erreur ${err.status} lors du chargement des stages`;
        this.erreur.set(msg);
        this.snackBar.open(msg, "Fermer", { duration: 6e3 });
        this.loading.set(false);
      }
    });
  }
  onViewStage(stage) {
    this.dialog.open(StageDetailDialogComponent, {
      data: stage,
      width: "520px"
    });
  }
  static \u0275fac = function EtudiantStagesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EtudiantStagesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EtudiantStagesComponent, selectors: [["app-etudiant-stages"]], decls: 11, vars: 5, consts: [[1, "page-container"], [1, "main-layout"], [1, "content-area"], [2, "background", "#fdecea", "border", "1px solid #f5c6cb", "border-radius", "8px", "padding", "16px", "margin-bottom", "16px", "display", "flex", "align-items", "center", "gap", "12px", "color", "#721c24"], [3, "viewRow", "columns", "data", "loading", "actions"]], template: function EtudiantStagesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-header");
      \u0275\u0275elementStart(2, "div", 1);
      \u0275\u0275element(3, "app-sidebar");
      \u0275\u0275elementStart(4, "div", 2)(5, "h2");
      \u0275\u0275text(6, "Mes stages");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(7, EtudiantStagesComponent_Conditional_7_Template, 5, 1, "div", 3);
      \u0275\u0275elementStart(8, "mat-card")(9, "mat-card-content")(10, "app-data-table", 4);
      \u0275\u0275listener("viewRow", function EtudiantStagesComponent_Template_app_data_table_viewRow_10_listener($event) {
        return ctx.onViewStage($event);
      });
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.erreur() ? 7 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275property("columns", ctx.columns)("data", ctx.stages())("loading", ctx.loading())("actions", ctx.readonlyActions);
    }
  }, dependencies: [
    CommonModule,
    MatCardModule,
    MatCard,
    MatCardContent,
    MatIconModule,
    MatIcon,
    MatSnackBarModule,
    HeaderComponent,
    SidebarComponent,
    DataTableComponent
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EtudiantStagesComponent, [{
    type: Component,
    args: [{ selector: "app-etudiant-stages", standalone: true, imports: [
      CommonModule,
      MatCardModule,
      MatIconModule,
      MatSnackBarModule,
      HeaderComponent,
      SidebarComponent,
      DataTableComponent
    ], template: '<div class="page-container">\n  <app-header></app-header>\n  <div class="main-layout">\n    <app-sidebar></app-sidebar>\n    <div class="content-area">\n      <h2>Mes stages</h2>\n\n      @if (erreur()) {\n        <div style="\n          background: #fdecea; border: 1px solid #f5c6cb;\n          border-radius: 8px; padding: 16px; margin-bottom: 16px;\n          display: flex; align-items: center; gap: 12px; color: #721c24;">\n          <mat-icon>error_outline</mat-icon>\n          <span>{{ erreur() }}</span>\n        </div>\n      }\n\n      <mat-card>\n        <mat-card-content>\n          <app-data-table\n            [columns]="columns"\n            [data]="$any(stages())"\n            [loading]="loading()"\n            [actions]="readonlyActions"\n            (viewRow)="onViewStage($event)">\n          </app-data-table>\n        </mat-card-content>\n      </mat-card>\n    </div>\n  </div>\n</div>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EtudiantStagesComponent, { className: "EtudiantStagesComponent", filePath: "src/app/features/etudiant/stages/etudiant-stages.component.ts", lineNumber: 127 });
})();
export {
  EtudiantStagesComponent,
  StageDetailDialogComponent
};
//# sourceMappingURL=chunk-YOJCUN56.js.map
