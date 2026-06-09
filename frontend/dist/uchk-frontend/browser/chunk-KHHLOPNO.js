import {
  AdminService
} from "./chunk-N6LLSBJ4.js";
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
  DatePipe,
  MatButton,
  MatButtonModule,
  RouterLink,
  RouterModule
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
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-ROAZGC2F.js";
import "./chunk-WDMUDEB6.js";

// src/app/features/admin/dashboard/admin-dashboard.component.ts
function AdminDashboardComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "mat-spinner", 4);
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_6_th_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 25);
    \u0275\u0275text(1, "Date");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_6_td_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 26);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, c_r1.dateCourrier, "dd/MM/yyyy"));
  }
}
function AdminDashboardComponent_Conditional_6_th_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 25);
    \u0275\u0275text(1, "Sens");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_6_td_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r2.sens);
  }
}
function AdminDashboardComponent_Conditional_6_th_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 25);
    \u0275\u0275text(1, "Objet");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_6_td_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r3.objet);
  }
}
function AdminDashboardComponent_Conditional_6_th_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 25);
    \u0275\u0275text(1, "Statut");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_6_td_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r4.statut ?? "\u2014");
  }
}
function AdminDashboardComponent_Conditional_6_tr_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 27);
  }
}
function AdminDashboardComponent_Conditional_6_tr_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 28);
  }
}
function AdminDashboardComponent_Conditional_6_tr_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 29)(1, "td", 30);
    \u0275\u0275text(2, " Aucun courrier ");
    \u0275\u0275elementEnd()();
  }
}
function AdminDashboardComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 5);
    \u0275\u0275text(1, "Tableau de bord Administration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 6)(3, "mat-card")(4, "mat-card-header")(5, "mat-icon", 7);
    \u0275\u0275text(6, "school");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-card-title");
    \u0275\u0275text(8, "\xC9tudiants actifs");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "mat-card-content")(10, "div", 8);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "mat-card")(13, "mat-card-header")(14, "mat-icon", 7);
    \u0275\u0275text(15, "person");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "mat-card-title");
    \u0275\u0275text(17, "Formateurs");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "mat-card-content")(19, "div", 8);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "mat-card")(22, "mat-card-header")(23, "mat-icon", 7);
    \u0275\u0275text(24, "menu_book");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "mat-card-title");
    \u0275\u0275text(26, "Formations actives");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "mat-card-content")(28, "div", 8);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "mat-card")(31, "mat-card-header")(32, "mat-icon", 9);
    \u0275\u0275text(33, "mail");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "mat-card-title");
    \u0275\u0275text(35, "Courriers en attente");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "mat-card-content")(37, "div", 8);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(39, "mat-card", 10)(40, "mat-card-header")(41, "mat-card-title");
    \u0275\u0275text(42, "5 derniers courriers");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "mat-card-content")(44, "table", 11);
    \u0275\u0275elementContainerStart(45, 12);
    \u0275\u0275template(46, AdminDashboardComponent_Conditional_6_th_46_Template, 2, 0, "th", 13)(47, AdminDashboardComponent_Conditional_6_td_47_Template, 3, 4, "td", 14);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(48, 15);
    \u0275\u0275template(49, AdminDashboardComponent_Conditional_6_th_49_Template, 2, 0, "th", 13)(50, AdminDashboardComponent_Conditional_6_td_50_Template, 2, 1, "td", 14);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(51, 16);
    \u0275\u0275template(52, AdminDashboardComponent_Conditional_6_th_52_Template, 2, 0, "th", 13)(53, AdminDashboardComponent_Conditional_6_td_53_Template, 2, 1, "td", 14);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(54, 17);
    \u0275\u0275template(55, AdminDashboardComponent_Conditional_6_th_55_Template, 2, 0, "th", 13)(56, AdminDashboardComponent_Conditional_6_td_56_Template, 2, 1, "td", 14);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(57, AdminDashboardComponent_Conditional_6_tr_57_Template, 1, 0, "tr", 18)(58, AdminDashboardComponent_Conditional_6_tr_58_Template, 1, 0, "tr", 19)(59, AdminDashboardComponent_Conditional_6_tr_59_Template, 3, 0, "tr", 20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(60, "div", 21)(61, "button", 22)(62, "mat-icon");
    \u0275\u0275text(63, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(64, " Nouveau courrier ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "button", 23)(66, "mat-icon");
    \u0275\u0275text(67, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(68, " Nouveau document ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "button", 24)(70, "mat-icon");
    \u0275\u0275text(71, "bar_chart");
    \u0275\u0275elementEnd();
    \u0275\u0275text(72, " Voir statistiques ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_2_0;
    let tmp_3_0;
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate1(" ", ((tmp_1_0 = ctx_r4.stats()) == null ? null : tmp_1_0.nbEtudiants) ?? "\u2014", " ");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", ((tmp_2_0 = ctx_r4.stats()) == null ? null : tmp_2_0.nbFormateurs) ?? "\u2014", " ");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", ((tmp_3_0 = ctx_r4.stats()) == null ? null : tmp_3_0.nbFormations) ?? "\u2014", " ");
    \u0275\u0275advance(8);
    \u0275\u0275styleProp("color", (((tmp_4_0 = ctx_r4.stats()) == null ? null : tmp_4_0.nbCourriers) ?? 0) > 0 ? "#d32f2f" : "inherit");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ((tmp_5_0 = ctx_r4.stats()) == null ? null : tmp_5_0.nbCourriers) ?? "\u2014", " ");
    \u0275\u0275advance(6);
    \u0275\u0275property("dataSource", ctx_r4.courriers());
    \u0275\u0275advance(13);
    \u0275\u0275property("matHeaderRowDef", ctx_r4.courrierCols);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r4.courrierCols);
  }
}
var AdminDashboardComponent = class _AdminDashboardComponent {
  adminService = inject(AdminService);
  snackBar = inject(MatSnackBar);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  stats = signal(null, ...ngDevMode ? [{ debugName: "stats" }] : []);
  courriers = signal([], ...ngDevMode ? [{ debugName: "courriers" }] : []);
  courrierCols = ["dateCourrier", "sens", "objet", "statut"];
  ngOnInit() {
    forkJoin({
      stats: this.adminService.getStats(),
      courriers: this.adminService.getCourriers()
    }).subscribe({
      next: ({ stats, courriers }) => {
        this.stats.set(stats);
        this.courriers.set([...courriers].sort((a, b) => (b.dateCourrier ?? "").localeCompare(a.dateCourrier ?? "")).slice(0, 5));
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open("Erreur lors du chargement des donn\xE9es", "Fermer", { duration: 4e3 });
        this.loading.set(false);
      }
    });
  }
  static \u0275fac = function AdminDashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminDashboardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminDashboardComponent, selectors: [["app-admin-dashboard"]], decls: 7, vars: 1, consts: [[2, "display", "flex", "flex-direction", "column", "height", "100vh"], [2, "display", "flex", "flex", "1", "overflow", "hidden"], [2, "flex", "1", "padding", "24px", "overflow-y", "auto"], [2, "display", "flex", "justify-content", "center", "padding", "64px"], ["diameter", "48"], [2, "margin", "0 0 24px"], [2, "display", "grid", "grid-template-columns", "repeat(4, 1fr)", "gap", "16px", "margin-bottom", "24px"], ["mat-card-avatar", "", "color", "primary"], [2, "font-size", "3rem", "font-weight", "700", "text-align", "center", "padding", "16px 0"], ["mat-card-avatar", "", "color", "warn"], [2, "margin-bottom", "24px"], ["mat-table", "", 2, "width", "100%", 3, "dataSource"], ["matColumnDef", "dateCourrier"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "sens"], ["matColumnDef", "objet"], ["matColumnDef", "statut"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["class", "mat-row", 4, "matNoDataRow"], [2, "display", "flex", "gap", "16px", "flex-wrap", "wrap"], ["mat-raised-button", "", "color", "primary", "routerLink", "/admin/courrier"], ["mat-raised-button", "", "color", "primary", "routerLink", "/admin/documents"], ["mat-raised-button", "", "routerLink", "/insertion/stats"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-row", ""], ["mat-row", ""], [1, "mat-row"], ["colspan", "4", 1, "mat-cell", 2, "text-align", "center", "padding", "16px", "color", "#888"]], template: function AdminDashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-header");
      \u0275\u0275elementStart(2, "div", 1);
      \u0275\u0275element(3, "app-sidebar");
      \u0275\u0275elementStart(4, "div", 2);
      \u0275\u0275conditionalCreate(5, AdminDashboardComponent_Conditional_5_Template, 2, 0, "div", 3)(6, AdminDashboardComponent_Conditional_6_Template, 73, 9);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.loading() ? 5 : 6);
    }
  }, dependencies: [CommonModule, RouterModule, RouterLink, MatCardModule, MatCard, MatCardAvatar, MatCardContent, MatCardHeader, MatCardTitle, MatIconModule, MatIcon, MatButtonModule, MatButton, MatProgressSpinnerModule, MatProgressSpinner, MatSnackBarModule, MatTableModule, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatNoDataRow, HeaderComponent, SidebarComponent, DatePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-admin-dashboard", standalone: true, imports: [
      CommonModule,
      RouterModule,
      MatCardModule,
      MatIconModule,
      MatButtonModule,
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

        <h2 style="margin: 0 0 24px">Tableau de bord Administration</h2>

        <!-- Ligne 1 : 4 KPI cards -->
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px">

          <mat-card>
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">school</mat-icon>
              <mat-card-title>\xC9tudiants actifs</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div style="font-size: 3rem; font-weight: 700; text-align: center; padding: 16px 0">
                {{ stats()?.nbEtudiants ?? '\u2014' }}
              </div>
            </mat-card-content>
          </mat-card>

          <mat-card>
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">person</mat-icon>
              <mat-card-title>Formateurs</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div style="font-size: 3rem; font-weight: 700; text-align: center; padding: 16px 0">
                {{ stats()?.nbFormateurs ?? '\u2014' }}
              </div>
            </mat-card-content>
          </mat-card>

          <mat-card>
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">menu_book</mat-icon>
              <mat-card-title>Formations actives</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div style="font-size: 3rem; font-weight: 700; text-align: center; padding: 16px 0">
                {{ stats()?.nbFormations ?? '\u2014' }}
              </div>
            </mat-card-content>
          </mat-card>

          <mat-card>
            <mat-card-header>
              <mat-icon mat-card-avatar color="warn">mail</mat-icon>
              <mat-card-title>Courriers en attente</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div style="font-size: 3rem; font-weight: 700; text-align: center; padding: 16px 0"
                   [style.color]="(stats()?.nbCourriers ?? 0) > 0 ? '#d32f2f' : 'inherit'">
                {{ stats()?.nbCourriers ?? '\u2014' }}
              </div>
            </mat-card-content>
          </mat-card>
        </div>

        <!-- Ligne 2 : 5 derniers courriers -->
        <mat-card style="margin-bottom: 24px">
          <mat-card-header>
            <mat-card-title>5 derniers courriers</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <table mat-table [dataSource]="courriers()" style="width: 100%">
              <ng-container matColumnDef="dateCourrier">
                <th mat-header-cell *matHeaderCellDef>Date</th>
                <td mat-cell *matCellDef="let c">{{ c.dateCourrier | date:'dd/MM/yyyy' }}</td>
              </ng-container>
              <ng-container matColumnDef="sens">
                <th mat-header-cell *matHeaderCellDef>Sens</th>
                <td mat-cell *matCellDef="let c">{{ c.sens }}</td>
              </ng-container>
              <ng-container matColumnDef="objet">
                <th mat-header-cell *matHeaderCellDef>Objet</th>
                <td mat-cell *matCellDef="let c">{{ c.objet }}</td>
              </ng-container>
              <ng-container matColumnDef="statut">
                <th mat-header-cell *matHeaderCellDef>Statut</th>
                <td mat-cell *matCellDef="let c">{{ c.statut ?? '\u2014' }}</td>
              </ng-container>
              <tr mat-header-row *matHeaderRowDef="courrierCols"></tr>
              <tr mat-row *matRowDef="let row; columns: courrierCols"></tr>
              <tr class="mat-row" *matNoDataRow>
                <td class="mat-cell" colspan="4" style="text-align: center; padding: 16px; color: #888">
                  Aucun courrier
                </td>
              </tr>
            </table>
          </mat-card-content>
        </mat-card>

        <!-- Ligne 3 : 3 raccourcis -->
        <div style="display: flex; gap: 16px; flex-wrap: wrap">
          <button mat-raised-button color="primary" routerLink="/admin/courrier">
            <mat-icon>add</mat-icon>
            Nouveau courrier
          </button>
          <button mat-raised-button color="primary" routerLink="/admin/documents">
            <mat-icon>add</mat-icon>
            Nouveau document
          </button>
          <button mat-raised-button routerLink="/insertion/stats">
            <mat-icon>bar_chart</mat-icon>
            Voir statistiques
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminDashboardComponent, { className: "AdminDashboardComponent", filePath: "src/app/features/admin/dashboard/admin-dashboard.component.ts", lineNumber: 27 });
})();
export {
  AdminDashboardComponent
};
//# sourceMappingURL=chunk-KHHLOPNO.js.map
