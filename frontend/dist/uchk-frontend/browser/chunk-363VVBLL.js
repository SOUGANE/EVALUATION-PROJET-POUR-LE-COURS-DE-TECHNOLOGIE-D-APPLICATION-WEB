import {
  DataTableComponent
} from "./chunk-PONFKRPM.js";
import "./chunk-KX5IWUWH.js";
import "./chunk-5SNDU27T.js";
import "./chunk-CCLWIYAC.js";
import "./chunk-H42V6ZMZ.js";
import "./chunk-UZPQATBO.js";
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
  MatCardModule,
  MatProgressSpinnerModule,
  environment
} from "./chunk-Y4E7QZQL.js";
import {
  CommonModule,
  HttpClient
} from "./chunk-ZWWRNPE3.js";
import {
  Component,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-ROAZGC2F.js";
import "./chunk-WDMUDEB6.js";

// src/app/features/admin/utilisateurs/admin-utilisateurs.component.ts
var _c0 = () => [];
function AdminUtilisateursComponent_Conditional_7_Template(rf, ctx) {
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
var ROLE_LABELS = {
  ADMIN: "Administrateur",
  ENSEIGNANT: "Enseignant",
  ENSEIGNANT_ASSOCIE: "Enseignant associ\xE9",
  TUTEUR: "Tuteur",
  ETUDIANT: "\xC9tudiant",
  APPUI_INSERTION: "Appui insertion"
};
var AdminUtilisateursComponent = class _AdminUtilisateursComponent {
  http = inject(HttpClient);
  utilisateurs = signal([], ...ngDevMode ? [{ debugName: "utilisateurs" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  erreur = signal(null, ...ngDevMode ? [{ debugName: "erreur" }] : []);
  columns = [
    { key: "nom", label: "Nom" },
    { key: "prenom", label: "Pr\xE9nom" },
    { key: "email", label: "Email" },
    { key: "role", label: "R\xF4le", format: (v) => ROLE_LABELS[v] ?? v },
    { key: "actif", label: "Actif", format: (v) => v ? "Oui" : "Non" }
  ];
  ngOnInit() {
    this.http.get(`${environment.apiUrl}/utilisateurs?size=100`).subscribe({
      next: (res) => {
        const data = res.data;
        this.utilisateurs.set(Array.isArray(data) ? data : data?.content ?? []);
        this.loading.set(false);
      },
      error: () => {
        this.erreur.set("Impossible de charger les utilisateurs.");
        this.loading.set(false);
      }
    });
  }
  static \u0275fac = function AdminUtilisateursComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminUtilisateursComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminUtilisateursComponent, selectors: [["app-admin-utilisateurs"]], decls: 11, vars: 6, consts: [[1, "page-container"], [1, "main-layout"], [1, "content-area"], [2, "background", "#fdecea", "border", "1px solid #f5c6cb", "border-radius", "8px", "padding", "16px", "margin-bottom", "16px", "display", "flex", "align-items", "center", "gap", "12px", "color", "#721c24"], [3, "columns", "data", "loading", "actions"]], template: function AdminUtilisateursComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-header");
      \u0275\u0275elementStart(2, "div", 1);
      \u0275\u0275element(3, "app-sidebar");
      \u0275\u0275elementStart(4, "div", 2)(5, "h2");
      \u0275\u0275text(6, "Gestion des utilisateurs");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(7, AdminUtilisateursComponent_Conditional_7_Template, 5, 1, "div", 3);
      \u0275\u0275elementStart(8, "mat-card")(9, "mat-card-content");
      \u0275\u0275element(10, "app-data-table", 4);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.erreur() ? 7 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275property("columns", ctx.columns)("data", ctx.utilisateurs())("loading", ctx.loading())("actions", \u0275\u0275pureFunction0(5, _c0));
    }
  }, dependencies: [CommonModule, MatCardModule, MatCard, MatCardContent, MatIconModule, MatIcon, MatProgressSpinnerModule, HeaderComponent, SidebarComponent, DataTableComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminUtilisateursComponent, [{
    type: Component,
    args: [{ selector: "app-admin-utilisateurs", standalone: true, imports: [
      CommonModule,
      MatCardModule,
      MatIconModule,
      MatProgressSpinnerModule,
      HeaderComponent,
      SidebarComponent,
      DataTableComponent
    ], template: '<div class="page-container">\n  <app-header></app-header>\n  <div class="main-layout">\n    <app-sidebar></app-sidebar>\n    <div class="content-area">\n      <h2>Gestion des utilisateurs</h2>\n\n      @if (erreur()) {\n        <div style="background:#fdecea;border:1px solid #f5c6cb;border-radius:8px;\n                    padding:16px;margin-bottom:16px;display:flex;align-items:center;\n                    gap:12px;color:#721c24">\n          <mat-icon>error_outline</mat-icon>\n          <span>{{ erreur() }}</span>\n        </div>\n      }\n\n      <mat-card>\n        <mat-card-content>\n          <app-data-table\n            [columns]="columns"\n            [data]="utilisateurs()"\n            [loading]="loading()"\n            [actions]="[]">\n          </app-data-table>\n        </mat-card-content>\n      </mat-card>\n    </div>\n  </div>\n</div>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminUtilisateursComponent, { className: "AdminUtilisateursComponent", filePath: "src/app/features/admin/utilisateurs/admin-utilisateurs.component.ts", lineNumber: 31 });
})();
export {
  AdminUtilisateursComponent
};
//# sourceMappingURL=chunk-363VVBLL.js.map
