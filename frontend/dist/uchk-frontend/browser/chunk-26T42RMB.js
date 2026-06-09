import {
  InsertionService
} from "./chunk-STYH24UH.js";
import "./chunk-JURKDGMK.js";
import {
  DataTableComponent
} from "./chunk-PONFKRPM.js";
import "./chunk-KX5IWUWH.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-5SNDU27T.js";
import "./chunk-CCLWIYAC.js";
import {
  MatFormFieldModule
} from "./chunk-H42V6ZMZ.js";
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
  CommonModule,
  FormsModule,
  MatFormField,
  MatLabel,
  NgControlStatus,
  NgModel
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-ROAZGC2F.js";
import "./chunk-WDMUDEB6.js";

// src/app/features/insertion/stages/insertion-stages.component.ts
function InsertionStagesComponent_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r1 = ctx.$implicit;
    \u0275\u0275property("value", s_r1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r1);
  }
}
var InsertionStagesComponent = class _InsertionStagesComponent {
  insertionService = inject(InsertionService);
  stages = signal([], ...ngDevMode ? [{ debugName: "stages" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  filtreStatut = void 0;
  statuts = ["EN_ATTENTE", "EN_COURS", "TERMINE", "VALIDE"];
  columns = [
    { key: "entreprise", label: "Entreprise" },
    { key: "sujet", label: "Sujet" },
    { key: "dateDebut", label: "D\xE9but" },
    { key: "dateFin", label: "Fin" },
    { key: "statut", label: "Statut" }
  ];
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading.set(true);
    this.insertionService.findAllStages(this.filtreStatut).subscribe({
      next: (data) => {
        this.stages.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
  static \u0275fac = function InsertionStagesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _InsertionStagesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InsertionStagesComponent, selectors: [["app-insertion-stages"]], decls: 19, vars: 5, consts: [[1, "page-container"], [1, "main-layout"], [1, "content-area"], [2, "display", "flex", "align-items", "center", "gap", "16px", "margin-bottom", "16px"], ["appearance", "outline"], [3, "ngModelChange", "ngModel"], [3, "value"], [3, "columns", "data", "loading"]], template: function InsertionStagesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-header");
      \u0275\u0275elementStart(2, "div", 1);
      \u0275\u0275element(3, "app-sidebar");
      \u0275\u0275elementStart(4, "div", 2)(5, "h2");
      \u0275\u0275text(6, "Stages");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "mat-card")(8, "mat-card-content")(9, "div", 3)(10, "mat-form-field", 4)(11, "mat-label");
      \u0275\u0275text(12, "Filtrer par statut");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "mat-select", 5);
      \u0275\u0275twoWayListener("ngModelChange", function InsertionStagesComponent_Template_mat_select_ngModelChange_13_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filtreStatut, $event) || (ctx.filtreStatut = $event);
        return $event;
      });
      \u0275\u0275listener("ngModelChange", function InsertionStagesComponent_Template_mat_select_ngModelChange_13_listener() {
        return ctx.load();
      });
      \u0275\u0275elementStart(14, "mat-option", 6);
      \u0275\u0275text(15, "Tous");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(16, InsertionStagesComponent_For_17_Template, 2, 2, "mat-option", 6, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(18, "app-data-table", 7);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(13);
      \u0275\u0275twoWayProperty("ngModel", ctx.filtreStatut);
      \u0275\u0275advance();
      \u0275\u0275property("value", void 0);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.statuts);
      \u0275\u0275advance(2);
      \u0275\u0275property("columns", ctx.columns)("data", ctx.stages())("loading", ctx.loading());
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    NgControlStatus,
    NgModel,
    MatCardModule,
    MatCard,
    MatCardContent,
    MatSelectModule,
    MatFormField,
    MatLabel,
    MatSelect,
    MatOption,
    MatFormFieldModule,
    HeaderComponent,
    SidebarComponent,
    DataTableComponent
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InsertionStagesComponent, [{
    type: Component,
    args: [{ selector: "app-insertion-stages", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatCardModule,
      MatSelectModule,
      MatFormFieldModule,
      HeaderComponent,
      SidebarComponent,
      DataTableComponent
    ], template: '<div class="page-container">\n  <app-header></app-header>\n  <div class="main-layout">\n    <app-sidebar></app-sidebar>\n    <div class="content-area">\n      <h2>Stages</h2>\n      <mat-card>\n        <mat-card-content>\n          <div style="display:flex;align-items:center;gap:16px;margin-bottom:16px">\n            <mat-form-field appearance="outline">\n              <mat-label>Filtrer par statut</mat-label>\n              <mat-select [(ngModel)]="filtreStatut" (ngModelChange)="load()">\n                <mat-option [value]="undefined">Tous</mat-option>\n                @for (s of statuts; track s) {\n                  <mat-option [value]="s">{{ s }}</mat-option>\n                }\n              </mat-select>\n            </mat-form-field>\n          </div>\n          <app-data-table\n            [columns]="columns"\n            [data]="$any(stages())"\n            [loading]="loading()">\n          </app-data-table>\n        </mat-card-content>\n      </mat-card>\n    </div>\n  </div>\n</div>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InsertionStagesComponent, { className: "InsertionStagesComponent", filePath: "src/app/features/insertion/stages/insertion-stages.component.ts", lineNumber: 23 });
})();
export {
  InsertionStagesComponent
};
//# sourceMappingURL=chunk-26T42RMB.js.map
