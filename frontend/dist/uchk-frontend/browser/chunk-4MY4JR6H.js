import {
  MatTab,
  MatTabGroup,
  MatTabLabel,
  MatTabsModule
} from "./chunk-WXFKVHGC.js";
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
  MatChipsModule,
  MatIcon,
  MatIconModule,
  SidebarComponent
} from "./chunk-YHFENR5F.js";
import "./chunk-KB2W7WHS.js";
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardModule,
  MatCardTitle,
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-Y4E7QZQL.js";
import {
  CommonModule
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
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-ROAZGC2F.js";
import "./chunk-WDMUDEB6.js";

// src/app/features/admin/rh/admin-rh.component.ts
function AdminRhComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "mat-spinner", 6);
    \u0275\u0275elementEnd();
  }
}
function AdminRhComponent_Conditional_10_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "school");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xA0Personnel (", ctx_r0.formateurs().length, ") ");
  }
}
function AdminRhComponent_Conditional_10_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9);
    \u0275\u0275text(1, "Aucun formateur enregistr\xE9.");
    \u0275\u0275elementEnd();
  }
}
function AdminRhComponent_Conditional_10_Conditional_9_th_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 21);
    \u0275\u0275text(1, "Nom");
    \u0275\u0275elementEnd();
  }
}
function AdminRhComponent_Conditional_10_Conditional_9_td_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(f_r2.nom);
  }
}
function AdminRhComponent_Conditional_10_Conditional_9_th_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 21);
    \u0275\u0275text(1, "Pr\xE9nom");
    \u0275\u0275elementEnd();
  }
}
function AdminRhComponent_Conditional_10_Conditional_9_td_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(f_r3.prenom);
  }
}
function AdminRhComponent_Conditional_10_Conditional_9_th_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 21);
    \u0275\u0275text(1, "Email");
    \u0275\u0275elementEnd();
  }
}
function AdminRhComponent_Conditional_10_Conditional_9_td_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(f_r4.email);
  }
}
function AdminRhComponent_Conditional_10_Conditional_9_th_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 21);
    \u0275\u0275text(1, "Fonction");
    \u0275\u0275elementEnd();
  }
}
function AdminRhComponent_Conditional_10_Conditional_9_td_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 22)(1, "span", 23);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.labelType(f_r5.typeFormateur));
  }
}
function AdminRhComponent_Conditional_10_Conditional_9_th_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 21);
    \u0275\u0275text(1, "Sp\xE9cialit\xE9");
    \u0275\u0275elementEnd();
  }
}
function AdminRhComponent_Conditional_10_Conditional_9_td_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(f_r6.specialite ?? "\u2014");
  }
}
function AdminRhComponent_Conditional_10_Conditional_9_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 21);
    \u0275\u0275text(1, "Grade");
    \u0275\u0275elementEnd();
  }
}
function AdminRhComponent_Conditional_10_Conditional_9_td_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(f_r7.grade ?? "\u2014");
  }
}
function AdminRhComponent_Conditional_10_Conditional_9_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 24);
  }
}
function AdminRhComponent_Conditional_10_Conditional_9_tr_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 25);
  }
}
function AdminRhComponent_Conditional_10_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 10);
    \u0275\u0275elementContainerStart(1, 11);
    \u0275\u0275template(2, AdminRhComponent_Conditional_10_Conditional_9_th_2_Template, 2, 0, "th", 12)(3, AdminRhComponent_Conditional_10_Conditional_9_td_3_Template, 2, 1, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(4, 14);
    \u0275\u0275template(5, AdminRhComponent_Conditional_10_Conditional_9_th_5_Template, 2, 0, "th", 12)(6, AdminRhComponent_Conditional_10_Conditional_9_td_6_Template, 2, 1, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(7, 15);
    \u0275\u0275template(8, AdminRhComponent_Conditional_10_Conditional_9_th_8_Template, 2, 0, "th", 12)(9, AdminRhComponent_Conditional_10_Conditional_9_td_9_Template, 2, 1, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(10, 16);
    \u0275\u0275template(11, AdminRhComponent_Conditional_10_Conditional_9_th_11_Template, 2, 0, "th", 12)(12, AdminRhComponent_Conditional_10_Conditional_9_td_12_Template, 3, 1, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(13, 17);
    \u0275\u0275template(14, AdminRhComponent_Conditional_10_Conditional_9_th_14_Template, 2, 0, "th", 12)(15, AdminRhComponent_Conditional_10_Conditional_9_td_15_Template, 2, 1, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(16, 18);
    \u0275\u0275template(17, AdminRhComponent_Conditional_10_Conditional_9_th_17_Template, 2, 0, "th", 12)(18, AdminRhComponent_Conditional_10_Conditional_9_td_18_Template, 2, 1, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(19, AdminRhComponent_Conditional_10_Conditional_9_tr_19_Template, 1, 0, "tr", 19)(20, AdminRhComponent_Conditional_10_Conditional_9_tr_20_Template, 1, 0, "tr", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("dataSource", ctx_r0.formateurs());
    \u0275\u0275advance(19);
    \u0275\u0275property("matHeaderRowDef", ctx_r0.formateurCols);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r0.formateurCols);
  }
}
function AdminRhComponent_Conditional_10_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "person");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xA0\xC9tudiants (", ctx_r0.etudiants().length, ") ");
  }
}
function AdminRhComponent_Conditional_10_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9);
    \u0275\u0275text(1, "Aucun \xE9tudiant enregistr\xE9.");
    \u0275\u0275elementEnd();
  }
}
function AdminRhComponent_Conditional_10_Conditional_18_th_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 21);
    \u0275\u0275text(1, "INE");
    \u0275\u0275elementEnd();
  }
}
function AdminRhComponent_Conditional_10_Conditional_18_td_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const e_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(e_r8.ine ?? "\u2014");
  }
}
function AdminRhComponent_Conditional_10_Conditional_18_th_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 21);
    \u0275\u0275text(1, "Nom");
    \u0275\u0275elementEnd();
  }
}
function AdminRhComponent_Conditional_10_Conditional_18_td_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const e_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(e_r9.nom);
  }
}
function AdminRhComponent_Conditional_10_Conditional_18_th_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 21);
    \u0275\u0275text(1, "Pr\xE9nom");
    \u0275\u0275elementEnd();
  }
}
function AdminRhComponent_Conditional_10_Conditional_18_td_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const e_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(e_r10.prenom);
  }
}
function AdminRhComponent_Conditional_10_Conditional_18_th_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 21);
    \u0275\u0275text(1, "Promo");
    \u0275\u0275elementEnd();
  }
}
function AdminRhComponent_Conditional_10_Conditional_18_td_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const e_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(e_r11.promo ?? "\u2014");
  }
}
function AdminRhComponent_Conditional_10_Conditional_18_th_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 21);
    \u0275\u0275text(1, "Entr\xE9e");
    \u0275\u0275elementEnd();
  }
}
function AdminRhComponent_Conditional_10_Conditional_18_td_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const e_r12 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(e_r12.anneeDebut ?? "\u2014");
  }
}
function AdminRhComponent_Conditional_10_Conditional_18_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 21);
    \u0275\u0275text(1, "Sortie");
    \u0275\u0275elementEnd();
  }
}
function AdminRhComponent_Conditional_10_Conditional_18_td_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const e_r13 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(e_r13.anneeSortie ?? "\u2014");
  }
}
function AdminRhComponent_Conditional_10_Conditional_18_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 24);
  }
}
function AdminRhComponent_Conditional_10_Conditional_18_tr_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 25);
  }
}
function AdminRhComponent_Conditional_10_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 10);
    \u0275\u0275elementContainerStart(1, 26);
    \u0275\u0275template(2, AdminRhComponent_Conditional_10_Conditional_18_th_2_Template, 2, 0, "th", 12)(3, AdminRhComponent_Conditional_10_Conditional_18_td_3_Template, 2, 1, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(4, 11);
    \u0275\u0275template(5, AdminRhComponent_Conditional_10_Conditional_18_th_5_Template, 2, 0, "th", 12)(6, AdminRhComponent_Conditional_10_Conditional_18_td_6_Template, 2, 1, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(7, 14);
    \u0275\u0275template(8, AdminRhComponent_Conditional_10_Conditional_18_th_8_Template, 2, 0, "th", 12)(9, AdminRhComponent_Conditional_10_Conditional_18_td_9_Template, 2, 1, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(10, 27);
    \u0275\u0275template(11, AdminRhComponent_Conditional_10_Conditional_18_th_11_Template, 2, 0, "th", 12)(12, AdminRhComponent_Conditional_10_Conditional_18_td_12_Template, 2, 1, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(13, 28);
    \u0275\u0275template(14, AdminRhComponent_Conditional_10_Conditional_18_th_14_Template, 2, 0, "th", 12)(15, AdminRhComponent_Conditional_10_Conditional_18_td_15_Template, 2, 1, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(16, 29);
    \u0275\u0275template(17, AdminRhComponent_Conditional_10_Conditional_18_th_17_Template, 2, 0, "th", 12)(18, AdminRhComponent_Conditional_10_Conditional_18_td_18_Template, 2, 1, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(19, AdminRhComponent_Conditional_10_Conditional_18_tr_19_Template, 1, 0, "tr", 19)(20, AdminRhComponent_Conditional_10_Conditional_18_tr_20_Template, 1, 0, "tr", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("dataSource", ctx_r0.etudiants());
    \u0275\u0275advance(19);
    \u0275\u0275property("matHeaderRowDef", ctx_r0.etudiantCols);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r0.etudiantCols);
  }
}
function AdminRhComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-tab-group", 5)(1, "mat-tab");
    \u0275\u0275template(2, AdminRhComponent_Conditional_10_ng_template_2_Template, 3, 1, "ng-template", 7);
    \u0275\u0275elementStart(3, "mat-card", 8)(4, "mat-card-header")(5, "mat-card-title");
    \u0275\u0275text(6, "Formateurs, enseignants et tuteurs");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "mat-card-content");
    \u0275\u0275conditionalCreate(8, AdminRhComponent_Conditional_10_Conditional_8_Template, 2, 0, "p", 9)(9, AdminRhComponent_Conditional_10_Conditional_9_Template, 21, 3, "table", 10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "mat-tab");
    \u0275\u0275template(11, AdminRhComponent_Conditional_10_ng_template_11_Template, 3, 1, "ng-template", 7);
    \u0275\u0275elementStart(12, "mat-card", 8)(13, "mat-card-header")(14, "mat-card-title");
    \u0275\u0275text(15, "Dossiers des \xE9tudiants");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "mat-card-content");
    \u0275\u0275conditionalCreate(17, AdminRhComponent_Conditional_10_Conditional_17_Template, 2, 0, "p", 9)(18, AdminRhComponent_Conditional_10_Conditional_18_Template, 21, 3, "table", 10);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r0.formateurs().length === 0 ? 8 : 9);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx_r0.etudiants().length === 0 ? 17 : 18);
  }
}
var AdminRhComponent = class _AdminRhComponent {
  adminSvc = inject(AdminService);
  etudiantSvc = inject(EtudiantService);
  snackBar = inject(MatSnackBar);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  formateurs = signal([], ...ngDevMode ? [{ debugName: "formateurs" }] : []);
  etudiants = signal([], ...ngDevMode ? [{ debugName: "etudiants" }] : []);
  formateurCols = ["nom", "prenom", "email", "typeFormateur", "specialite", "grade"];
  etudiantCols = ["ine", "nom", "prenom", "promo", "anneeDebut", "anneeSortie"];
  ngOnInit() {
    forkJoin({
      formateurs: this.adminSvc.getFormateurs(),
      etudiants: this.etudiantSvc.findAll(0, 200)
    }).subscribe({
      next: ({ formateurs, etudiants }) => {
        this.formateurs.set(formateurs);
        this.etudiants.set(etudiants.content ?? []);
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open("Erreur chargement des dossiers RH", "Fermer", { duration: 4e3 });
        this.loading.set(false);
      }
    });
  }
  labelType(type) {
    const map = {
      ENSEIGNANT: "Enseignant",
      ENSEIGNANT_ASSOCIE: "Enseignant associ\xE9",
      TUTEUR: "Tuteur"
    };
    return type ? map[type] ?? type : "\u2014";
  }
  static \u0275fac = function AdminRhComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminRhComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminRhComponent, selectors: [["app-admin-rh"]], decls: 11, vars: 1, consts: [[1, "layout"], [1, "content"], [1, "page-header"], [1, "subtitle"], [1, "spinner-wrap"], ["animationDuration", "200ms"], ["diameter", "48"], ["mat-tab-label", ""], [1, "tab-card"], [1, "empty-state"], ["mat-table", "", 1, "full-width", 3, "dataSource"], ["matColumnDef", "nom"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "prenom"], ["matColumnDef", "email"], ["matColumnDef", "typeFormateur"], ["matColumnDef", "specialite"], ["matColumnDef", "grade"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", ""], ["mat-cell", ""], [1, "chip", "role-chip"], ["mat-header-row", ""], ["mat-row", ""], ["matColumnDef", "ine"], ["matColumnDef", "promo"], ["matColumnDef", "anneeDebut"], ["matColumnDef", "anneeSortie"]], template: function AdminRhComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-header");
      \u0275\u0275elementStart(1, "div", 0);
      \u0275\u0275element(2, "app-sidebar");
      \u0275\u0275elementStart(3, "main", 1)(4, "div", 2)(5, "h1");
      \u0275\u0275text(6, "Gestion des ressources humaines");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 3);
      \u0275\u0275text(8, "Dossiers du personnel enseignant et des \xE9tudiants");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(9, AdminRhComponent_Conditional_9_Template, 2, 0, "div", 4)(10, AdminRhComponent_Conditional_10_Template, 19, 2, "mat-tab-group", 5);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275conditional(ctx.loading() ? 9 : 10);
    }
  }, dependencies: [
    CommonModule,
    MatCardModule,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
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
    MatTabsModule,
    MatTabLabel,
    MatTab,
    MatTabGroup,
    MatIconModule,
    MatIcon,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    MatSnackBarModule,
    MatChipsModule,
    HeaderComponent,
    SidebarComponent
  ], styles: ["\n\n.layout[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: calc(100vh - 64px);\n}\n.content[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 24px;\n  background: #f5f5f5;\n}\n.page-header[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 24px;\n  font-weight: 600;\n}\n.subtitle[_ngcontent-%COMP%] {\n  color: #666;\n  margin: 4px 0 0;\n}\n.spinner-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 48px;\n}\n.tab-card[_ngcontent-%COMP%] {\n  margin-top: 16px;\n}\n.full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #999;\n  padding: 32px;\n}\n.chip[_ngcontent-%COMP%] {\n  padding: 2px 10px;\n  border-radius: 12px;\n  font-size: 12px;\n  font-weight: 500;\n}\n.role-chip[_ngcontent-%COMP%] {\n  background: #f3e5f5;\n  color: #6a1b9a;\n}\nmat-icon[_ngcontent-%COMP%] {\n  vertical-align: middle;\n}\n/*# sourceMappingURL=admin-rh.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminRhComponent, [{
    type: Component,
    args: [{ selector: "app-admin-rh", standalone: true, imports: [
      CommonModule,
      MatCardModule,
      MatTableModule,
      MatTabsModule,
      MatIconModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      MatChipsModule,
      HeaderComponent,
      SidebarComponent
    ], template: `<app-header></app-header>
<div class="layout">
  <app-sidebar></app-sidebar>

  <main class="content">
    <div class="page-header">
      <h1>Gestion des ressources humaines</h1>
      <p class="subtitle">Dossiers du personnel enseignant et des \xE9tudiants</p>
    </div>

    @if (loading()) {
      <div class="spinner-wrap">
        <mat-spinner diameter="48"></mat-spinner>
      </div>
    } @else {
      <mat-tab-group animationDuration="200ms">

        <!-- Onglet Personnel enseignant -->
        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon>school</mat-icon>&nbsp;Personnel ({{ formateurs().length }})
          </ng-template>

          <mat-card class="tab-card">
            <mat-card-header>
              <mat-card-title>Formateurs, enseignants et tuteurs</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              @if (formateurs().length === 0) {
                <p class="empty-state">Aucun formateur enregistr\xE9.</p>
              } @else {
                <table mat-table [dataSource]="formateurs()" class="full-width">
                  <ng-container matColumnDef="nom">
                    <th mat-header-cell *matHeaderCellDef>Nom</th>
                    <td mat-cell *matCellDef="let f">{{ f.nom }}</td>
                  </ng-container>
                  <ng-container matColumnDef="prenom">
                    <th mat-header-cell *matHeaderCellDef>Pr\xE9nom</th>
                    <td mat-cell *matCellDef="let f">{{ f.prenom }}</td>
                  </ng-container>
                  <ng-container matColumnDef="email">
                    <th mat-header-cell *matHeaderCellDef>Email</th>
                    <td mat-cell *matCellDef="let f">{{ f.email }}</td>
                  </ng-container>
                  <ng-container matColumnDef="typeFormateur">
                    <th mat-header-cell *matHeaderCellDef>Fonction</th>
                    <td mat-cell *matCellDef="let f">
                      <span class="chip role-chip">{{ labelType(f.typeFormateur) }}</span>
                    </td>
                  </ng-container>
                  <ng-container matColumnDef="specialite">
                    <th mat-header-cell *matHeaderCellDef>Sp\xE9cialit\xE9</th>
                    <td mat-cell *matCellDef="let f">{{ f.specialite ?? '\u2014' }}</td>
                  </ng-container>
                  <ng-container matColumnDef="grade">
                    <th mat-header-cell *matHeaderCellDef>Grade</th>
                    <td mat-cell *matCellDef="let f">{{ f.grade ?? '\u2014' }}</td>
                  </ng-container>
                  <tr mat-header-row *matHeaderRowDef="formateurCols"></tr>
                  <tr mat-row *matRowDef="let row; columns: formateurCols;"></tr>
                </table>
              }
            </mat-card-content>
          </mat-card>
        </mat-tab>

        <!-- Onglet \xC9tudiants -->
        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon>person</mat-icon>&nbsp;\xC9tudiants ({{ etudiants().length }})
          </ng-template>

          <mat-card class="tab-card">
            <mat-card-header>
              <mat-card-title>Dossiers des \xE9tudiants</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              @if (etudiants().length === 0) {
                <p class="empty-state">Aucun \xE9tudiant enregistr\xE9.</p>
              } @else {
                <table mat-table [dataSource]="etudiants()" class="full-width">
                  <ng-container matColumnDef="ine">
                    <th mat-header-cell *matHeaderCellDef>INE</th>
                    <td mat-cell *matCellDef="let e">{{ e.ine ?? '\u2014' }}</td>
                  </ng-container>
                  <ng-container matColumnDef="nom">
                    <th mat-header-cell *matHeaderCellDef>Nom</th>
                    <td mat-cell *matCellDef="let e">{{ e.nom }}</td>
                  </ng-container>
                  <ng-container matColumnDef="prenom">
                    <th mat-header-cell *matHeaderCellDef>Pr\xE9nom</th>
                    <td mat-cell *matCellDef="let e">{{ e.prenom }}</td>
                  </ng-container>
                  <ng-container matColumnDef="promo">
                    <th mat-header-cell *matHeaderCellDef>Promo</th>
                    <td mat-cell *matCellDef="let e">{{ e.promo ?? '\u2014' }}</td>
                  </ng-container>
                  <ng-container matColumnDef="anneeDebut">
                    <th mat-header-cell *matHeaderCellDef>Entr\xE9e</th>
                    <td mat-cell *matCellDef="let e">{{ e.anneeDebut ?? '\u2014' }}</td>
                  </ng-container>
                  <ng-container matColumnDef="anneeSortie">
                    <th mat-header-cell *matHeaderCellDef>Sortie</th>
                    <td mat-cell *matCellDef="let e">{{ e.anneeSortie ?? '\u2014' }}</td>
                  </ng-container>
                  <tr mat-header-row *matHeaderRowDef="etudiantCols"></tr>
                  <tr mat-row *matRowDef="let row; columns: etudiantCols;"></tr>
                </table>
              }
            </mat-card-content>
          </mat-card>
        </mat-tab>

      </mat-tab-group>
    }
  </main>
</div>

<style>
.layout { display: flex; min-height: calc(100vh - 64px); }
.content { flex: 1; padding: 24px; background: #f5f5f5; }
.page-header { margin-bottom: 24px; }
.page-header h1 { margin: 0; font-size: 24px; font-weight: 600; }
.subtitle { color: #666; margin: 4px 0 0; }
.spinner-wrap { display: flex; justify-content: center; padding: 48px; }
.tab-card { margin-top: 16px; }
.full-width { width: 100%; }
.empty-state { text-align: center; color: #999; padding: 32px; }
.chip { padding: 2px 10px; border-radius: 12px; font-size: 12px; font-weight: 500; }
.role-chip { background: #f3e5f5; color: #6a1b9a; }
mat-icon { vertical-align: middle; }
</style>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminRhComponent, { className: "AdminRhComponent", filePath: "src/app/features/admin/rh/admin-rh.component.ts", lineNumber: 28 });
})();
export {
  AdminRhComponent
};
//# sourceMappingURL=chunk-4MY4JR6H.js.map
