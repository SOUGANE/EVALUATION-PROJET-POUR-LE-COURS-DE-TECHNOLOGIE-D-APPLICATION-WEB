import {
  MatTab,
  MatTabGroup,
  MatTabsModule
} from "./chunk-WXFKVHGC.js";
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
  MatCardModule
} from "./chunk-Y4E7QZQL.js";
import {
  ActivatedRoute,
  CommonModule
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
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2
} from "./chunk-ROAZGC2F.js";
import "./chunk-WDMUDEB6.js";

// src/app/features/formation/detail/formation-detail.component.ts
function FormationDetailComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.formation().intitule);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Niveau : ", ctx_r0.formation().niveau, " | Type : ", ctx_r0.formation().type);
  }
}
var FormationDetailComponent = class _FormationDetailComponent {
  route = inject(ActivatedRoute);
  formationService = inject(FormationService);
  formation = signal(null, ...ngDevMode ? [{ debugName: "formation" }] : []);
  cours = signal([], ...ngDevMode ? [{ debugName: "cours" }] : []);
  evaluations = signal([], ...ngDevMode ? [{ debugName: "evaluations" }] : []);
  coursCols = [
    { key: "intitule", label: "Cours" },
    { key: "matiere", label: "Mati\xE8re" },
    { key: "volumeHoraire", label: "Volume (h)" },
    { key: "type", label: "Type" }
  ];
  evalCols = [
    { key: "type", label: "Type" },
    { key: "date", label: "Date" },
    { key: "coefficient", label: "Coefficient" },
    { key: "statut", label: "Statut" }
  ];
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get("id"));
    this.formationService.findById(id).subscribe((f) => this.formation.set(f));
    this.formationService.getCours(id).subscribe((c) => this.cours.set(c));
    this.formationService.getEvaluations(id).subscribe((e) => this.evaluations.set(e));
  }
  static \u0275fac = function FormationDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormationDetailComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FormationDetailComponent, selectors: [["app-formation-detail"]], decls: 13, vars: 5, consts: [[1, "page-container"], [1, "main-layout"], [1, "content-area"], ["label", "Cours"], [2, "padding", "16px"], [3, "columns", "data"], ["label", "\xC9valuations"]], template: function FormationDetailComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-header");
      \u0275\u0275elementStart(2, "div", 1);
      \u0275\u0275element(3, "app-sidebar");
      \u0275\u0275elementStart(4, "div", 2);
      \u0275\u0275conditionalCreate(5, FormationDetailComponent_Conditional_5_Template, 4, 3);
      \u0275\u0275elementStart(6, "mat-tab-group")(7, "mat-tab", 3)(8, "div", 4);
      \u0275\u0275element(9, "app-data-table", 5);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "mat-tab", 6)(11, "div", 4);
      \u0275\u0275element(12, "app-data-table", 5);
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.formation() ? 5 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275property("columns", ctx.coursCols)("data", ctx.cours());
      \u0275\u0275advance(3);
      \u0275\u0275property("columns", ctx.evalCols)("data", ctx.evaluations());
    }
  }, dependencies: [CommonModule, MatCardModule, MatTabsModule, MatTab, MatTabGroup, HeaderComponent, SidebarComponent, DataTableComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormationDetailComponent, [{
    type: Component,
    args: [{ selector: "app-formation-detail", standalone: true, imports: [
      CommonModule,
      MatCardModule,
      MatTabsModule,
      HeaderComponent,
      SidebarComponent,
      DataTableComponent
    ], template: '<div class="page-container">\n  <app-header></app-header>\n  <div class="main-layout">\n    <app-sidebar></app-sidebar>\n    <div class="content-area">\n      @if (formation()) {\n        <h2>{{ formation()!.intitule }}</h2>\n        <p>Niveau : {{ formation()!.niveau }} | Type : {{ formation()!.type }}</p>\n      }\n      <mat-tab-group>\n        <mat-tab label="Cours">\n          <div style="padding:16px">\n            <app-data-table [columns]="coursCols" [data]="$any(cours())"></app-data-table>\n          </div>\n        </mat-tab>\n        <mat-tab label="\xC9valuations">\n          <div style="padding:16px">\n            <app-data-table [columns]="evalCols" [data]="$any(evaluations())"></app-data-table>\n          </div>\n        </mat-tab>\n      </mat-tab-group>\n    </div>\n  </div>\n</div>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FormationDetailComponent, { className: "FormationDetailComponent", filePath: "src/app/features/formation/detail/formation-detail.component.ts", lineNumber: 23 });
})();
export {
  FormationDetailComponent
};
//# sourceMappingURL=chunk-P4ZCPP6Y.js.map
