import {
  FormationService
} from "./chunk-63WA65SN.js";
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
  SidebarComponent
} from "./chunk-YHFENR5F.js";
import "./chunk-KB2W7WHS.js";
import {
  MatCard,
  MatCardContent,
  MatCardModule
} from "./chunk-Y4E7QZQL.js";
import {
  CommonModule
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
  ɵɵproperty,
  ɵɵtext
} from "./chunk-ROAZGC2F.js";
import "./chunk-WDMUDEB6.js";

// src/app/features/formateur/cours/formateur-cours.component.ts
var FormateurCoursComponent = class _FormateurCoursComponent {
  formationService = inject(FormationService);
  cours = signal([], ...ngDevMode ? [{ debugName: "cours" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  columns = [
    { key: "intitule", label: "Cours" },
    { key: "matiere", label: "Mati\xE8re" },
    { key: "volumeHoraire", label: "Volume (h)" },
    { key: "salle", label: "Salle" },
    { key: "type", label: "Type" }
  ];
  ngOnInit() {
    this.formationService.getCours(1).subscribe({
      next: (data) => {
        this.cours.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
  static \u0275fac = function FormateurCoursComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormateurCoursComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FormateurCoursComponent, selectors: [["app-formateur-cours"]], decls: 10, vars: 3, consts: [[1, "page-container"], [1, "main-layout"], [1, "content-area"], [3, "columns", "data", "loading"]], template: function FormateurCoursComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-header");
      \u0275\u0275elementStart(2, "div", 1);
      \u0275\u0275element(3, "app-sidebar");
      \u0275\u0275elementStart(4, "div", 2)(5, "h2");
      \u0275\u0275text(6, "Mes cours");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "mat-card")(8, "mat-card-content");
      \u0275\u0275element(9, "app-data-table", 3);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275property("columns", ctx.columns)("data", ctx.cours())("loading", ctx.loading());
    }
  }, dependencies: [CommonModule, MatCardModule, MatCard, MatCardContent, HeaderComponent, SidebarComponent, DataTableComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormateurCoursComponent, [{
    type: Component,
    args: [{ selector: "app-formateur-cours", standalone: true, imports: [CommonModule, MatCardModule, HeaderComponent, SidebarComponent, DataTableComponent], template: '<div class="page-container">\n  <app-header></app-header>\n  <div class="main-layout">\n    <app-sidebar></app-sidebar>\n    <div class="content-area">\n      <h2>Mes cours</h2>\n      <mat-card>\n        <mat-card-content>\n          <app-data-table\n            [columns]="columns"\n            [data]="$any(cours())"\n            [loading]="loading()">\n          </app-data-table>\n        </mat-card-content>\n      </mat-card>\n    </div>\n  </div>\n</div>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FormateurCoursComponent, { className: "FormateurCoursComponent", filePath: "src/app/features/formateur/cours/formateur-cours.component.ts", lineNumber: 16 });
})();
export {
  FormateurCoursComponent
};
//# sourceMappingURL=chunk-G3HXS7VZ.js.map
