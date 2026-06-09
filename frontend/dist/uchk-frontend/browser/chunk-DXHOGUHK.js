import {
  InsertionService
} from "./chunk-STYH24UH.js";
import {
  MatProgressBar,
  MatProgressBarModule
} from "./chunk-JPT476YV.js";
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
  HeaderComponent,
  MatIcon,
  MatIconModule,
  SidebarComponent
} from "./chunk-YHFENR5F.js";
import "./chunk-KB2W7WHS.js";
import {
  MatCard,
  MatCardAvatar,
  MatCardContent,
  MatCardHeader,
  MatCardModule,
  MatCardTitle,
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-Y4E7QZQL.js";
import {
  CommonModule,
  DatePipe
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
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-ROAZGC2F.js";
import "./chunk-WDMUDEB6.js";

// src/app/features/insertion/dashboard/insertion-dashboard.component.ts
function InsertionDashboardComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "mat-spinner", 4);
    \u0275\u0275elementEnd();
  }
}
function InsertionDashboardComponent_Conditional_6_th_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 38);
    \u0275\u0275text(1, "\xC9tudiant");
    \u0275\u0275elementEnd();
  }
}
function InsertionDashboardComponent_Conditional_6_td_83_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r1.etudiant ? s_r1.etudiant.prenom + " " + s_r1.etudiant.nom : "N\xB0" + (s_r1.etudiantId ?? (s_r1.etudiant == null ? null : s_r1.etudiant.id)));
  }
}
function InsertionDashboardComponent_Conditional_6_th_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 38);
    \u0275\u0275text(1, "Entreprise");
    \u0275\u0275elementEnd();
  }
}
function InsertionDashboardComponent_Conditional_6_td_86_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r2.entreprise ?? "\u2014");
  }
}
function InsertionDashboardComponent_Conditional_6_th_88_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 38);
    \u0275\u0275text(1, "Date d\xE9but");
    \u0275\u0275elementEnd();
  }
}
function InsertionDashboardComponent_Conditional_6_td_89_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 39);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, s_r3.dateDebut, "dd/MM/yyyy"));
  }
}
function InsertionDashboardComponent_Conditional_6_th_91_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 38);
    \u0275\u0275text(1, "Statut");
    \u0275\u0275elementEnd();
  }
}
function InsertionDashboardComponent_Conditional_6_td_92_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r4.statut);
  }
}
function InsertionDashboardComponent_Conditional_6_tr_93_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 40);
  }
}
function InsertionDashboardComponent_Conditional_6_tr_94_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 41);
  }
}
function InsertionDashboardComponent_Conditional_6_tr_95_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 42)(1, "td", 43);
    \u0275\u0275text(2, " Aucun stage r\xE9cent ");
    \u0275\u0275elementEnd()();
  }
}
function InsertionDashboardComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 5);
    \u0275\u0275text(1, "Tableau de bord \u2014 Appui \xE0 l'insertion professionnelle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 6)(3, "mat-card")(4, "mat-card-header")(5, "mat-icon", 7);
    \u0275\u0275text(6, "group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-card-title");
    \u0275\u0275text(8, "Total sortants");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "mat-card-content")(10, "div", 8);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "mat-card")(13, "mat-card-header")(14, "mat-icon", 9);
    \u0275\u0275text(15, "work");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "mat-card-title");
    \u0275\u0275text(17, "Stages en cours");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "mat-card-content")(19, "div", 8);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "mat-card")(22, "mat-card-header")(23, "mat-icon", 7);
    \u0275\u0275text(24, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "mat-card-title");
    \u0275\u0275text(26, "Stages valid\xE9s");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "mat-card-content")(28, "div", 8);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "mat-card")(31, "mat-card-header")(32, "mat-icon", 10);
    \u0275\u0275text(33, "trending_up");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "mat-card-title");
    \u0275\u0275text(35, "Taux insertion");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "mat-card-content")(37, "div", 11);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275element(39, "mat-progress-bar", 12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "mat-card", 13)(41, "mat-card-header")(42, "mat-card-title")(43, "mat-icon");
    \u0275\u0275text(44, "bar_chart");
    \u0275\u0275elementEnd();
    \u0275\u0275text(45, " Statistiques d'insertion des sortants ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "mat-card-content")(47, "div", 14)(48, "div", 15)(49, "mat-icon", 16);
    \u0275\u0275text(50, "business_center");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "div", 17);
    \u0275\u0275text(52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "div", 18);
    \u0275\u0275text(54, "Auto-emploi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "div", 19);
    \u0275\u0275text(56, "Entrepreneurs / ind\xE9pendants");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "div", 20)(58, "mat-icon", 21);
    \u0275\u0275text(59, "corporate_fare");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "div", 22);
    \u0275\u0275text(61);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "div", 23);
    \u0275\u0275text(63, "Emploi salari\xE9");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "div", 19);
    \u0275\u0275text(65, "Recrut\xE9s par des entreprises");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(66, "div", 24)(67, "mat-icon", 25);
    \u0275\u0275text(68, "school");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "div", 26);
    \u0275\u0275text(70);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "div", 27);
    \u0275\u0275text(72, "Poursuite d'\xE9tudes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "div", 19);
    \u0275\u0275text(74, "Continuent leur parcours acad\xE9mique");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(75, "mat-card")(76, "mat-card-header")(77, "mat-card-title");
    \u0275\u0275text(78, "Stages r\xE9cents");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(79, "mat-card-content")(80, "table", 28);
    \u0275\u0275elementContainerStart(81, 29);
    \u0275\u0275template(82, InsertionDashboardComponent_Conditional_6_th_82_Template, 2, 0, "th", 30)(83, InsertionDashboardComponent_Conditional_6_td_83_Template, 2, 1, "td", 31);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(84, 32);
    \u0275\u0275template(85, InsertionDashboardComponent_Conditional_6_th_85_Template, 2, 0, "th", 30)(86, InsertionDashboardComponent_Conditional_6_td_86_Template, 2, 1, "td", 31);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(87, 33);
    \u0275\u0275template(88, InsertionDashboardComponent_Conditional_6_th_88_Template, 2, 0, "th", 30)(89, InsertionDashboardComponent_Conditional_6_td_89_Template, 3, 4, "td", 31);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(90, 34);
    \u0275\u0275template(91, InsertionDashboardComponent_Conditional_6_th_91_Template, 2, 0, "th", 30)(92, InsertionDashboardComponent_Conditional_6_td_92_Template, 2, 1, "td", 31);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(93, InsertionDashboardComponent_Conditional_6_tr_93_Template, 1, 0, "tr", 35)(94, InsertionDashboardComponent_Conditional_6_tr_94_Template, 1, 0, "tr", 36)(95, InsertionDashboardComponent_Conditional_6_tr_95_Template, 3, 0, "tr", 37);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_2_0;
    let tmp_3_0;
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    let tmp_7_0;
    let tmp_8_0;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate1(" ", ((tmp_1_0 = ctx_r4.stats()) == null ? null : tmp_1_0.totalSortants) ?? "\u2014", " ");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", ((tmp_2_0 = ctx_r4.stats()) == null ? null : tmp_2_0.enStage) ?? "\u2014", " ");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", ((tmp_3_0 = ctx_r4.stats()) == null ? null : tmp_3_0.valides) ?? "\u2014", " ");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", ((tmp_4_0 = ctx_r4.stats()) == null ? null : tmp_4_0.tauxValidation) ?? 0, "% ");
    \u0275\u0275advance();
    \u0275\u0275property("value", ((tmp_5_0 = ctx_r4.stats()) == null ? null : tmp_5_0.tauxValidation) ?? 0);
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate1(" ", ((tmp_6_0 = ctx_r4.stats()) == null ? null : tmp_6_0.autoEmploi) ?? 0, " ");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", ((tmp_7_0 = ctx_r4.stats()) == null ? null : tmp_7_0.emploiSalarie) ?? 0, " ");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", ((tmp_8_0 = ctx_r4.stats()) == null ? null : tmp_8_0.poursuiteEtudes) ?? 0, " ");
    \u0275\u0275advance(10);
    \u0275\u0275property("dataSource", ctx_r4.stages());
    \u0275\u0275advance(13);
    \u0275\u0275property("matHeaderRowDef", ctx_r4.stagesCols);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r4.stagesCols);
  }
}
var InsertionDashboardComponent = class _InsertionDashboardComponent {
  insertionSvc = inject(InsertionService);
  snackBar = inject(MatSnackBar);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  stats = signal(null, ...ngDevMode ? [{ debugName: "stats" }] : []);
  stages = signal([], ...ngDevMode ? [{ debugName: "stages" }] : []);
  stagesCols = ["etudiantId", "entreprise", "dateDebut", "statut"];
  tauxValidation() {
    const s = this.stats();
    if (!s)
      return 0;
    return s.tauxValidation ?? 0;
  }
  ngOnInit() {
    forkJoin({
      stats: this.insertionSvc.getStats(),
      stages: this.insertionSvc.findAllStages()
    }).subscribe({
      next: ({ stats, stages }) => {
        this.stats.set(stats);
        this.stages.set([...stages].sort((a, b) => (b.dateDebut ?? "").localeCompare(a.dateDebut ?? "")).slice(0, 5));
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open("Erreur lors du chargement des donn\xE9es", "Fermer", { duration: 4e3 });
        this.loading.set(false);
      }
    });
  }
  static \u0275fac = function InsertionDashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _InsertionDashboardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InsertionDashboardComponent, selectors: [["app-insertion-dashboard"]], decls: 7, vars: 1, consts: [[2, "display", "flex", "flex-direction", "column", "height", "100vh"], [2, "display", "flex", "flex", "1", "overflow", "hidden"], [2, "flex", "1", "padding", "24px", "overflow-y", "auto"], [2, "display", "flex", "justify-content", "center", "padding", "64px"], ["diameter", "48"], [2, "margin", "0 0 24px"], [2, "display", "grid", "grid-template-columns", "repeat(4, 1fr)", "gap", "16px", "margin-bottom", "24px"], ["mat-card-avatar", "", "color", "primary"], [2, "font-size", "2.8rem", "font-weight", "700", "text-align", "center", "padding", "12px 0"], ["mat-card-avatar", "", "color", "accent"], ["mat-card-avatar", "", "color", "warn"], [2, "font-size", "2.8rem", "font-weight", "700", "text-align", "center", "padding", "12px 0", "color", "#1976d2"], ["mode", "determinate", 3, "value"], [2, "margin-bottom", "24px"], [2, "display", "grid", "grid-template-columns", "repeat(3, 1fr)", "gap", "16px", "padding", "16px 0"], [2, "text-align", "center", "padding", "20px", "background", "#e8f5e9", "border-radius", "8px"], [2, "font-size", "36px", "height", "36px", "width", "36px", "color", "#2e7d32"], [2, "font-size", "2.4rem", "font-weight", "700", "color", "#2e7d32", "margin", "8px 0"], [2, "font-weight", "600", "color", "#388e3c"], [2, "font-size", "12px", "color", "#666", "margin-top", "4px"], [2, "text-align", "center", "padding", "20px", "background", "#e3f2fd", "border-radius", "8px"], [2, "font-size", "36px", "height", "36px", "width", "36px", "color", "#1565c0"], [2, "font-size", "2.4rem", "font-weight", "700", "color", "#1565c0", "margin", "8px 0"], [2, "font-weight", "600", "color", "#1976d2"], [2, "text-align", "center", "padding", "20px", "background", "#fff8e1", "border-radius", "8px"], [2, "font-size", "36px", "height", "36px", "width", "36px", "color", "#f57f17"], [2, "font-size", "2.4rem", "font-weight", "700", "color", "#f57f17", "margin", "8px 0"], [2, "font-weight", "600", "color", "#f9a825"], ["mat-table", "", 2, "width", "100%", 3, "dataSource"], ["matColumnDef", "etudiantId"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "entreprise"], ["matColumnDef", "dateDebut"], ["matColumnDef", "statut"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["class", "mat-row", 4, "matNoDataRow"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-row", ""], ["mat-row", ""], [1, "mat-row"], ["colspan", "4", 1, "mat-cell", 2, "text-align", "center", "padding", "16px", "color", "#888"]], template: function InsertionDashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-header");
      \u0275\u0275elementStart(2, "div", 1);
      \u0275\u0275element(3, "app-sidebar");
      \u0275\u0275elementStart(4, "div", 2);
      \u0275\u0275conditionalCreate(5, InsertionDashboardComponent_Conditional_5_Template, 2, 0, "div", 3)(6, InsertionDashboardComponent_Conditional_6_Template, 96, 11);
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
    DatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InsertionDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-insertion-dashboard", standalone: true, imports: [
      CommonModule,
      MatCardModule,
      MatIconModule,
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

        <h2 style="margin: 0 0 24px">Tableau de bord \u2014 Appui \xE0 l'insertion professionnelle</h2>

        <!-- Ligne 1 : 4 KPI globaux -->
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px">

          <mat-card>
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">group</mat-icon>
              <mat-card-title>Total sortants</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div style="font-size: 2.8rem; font-weight: 700; text-align: center; padding: 12px 0">
                {{ stats()?.totalSortants ?? '\u2014' }}
              </div>
            </mat-card-content>
          </mat-card>

          <mat-card>
            <mat-card-header>
              <mat-icon mat-card-avatar color="accent">work</mat-icon>
              <mat-card-title>Stages en cours</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div style="font-size: 2.8rem; font-weight: 700; text-align: center; padding: 12px 0">
                {{ stats()?.enStage ?? '\u2014' }}
              </div>
            </mat-card-content>
          </mat-card>

          <mat-card>
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">check_circle</mat-icon>
              <mat-card-title>Stages valid\xE9s</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div style="font-size: 2.8rem; font-weight: 700; text-align: center; padding: 12px 0">
                {{ stats()?.valides ?? '\u2014' }}
              </div>
            </mat-card-content>
          </mat-card>

          <mat-card>
            <mat-card-header>
              <mat-icon mat-card-avatar color="warn">trending_up</mat-icon>
              <mat-card-title>Taux insertion</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div style="font-size: 2.8rem; font-weight: 700; text-align: center; padding: 12px 0; color: #1976d2">
                {{ stats()?.tauxValidation ?? 0 }}%
              </div>
              <mat-progress-bar mode="determinate" [value]="stats()?.tauxValidation ?? 0"></mat-progress-bar>
            </mat-card-content>
          </mat-card>
        </div>

        <!-- Ligne 2 : Statistiques d'insertion professionnelle -->
        <mat-card style="margin-bottom: 24px">
          <mat-card-header>
            <mat-card-title>
              <mat-icon>bar_chart</mat-icon>
              Statistiques d'insertion des sortants
            </mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; padding: 16px 0">

              <div style="text-align: center; padding: 20px; background: #e8f5e9; border-radius: 8px">
                <mat-icon style="font-size: 36px; height: 36px; width: 36px; color: #2e7d32">business_center</mat-icon>
                <div style="font-size: 2.4rem; font-weight: 700; color: #2e7d32; margin: 8px 0">
                  {{ stats()?.autoEmploi ?? 0 }}
                </div>
                <div style="font-weight: 600; color: #388e3c">Auto-emploi</div>
                <div style="font-size: 12px; color: #666; margin-top: 4px">Entrepreneurs / ind\xE9pendants</div>
              </div>

              <div style="text-align: center; padding: 20px; background: #e3f2fd; border-radius: 8px">
                <mat-icon style="font-size: 36px; height: 36px; width: 36px; color: #1565c0">corporate_fare</mat-icon>
                <div style="font-size: 2.4rem; font-weight: 700; color: #1565c0; margin: 8px 0">
                  {{ stats()?.emploiSalarie ?? 0 }}
                </div>
                <div style="font-weight: 600; color: #1976d2">Emploi salari\xE9</div>
                <div style="font-size: 12px; color: #666; margin-top: 4px">Recrut\xE9s par des entreprises</div>
              </div>

              <div style="text-align: center; padding: 20px; background: #fff8e1; border-radius: 8px">
                <mat-icon style="font-size: 36px; height: 36px; width: 36px; color: #f57f17">school</mat-icon>
                <div style="font-size: 2.4rem; font-weight: 700; color: #f57f17; margin: 8px 0">
                  {{ stats()?.poursuiteEtudes ?? 0 }}
                </div>
                <div style="font-weight: 600; color: #f9a825">Poursuite d'\xE9tudes</div>
                <div style="font-size: 12px; color: #666; margin-top: 4px">Continuent leur parcours acad\xE9mique</div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Ligne 3 : Stages r\xE9cents -->
        <mat-card>
          <mat-card-header>
            <mat-card-title>Stages r\xE9cents</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <table mat-table [dataSource]="stages()" style="width: 100%">
              <ng-container matColumnDef="etudiantId">
                <th mat-header-cell *matHeaderCellDef>\xC9tudiant</th>
                <td mat-cell *matCellDef="let s">{{ s.etudiant ? (s.etudiant.prenom + ' ' + s.etudiant.nom) : ('N\xB0' + (s.etudiantId ?? s.etudiant?.id)) }}</td>
              </ng-container>
              <ng-container matColumnDef="entreprise">
                <th mat-header-cell *matHeaderCellDef>Entreprise</th>
                <td mat-cell *matCellDef="let s">{{ s.entreprise ?? '\u2014' }}</td>
              </ng-container>
              <ng-container matColumnDef="dateDebut">
                <th mat-header-cell *matHeaderCellDef>Date d\xE9but</th>
                <td mat-cell *matCellDef="let s">{{ s.dateDebut | date:'dd/MM/yyyy' }}</td>
              </ng-container>
              <ng-container matColumnDef="statut">
                <th mat-header-cell *matHeaderCellDef>Statut</th>
                <td mat-cell *matCellDef="let s">{{ s.statut }}</td>
              </ng-container>
              <tr mat-header-row *matHeaderRowDef="stagesCols"></tr>
              <tr mat-row *matRowDef="let row; columns: stagesCols"></tr>
              <tr class="mat-row" *matNoDataRow>
                <td class="mat-cell" colspan="4" style="text-align: center; padding: 16px; color: #888">
                  Aucun stage r\xE9cent
                </td>
              </tr>
            </table>
          </mat-card-content>
        </mat-card>
      }
    </div>
  </div>
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InsertionDashboardComponent, { className: "InsertionDashboardComponent", filePath: "src/app/features/insertion/dashboard/insertion-dashboard.component.ts", lineNumber: 26 });
})();
export {
  InsertionDashboardComponent
};
//# sourceMappingURL=chunk-DXHOGUHK.js.map
