import {
  MatProgressBar,
  MatProgressBarModule
} from "./chunk-JPT476YV.js";
import {
  FormationService
} from "./chunk-63WA65SN.js";
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatNoDataRow,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableModule
} from "./chunk-UZPQATBO.js";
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
  AuthService,
  MatCard,
  MatCardAvatar,
  MatCardContent,
  MatCardHeader,
  MatCardModule,
  MatCardTitle,
  MatProgressSpinner,
  MatProgressSpinnerModule,
  environment
} from "./chunk-Y4E7QZQL.js";
import {
  CommonModule,
  DatePipe,
  DecimalPipe,
  HttpClient,
  MatButton,
  MatButtonModule
} from "./chunk-ZWWRNPE3.js";
import {
  Component,
  forkJoin,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-ROAZGC2F.js";
import "./chunk-WDMUDEB6.js";

// src/app/features/etudiant/dashboard/etudiant-dashboard.component.ts
function EtudiantDashboardComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "mat-spinner", 4);
    \u0275\u0275elementEnd();
  }
}
function EtudiantDashboardComponent_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-card", 6)(1, "mat-card-content", 26)(2, "mat-icon", 27);
    \u0275\u0275text(3, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Profil incomplet \u2014 le serveur ne fournit pas encore l'identifiant utilisateur.");
    \u0275\u0275elementEnd()()();
  }
}
function EtudiantDashboardComponent_Conditional_6_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p")(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "p")(4, "mat-icon", 28);
    \u0275\u0275text(5, "event");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p")(9, "mat-icon", 28);
    \u0275\u0275text(10, "room");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.prochainCours().matiere ?? ctx_r1.prochainCours().intitule);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(7, 3, ctx_r1.prochainCours().dateHeure, "dd/MM/yyyy HH:mm"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.prochainCours().salle ?? "Salle non pr\xE9cis\xE9e", " ");
  }
}
function EtudiantDashboardComponent_Conditional_6_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12);
    \u0275\u0275text(1, "Aucun cours \xE0 venir");
    \u0275\u0275elementEnd();
  }
}
function EtudiantDashboardComponent_Conditional_6_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p")(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "p")(4, "mat-icon", 28);
    \u0275\u0275text(5, "event");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p");
    \u0275\u0275text(9, "Coefficient : ");
    \u0275\u0275elementStart(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.prochaineEval().type);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(7, 3, ctx_r1.prochaineEval().date, "dd/MM/yyyy"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.prochaineEval().coefficient ?? "\u2014");
  }
}
function EtudiantDashboardComponent_Conditional_6_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12);
    \u0275\u0275text(1, "Aucune \xE9valuation \xE0 venir");
    \u0275\u0275elementEnd();
  }
}
function EtudiantDashboardComponent_Conditional_6_th_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 29);
    \u0275\u0275text(1, "Mati\xE8re / \xC9valuation");
    \u0275\u0275elementEnd();
  }
}
function EtudiantDashboardComponent_Conditional_6_td_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate((n_r3.evaluation == null ? null : n_r3.evaluation.type) ?? "\xC9val. N\xB0" + ((n_r3.evaluation == null ? null : n_r3.evaluation.id) ?? n_r3.evaluationId));
  }
}
function EtudiantDashboardComponent_Conditional_6_th_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 29);
    \u0275\u0275text(1, "Note");
    \u0275\u0275elementEnd();
  }
}
function EtudiantDashboardComponent_Conditional_6_td_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 30)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const n_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", n_r4.valeur ?? "\u2014", " / 20");
  }
}
function EtudiantDashboardComponent_Conditional_6_th_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 29);
    \u0275\u0275text(1, "Mention");
    \u0275\u0275elementEnd();
  }
}
function EtudiantDashboardComponent_Conditional_6_td_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getMention(n_r5));
  }
}
function EtudiantDashboardComponent_Conditional_6_tr_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 31);
  }
}
function EtudiantDashboardComponent_Conditional_6_tr_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 32);
  }
}
function EtudiantDashboardComponent_Conditional_6_tr_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 33)(1, "td", 34);
    \u0275\u0275text(2, " Aucune note disponible ");
    \u0275\u0275elementEnd()();
  }
}
function EtudiantDashboardComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h2", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, EtudiantDashboardComponent_Conditional_6_Conditional_2_Template, 6, 0, "mat-card", 6);
    \u0275\u0275elementStart(3, "div", 7)(4, "mat-card")(5, "mat-card-header")(6, "mat-icon", 8);
    \u0275\u0275text(7, "grade");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "mat-card-title");
    \u0275\u0275text(9, "Moyenne g\xE9n\xE9rale");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "mat-card-content", 9)(11, "div", 10);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "mat-progress-bar", 11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "mat-card")(16, "mat-card-header")(17, "mat-icon", 8);
    \u0275\u0275text(18, "calendar_month");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-card-title");
    \u0275\u0275text(20, "Prochain cours");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "mat-card-content", 9);
    \u0275\u0275conditionalCreate(22, EtudiantDashboardComponent_Conditional_6_Conditional_22_Template, 12, 6)(23, EtudiantDashboardComponent_Conditional_6_Conditional_23_Template, 2, 0, "p", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "mat-card")(25, "mat-card-header")(26, "mat-icon", 13);
    \u0275\u0275text(27, "assignment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "mat-card-title");
    \u0275\u0275text(29, "Prochaine \xE9valuation");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "mat-card-content", 9);
    \u0275\u0275conditionalCreate(31, EtudiantDashboardComponent_Conditional_6_Conditional_31_Template, 12, 6)(32, EtudiantDashboardComponent_Conditional_6_Conditional_32_Template, 2, 0, "p", 12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "mat-card", 14)(34, "mat-card-header")(35, "mat-card-title");
    \u0275\u0275text(36, "5 derni\xE8res notes");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "mat-card-content")(38, "table", 15);
    \u0275\u0275elementContainerStart(39, 16);
    \u0275\u0275template(40, EtudiantDashboardComponent_Conditional_6_th_40_Template, 2, 0, "th", 17)(41, EtudiantDashboardComponent_Conditional_6_td_41_Template, 2, 1, "td", 18);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(42, 19);
    \u0275\u0275template(43, EtudiantDashboardComponent_Conditional_6_th_43_Template, 2, 0, "th", 17)(44, EtudiantDashboardComponent_Conditional_6_td_44_Template, 3, 1, "td", 18);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(45, 20);
    \u0275\u0275template(46, EtudiantDashboardComponent_Conditional_6_th_46_Template, 2, 0, "th", 17)(47, EtudiantDashboardComponent_Conditional_6_td_47_Template, 2, 1, "td", 18);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(48, EtudiantDashboardComponent_Conditional_6_tr_48_Template, 1, 0, "tr", 21)(49, EtudiantDashboardComponent_Conditional_6_tr_49_Template, 1, 0, "tr", 22)(50, EtudiantDashboardComponent_Conditional_6_tr_50_Template, 3, 0, "tr", 23);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(51, "div", 24)(52, "button", 25);
    \u0275\u0275listener("click", function EtudiantDashboardComponent_Conditional_6_Template_button_click_52_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.telechargerReleve());
    });
    \u0275\u0275elementStart(53, "mat-icon");
    \u0275\u0275text(54, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275text(55, " T\xE9l\xE9charger relev\xE9 de notes ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("Bonjour, ", ctx_r1.user == null ? null : ctx_r1.user.prenom, " ", ctx_r1.user == null ? null : ctx_r1.user.nom);
    \u0275\u0275advance();
    \u0275\u0275conditional(!(ctx_r1.user == null ? null : ctx_r1.user.id) ? 2 : -1);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1(" ", ctx_r1.moyenne() !== null ? \u0275\u0275pipeBind2(13, 10, ctx_r1.moyenne(), "1.2-2") : "\u2014", " / 20 ");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.moyennePercent());
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r1.prochainCours() ? 22 : 23);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx_r1.prochaineEval() ? 31 : 32);
    \u0275\u0275advance(7);
    \u0275\u0275property("dataSource", ctx_r1.notes());
    \u0275\u0275advance(10);
    \u0275\u0275property("matHeaderRowDef", ctx_r1.notesCols);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r1.notesCols);
  }
}
var EtudiantDashboardComponent = class _EtudiantDashboardComponent {
  authService = inject(AuthService);
  etudiantSvc = inject(EtudiantService);
  formationSvc = inject(FormationService);
  snackBar = inject(MatSnackBar);
  http = inject(HttpClient);
  user = this.authService.getCurrentUser();
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  moyenne = signal(null, ...ngDevMode ? [{ debugName: "moyenne" }] : []);
  notes = signal([], ...ngDevMode ? [{ debugName: "notes" }] : []);
  prochainCours = signal(null, ...ngDevMode ? [{ debugName: "prochainCours" }] : []);
  prochaineEval = signal(null, ...ngDevMode ? [{ debugName: "prochaineEval" }] : []);
  notesCols = ["evaluation", "note", "mention"];
  ngOnInit() {
    const userId = this.user?.id;
    if (!userId) {
      this.loading.set(false);
      return;
    }
    forkJoin({
      moyenne: this.etudiantSvc.getMoyenne(userId),
      notes: this.etudiantSvc.getNotes(userId),
      etudiant: this.etudiantSvc.findById(userId)
    }).subscribe({
      next: ({ moyenne, notes, etudiant }) => {
        this.moyenne.set(moyenne);
        this.notes.set([...notes].sort((a, b) => (b.dateSaisie ?? "").localeCompare(a.dateSaisie ?? "")).slice(0, 5));
        const formationId = etudiant.formation?.id ?? etudiant.formationId;
        if (!formationId) {
          this.loading.set(false);
          return;
        }
        forkJoin({
          cours: this.formationSvc.getCours(formationId),
          evals: this.formationSvc.getEvaluations(formationId)
        }).subscribe({
          next: ({ cours, evals }) => {
            const now = /* @__PURE__ */ new Date();
            const prochainCours = cours.filter((c) => c.dateHeure && new Date(c.dateHeure) >= now).sort((a, b) => new Date(a.dateHeure).getTime() - new Date(b.dateHeure).getTime())[0] ?? null;
            const prochaineEval = evals.filter((e) => e.date && new Date(e.date) >= now).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0] ?? null;
            this.prochainCours.set(prochainCours);
            this.prochaineEval.set(prochaineEval);
            this.loading.set(false);
          },
          error: () => this.loading.set(false)
        });
      },
      error: () => {
        this.snackBar.open("Erreur lors du chargement des donn\xE9es", "Fermer", { duration: 4e3 });
        this.loading.set(false);
      }
    });
  }
  moyennePercent() {
    return (this.moyenne() ?? 0) / 20 * 100;
  }
  getMention(note) {
    if (note.mention)
      return note.mention;
    const v = note.valeur;
    if (v === void 0)
      return "\u2014";
    if (v >= 16)
      return "Tr\xE8s bien";
    if (v >= 14)
      return "Bien";
    if (v >= 12)
      return "Assez bien";
    if (v >= 10)
      return "Passable";
    return "Insuffisant";
  }
  telechargerReleve() {
    const userId = this.user?.id;
    if (!userId) {
      this.snackBar.open("Identifiant utilisateur introuvable", "Fermer", { duration: 3e3 });
      return;
    }
    this.http.get(`${environment.apiUrl}/export/releve-notes/${userId}`, { responseType: "blob" }).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `releve-notes-${userId}.pdf`;
        a.click();
        URL.revokeObjectURL(url);
      },
      error: () => this.snackBar.open("Erreur lors du t\xE9l\xE9chargement", "Fermer", { duration: 4e3 })
    });
  }
  static \u0275fac = function EtudiantDashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EtudiantDashboardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EtudiantDashboardComponent, selectors: [["app-etudiant-dashboard"]], decls: 7, vars: 1, consts: [[2, "display", "flex", "flex-direction", "column", "height", "100vh"], [2, "display", "flex", "flex", "1", "overflow", "hidden"], [2, "flex", "1", "padding", "24px", "overflow-y", "auto"], [2, "display", "flex", "justify-content", "center", "padding", "64px"], ["diameter", "48"], [2, "margin", "0 0 24px"], [2, "margin-bottom", "24px", "background", "#fff3e0"], [2, "display", "grid", "grid-template-columns", "repeat(3, 1fr)", "gap", "16px", "margin-bottom", "24px"], ["mat-card-avatar", "", "color", "primary"], [2, "padding-top", "16px"], [2, "font-size", "2.2rem", "font-weight", "700", "text-align", "center", "margin-bottom", "12px"], ["mode", "determinate", 3, "value"], [2, "color", "#888", "margin-top", "8px"], ["mat-card-avatar", "", "color", "accent"], [2, "margin-bottom", "24px"], ["mat-table", "", 2, "width", "100%", 3, "dataSource"], ["matColumnDef", "evaluation"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "note"], ["matColumnDef", "mention"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["class", "mat-row", 4, "matNoDataRow"], [2, "display", "flex", "justify-content", "flex-end"], ["mat-raised-button", "", "color", "primary", 3, "click"], [2, "padding", "16px", "display", "flex", "align-items", "center", "gap", "8px"], ["color", "warn"], [2, "font-size", "16px", "vertical-align", "middle", "margin-right", "4px"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-row", ""], ["mat-row", ""], [1, "mat-row"], ["colspan", "3", 1, "mat-cell", 2, "text-align", "center", "padding", "16px", "color", "#888"]], template: function EtudiantDashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-header");
      \u0275\u0275elementStart(2, "div", 1);
      \u0275\u0275element(3, "app-sidebar");
      \u0275\u0275elementStart(4, "div", 2);
      \u0275\u0275conditionalCreate(5, EtudiantDashboardComponent_Conditional_5_Template, 2, 0, "div", 3)(6, EtudiantDashboardComponent_Conditional_6_Template, 56, 13);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.loading() ? 5 : 6);
    }
  }, dependencies: [
    CommonModule,
    MatCardModule,
    MatCard,
    MatCardAvatar,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatIconModule,
    MatIcon,
    MatButtonModule,
    MatButton,
    MatProgressBarModule,
    MatProgressBar,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    MatSnackBarModule,
    MatTableModule,
    MatTable,
    MatHeaderCellDef,
    MatHeaderRowDef,
    MatColumnDef,
    MatCellDef,
    MatRowDef,
    MatHeaderCell,
    MatCell,
    MatHeaderRow,
    MatRow,
    MatNoDataRow,
    HeaderComponent,
    SidebarComponent,
    DecimalPipe,
    DatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EtudiantDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-etudiant-dashboard", standalone: true, imports: [
      CommonModule,
      MatCardModule,
      MatIconModule,
      MatButtonModule,
      MatProgressBarModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      MatTableModule,
      HeaderComponent,
      SidebarComponent
    ], template: `<div style="display: flex; flex-direction: column; height: 100vh">
  <app-header></app-header>
  <div style="display: flex; flex: 1; overflow: hidden">
    <app-sidebar></app-sidebar>
    <div style="flex: 1; padding: 24px; overflow-y: auto">

      @if (loading()) {
        <div style="display: flex; justify-content: center; padding: 64px">
          <mat-spinner diameter="48"></mat-spinner>
        </div>
      } @else {

        <h2 style="margin: 0 0 24px">Bonjour, {{ user?.prenom }} {{ user?.nom }}</h2>

        @if (!user?.id) {
          <mat-card style="margin-bottom: 24px; background: #fff3e0">
            <mat-card-content style="padding: 16px; display: flex; align-items: center; gap: 8px">
              <mat-icon color="warn">info</mat-icon>
              <span>Profil incomplet \u2014 le serveur ne fournit pas encore l'identifiant utilisateur.</span>
            </mat-card-content>
          </mat-card>
        }

        <!-- Ligne 1 : 3 KPI cards -->
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px">

          <mat-card>
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">grade</mat-icon>
              <mat-card-title>Moyenne g\xE9n\xE9rale</mat-card-title>
            </mat-card-header>
            <mat-card-content style="padding-top: 16px">
              <div style="font-size: 2.2rem; font-weight: 700; text-align: center; margin-bottom: 12px">
                {{ moyenne() !== null ? (moyenne()! | number:'1.2-2') : '\u2014' }} / 20
              </div>
              <mat-progress-bar mode="determinate" [value]="moyennePercent()"></mat-progress-bar>
            </mat-card-content>
          </mat-card>

          <mat-card>
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">calendar_month</mat-icon>
              <mat-card-title>Prochain cours</mat-card-title>
            </mat-card-header>
            <mat-card-content style="padding-top: 16px">
              @if (prochainCours()) {
                <p><strong>{{ prochainCours()!.matiere ?? prochainCours()!.intitule }}</strong></p>
                <p>
                  <mat-icon style="font-size: 16px; vertical-align: middle; margin-right: 4px">event</mat-icon>
                  {{ prochainCours()!.dateHeure | date:'dd/MM/yyyy HH:mm' }}
                </p>
                <p>
                  <mat-icon style="font-size: 16px; vertical-align: middle; margin-right: 4px">room</mat-icon>
                  {{ prochainCours()!.salle ?? 'Salle non pr\xE9cis\xE9e' }}
                </p>
              } @else {
                <p style="color: #888; margin-top: 8px">Aucun cours \xE0 venir</p>
              }
            </mat-card-content>
          </mat-card>

          <mat-card>
            <mat-card-header>
              <mat-icon mat-card-avatar color="accent">assignment</mat-icon>
              <mat-card-title>Prochaine \xE9valuation</mat-card-title>
            </mat-card-header>
            <mat-card-content style="padding-top: 16px">
              @if (prochaineEval()) {
                <p><strong>{{ prochaineEval()!.type }}</strong></p>
                <p>
                  <mat-icon style="font-size: 16px; vertical-align: middle; margin-right: 4px">event</mat-icon>
                  {{ prochaineEval()!.date | date:'dd/MM/yyyy' }}
                </p>
                <p>Coefficient : <strong>{{ prochaineEval()!.coefficient ?? '\u2014' }}</strong></p>
              } @else {
                <p style="color: #888; margin-top: 8px">Aucune \xE9valuation \xE0 venir</p>
              }
            </mat-card-content>
          </mat-card>
        </div>

        <!-- Ligne 2 : 5 derni\xE8res notes -->
        <mat-card style="margin-bottom: 24px">
          <mat-card-header>
            <mat-card-title>5 derni\xE8res notes</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <table mat-table [dataSource]="notes()" style="width: 100%">
              <ng-container matColumnDef="evaluation">
                <th mat-header-cell *matHeaderCellDef>Mati\xE8re / \xC9valuation</th>
                <td mat-cell *matCellDef="let n">{{ n.evaluation?.type ?? ('\xC9val. N\xB0' + (n.evaluation?.id ?? n.evaluationId)) }}</td>
              </ng-container>
              <ng-container matColumnDef="note">
                <th mat-header-cell *matHeaderCellDef>Note</th>
                <td mat-cell *matCellDef="let n"><strong>{{ n.valeur ?? '\u2014' }} / 20</strong></td>
              </ng-container>
              <ng-container matColumnDef="mention">
                <th mat-header-cell *matHeaderCellDef>Mention</th>
                <td mat-cell *matCellDef="let n">{{ getMention(n) }}</td>
              </ng-container>
              <tr mat-header-row *matHeaderRowDef="notesCols"></tr>
              <tr mat-row *matRowDef="let row; columns: notesCols"></tr>
              <tr class="mat-row" *matNoDataRow>
                <td class="mat-cell" colspan="3" style="text-align: center; padding: 16px; color: #888">
                  Aucune note disponible
                </td>
              </tr>
            </table>
          </mat-card-content>
        </mat-card>

        <!-- Bouton export -->
        <div style="display: flex; justify-content: flex-end">
          <button mat-raised-button color="primary" (click)="telechargerReleve()">
            <mat-icon>download</mat-icon>
            T\xE9l\xE9charger relev\xE9 de notes
          </button>
        </div>
      }
    </div>
  </div>
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EtudiantDashboardComponent, { className: "EtudiantDashboardComponent", filePath: "src/app/features/etudiant/dashboard/etudiant-dashboard.component.ts", lineNumber: 34 });
})();
export {
  EtudiantDashboardComponent
};
//# sourceMappingURL=chunk-FLISWD2N.js.map
