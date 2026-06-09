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
  MatCardModule,
  environment
} from "./chunk-Y4E7QZQL.js";
import {
  CommonModule,
  FormsModule,
  HttpClient,
  MatButtonModule,
  MatFormField,
  MatLabel,
  NgControlStatus,
  NgModel
} from "./chunk-ZWWRNPE3.js";
import {
  Component,
  Injectable,
  inject,
  map,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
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

// src/app/core/services/communication.service.ts
var CommunicationService = class _CommunicationService {
  http = inject(HttpClient);
  API = `${environment.apiUrl}/communication`;
  findAll(type) {
    const params = type ? `?type=${type}` : "";
    return this.http.get(`${this.API}/comptes-rendus${params}`).pipe(map((r) => r.data));
  }
  findById(id) {
    return this.http.get(`${this.API}/comptes-rendus/${id}`).pipe(map((r) => r.data));
  }
  create(cr) {
    return this.http.post(`${this.API}/comptes-rendus`, cr).pipe(map((r) => r.data));
  }
  update(id, cr) {
    return this.http.put(`${this.API}/comptes-rendus/${id}`, cr).pipe(map((r) => r.data));
  }
  delete(id) {
    return this.http.delete(`${this.API}/comptes-rendus/${id}`);
  }
  notifier(id) {
    return this.http.post(`${this.API}/comptes-rendus/${id}/notifier`, {});
  }
  static \u0275fac = function CommunicationService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CommunicationService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CommunicationService, factory: _CommunicationService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CommunicationService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/features/communication/comptes-rendus/comptes-rendus.component.ts
function ComptesRendusComponent_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r1 = ctx.$implicit;
    \u0275\u0275property("value", t_r1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r1);
  }
}
var ComptesRendusComponent = class _ComptesRendusComponent {
  communicationService = inject(CommunicationService);
  compteRendus = signal([], ...ngDevMode ? [{ debugName: "compteRendus" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  filtreType = void 0;
  types = ["REUNION", "RENCONTRE", "SEMINAIRE", "WEBINAIRE", "CONSEIL_UNIVERSITE"];
  columns = [
    { key: "type", label: "Type" },
    { key: "titre", label: "Titre" },
    { key: "dateReunion", label: "Date" },
    { key: "lieu", label: "Lieu" },
    { key: "statut", label: "Statut" }
  ];
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading.set(true);
    this.communicationService.findAll(this.filtreType).subscribe({
      next: (data) => {
        this.compteRendus.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
  static \u0275fac = function ComptesRendusComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ComptesRendusComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ComptesRendusComponent, selectors: [["app-comptes-rendus"]], decls: 19, vars: 5, consts: [[1, "page-container"], [1, "main-layout"], [1, "content-area"], [2, "display", "flex", "align-items", "center", "gap", "16px", "margin-bottom", "16px"], ["appearance", "outline"], [3, "ngModelChange", "ngModel"], [3, "value"], [3, "columns", "data", "loading"]], template: function ComptesRendusComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-header");
      \u0275\u0275elementStart(2, "div", 1);
      \u0275\u0275element(3, "app-sidebar");
      \u0275\u0275elementStart(4, "div", 2)(5, "h2");
      \u0275\u0275text(6, "Comptes rendus");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "mat-card")(8, "mat-card-content")(9, "div", 3)(10, "mat-form-field", 4)(11, "mat-label");
      \u0275\u0275text(12, "Filtrer par type");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "mat-select", 5);
      \u0275\u0275twoWayListener("ngModelChange", function ComptesRendusComponent_Template_mat_select_ngModelChange_13_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filtreType, $event) || (ctx.filtreType = $event);
        return $event;
      });
      \u0275\u0275listener("ngModelChange", function ComptesRendusComponent_Template_mat_select_ngModelChange_13_listener() {
        return ctx.load();
      });
      \u0275\u0275elementStart(14, "mat-option", 6);
      \u0275\u0275text(15, "Tous");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(16, ComptesRendusComponent_For_17_Template, 2, 2, "mat-option", 6, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(18, "app-data-table", 7);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(13);
      \u0275\u0275twoWayProperty("ngModel", ctx.filtreType);
      \u0275\u0275advance();
      \u0275\u0275property("value", void 0);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.types);
      \u0275\u0275advance(2);
      \u0275\u0275property("columns", ctx.columns)("data", ctx.compteRendus())("loading", ctx.loading());
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    NgControlStatus,
    NgModel,
    MatCardModule,
    MatCard,
    MatCardContent,
    MatButtonModule,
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
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ComptesRendusComponent, [{
    type: Component,
    args: [{ selector: "app-comptes-rendus", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatCardModule,
      MatButtonModule,
      MatSelectModule,
      MatFormFieldModule,
      HeaderComponent,
      SidebarComponent,
      DataTableComponent
    ], template: '<div class="page-container">\n  <app-header></app-header>\n  <div class="main-layout">\n    <app-sidebar></app-sidebar>\n    <div class="content-area">\n      <h2>Comptes rendus</h2>\n      <mat-card>\n        <mat-card-content>\n          <div style="display:flex;align-items:center;gap:16px;margin-bottom:16px">\n            <mat-form-field appearance="outline">\n              <mat-label>Filtrer par type</mat-label>\n              <mat-select [(ngModel)]="filtreType" (ngModelChange)="load()">\n                <mat-option [value]="undefined">Tous</mat-option>\n                @for (t of types; track t) {\n                  <mat-option [value]="t">{{ t }}</mat-option>\n                }\n              </mat-select>\n            </mat-form-field>\n          </div>\n          <app-data-table\n            [columns]="columns"\n            [data]="$any(compteRendus())"\n            [loading]="loading()">\n          </app-data-table>\n        </mat-card-content>\n      </mat-card>\n    </div>\n  </div>\n</div>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ComptesRendusComponent, { className: "ComptesRendusComponent", filePath: "src/app/features/communication/comptes-rendus/comptes-rendus.component.ts", lineNumber: 24 });
})();
export {
  ComptesRendusComponent
};
//# sourceMappingURL=chunk-U6WOXT3X.js.map
