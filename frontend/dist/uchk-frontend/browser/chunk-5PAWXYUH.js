import "./chunk-JURKDGMK.js";
import {
  AdminService
} from "./chunk-N6LLSBJ4.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
  MatDialogTitle
} from "./chunk-4BRNKFWS.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-5SNDU27T.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-CCLWIYAC.js";
import {
  MatFormFieldModule
} from "./chunk-H42V6ZMZ.js";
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
  HeaderComponent,
  MatChipsModule,
  MatIcon,
  MatIconModule,
  SidebarComponent
} from "./chunk-YHFENR5F.js";
import "./chunk-KB2W7WHS.js";
import {
  AuthService,
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardModule,
  MatCardTitle,
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-Y4E7QZQL.js";
import {
  CommonModule,
  DefaultValueAccessor,
  FormsModule,
  MatButton,
  MatButtonModule,
  MatFormField,
  MatIconButton,
  MatLabel,
  MinValidator,
  NgControlStatus,
  NgModel,
  NumberValueAccessor,
  RequiredValidator
} from "./chunk-ZWWRNPE3.js";
import {
  Component,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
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
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-ROAZGC2F.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-WDMUDEB6.js";

// src/app/features/admin/budget/admin-budget-dialog.component.ts
var AdminBudgetDialogComponent = class _AdminBudgetDialogComponent {
  dialogRef = inject(MatDialogRef);
  data = inject(MAT_DIALOG_DATA);
  form = this.data.ligne ? __spreadValues({}, this.data.ligne) : { annee: this.data.annee, categorie: "", montantPrevisionnel: 0, montantRealise: 0, statut: "EN_COURS", noteOrientation: "" };
  submit() {
    this.dialogRef.close(__spreadProps(__spreadValues({}, this.form), { administrateur: { id: this.data.adminId } }));
  }
  static \u0275fac = function AdminBudgetDialogComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminBudgetDialogComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminBudgetDialogComponent, selectors: [["app-admin-budget-dialog"]], decls: 38, vars: 9, consts: [["mat-dialog-title", ""], ["appearance", "outline", 1, "full"], ["matInput", "", "type", "number", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "placeholder", "Ex : Fonctionnement p\xE9dagogique", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "number", "min", "0", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "number", "min", "0", 3, "ngModelChange", "ngModel"], [3, "ngModelChange", "ngModel"], ["value", "EN_COURS"], ["value", "REALISE"], ["value", "ANNULE"], ["matInput", "", "rows", "3", 3, "ngModelChange", "ngModel"], ["align", "end"], ["mat-button", "", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"]], template: function AdminBudgetDialogComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h2", 0);
      \u0275\u0275text(1);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "mat-dialog-content")(3, "mat-form-field", 1)(4, "mat-label");
      \u0275\u0275text(5, "Ann\xE9e");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "input", 2);
      \u0275\u0275twoWayListener("ngModelChange", function AdminBudgetDialogComponent_Template_input_ngModelChange_6_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.annee, $event) || (ctx.form.annee = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "mat-form-field", 1)(8, "mat-label");
      \u0275\u0275text(9, "Cat\xE9gorie");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "input", 3);
      \u0275\u0275twoWayListener("ngModelChange", function AdminBudgetDialogComponent_Template_input_ngModelChange_10_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.categorie, $event) || (ctx.form.categorie = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "mat-form-field", 1)(12, "mat-label");
      \u0275\u0275text(13, "Montant pr\xE9visionnel (FCFA)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "input", 4);
      \u0275\u0275twoWayListener("ngModelChange", function AdminBudgetDialogComponent_Template_input_ngModelChange_14_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.montantPrevisionnel, $event) || (ctx.form.montantPrevisionnel = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "mat-form-field", 1)(16, "mat-label");
      \u0275\u0275text(17, "Montant r\xE9alis\xE9 (FCFA)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "input", 5);
      \u0275\u0275twoWayListener("ngModelChange", function AdminBudgetDialogComponent_Template_input_ngModelChange_18_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.montantRealise, $event) || (ctx.form.montantRealise = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "mat-form-field", 1)(20, "mat-label");
      \u0275\u0275text(21, "Statut");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "mat-select", 6);
      \u0275\u0275twoWayListener("ngModelChange", function AdminBudgetDialogComponent_Template_mat_select_ngModelChange_22_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.statut, $event) || (ctx.form.statut = $event);
        return $event;
      });
      \u0275\u0275elementStart(23, "mat-option", 7);
      \u0275\u0275text(24, "En cours");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "mat-option", 8);
      \u0275\u0275text(26, "R\xE9alis\xE9");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "mat-option", 9);
      \u0275\u0275text(28, "Annul\xE9");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(29, "mat-form-field", 1)(30, "mat-label");
      \u0275\u0275text(31, "Note d'orientation");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "textarea", 10);
      \u0275\u0275twoWayListener("ngModelChange", function AdminBudgetDialogComponent_Template_textarea_ngModelChange_32_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.noteOrientation, $event) || (ctx.form.noteOrientation = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(33, "mat-dialog-actions", 11)(34, "button", 12);
      \u0275\u0275listener("click", function AdminBudgetDialogComponent_Template_button_click_34_listener() {
        return ctx.dialogRef.close();
      });
      \u0275\u0275text(35, "Annuler");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "button", 13);
      \u0275\u0275listener("click", function AdminBudgetDialogComponent_Template_button_click_36_listener() {
        return ctx.submit();
      });
      \u0275\u0275text(37);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.data.ligne ? "Modifier la ligne" : "Nouvelle ligne budg\xE9taire");
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.annee);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.categorie);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.montantPrevisionnel);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.montantRealise);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.statut);
      \u0275\u0275advance(10);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.noteOrientation);
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", !ctx.form.categorie || !ctx.form.annee || ctx.form.montantPrevisionnel == null);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.data.ligne ? "Enregistrer" : "Cr\xE9er", " ");
    }
  }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, RequiredValidator, MinValidator, NgModel, MatDialogModule, MatDialogTitle, MatDialogActions, MatDialogContent, MatFormFieldModule, MatFormField, MatLabel, MatInputModule, MatInput, MatSelectModule, MatSelect, MatOption, MatButtonModule, MatButton], styles: ["\n\n.full[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-bottom: 8px;\n}\nmat-dialog-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 460px;\n}\n/*# sourceMappingURL=admin-budget-dialog.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminBudgetDialogComponent, [{
    type: Component,
    args: [{
      selector: "app-admin-budget-dialog",
      standalone: true,
      imports: [
        CommonModule,
        FormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonModule
      ],
      template: `
    <h2 mat-dialog-title>{{ data.ligne ? 'Modifier la ligne' : 'Nouvelle ligne budg\xE9taire' }}</h2>
    <mat-dialog-content>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Ann\xE9e</mat-label>
        <input matInput type="number" [(ngModel)]="form.annee" required />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Cat\xE9gorie</mat-label>
        <input matInput [(ngModel)]="form.categorie" placeholder="Ex : Fonctionnement p\xE9dagogique" required />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Montant pr\xE9visionnel (FCFA)</mat-label>
        <input matInput type="number" [(ngModel)]="form.montantPrevisionnel" min="0" required />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Montant r\xE9alis\xE9 (FCFA)</mat-label>
        <input matInput type="number" [(ngModel)]="form.montantRealise" min="0" />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Statut</mat-label>
        <mat-select [(ngModel)]="form.statut">
          <mat-option value="EN_COURS">En cours</mat-option>
          <mat-option value="REALISE">R\xE9alis\xE9</mat-option>
          <mat-option value="ANNULE">Annul\xE9</mat-option>
        </mat-select>
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Note d'orientation</mat-label>
        <textarea matInput [(ngModel)]="form.noteOrientation" rows="3"></textarea>
      </mat-form-field>

    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Annuler</button>
      <button mat-flat-button color="primary"
              [disabled]="!form.categorie || !form.annee || form.montantPrevisionnel == null"
              (click)="submit()">
        {{ data.ligne ? 'Enregistrer' : 'Cr\xE9er' }}
      </button>
    </mat-dialog-actions>

    <style>
      .full { width: 100%; margin-bottom: 8px; }
      mat-dialog-content { display: flex; flex-direction: column; min-width: 460px; }
    </style>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminBudgetDialogComponent, { className: "AdminBudgetDialogComponent", filePath: "src/app/features/admin/budget/admin-budget-dialog.component.ts", lineNumber: 74 });
})();

// src/app/features/admin/budget/admin-budget.component.ts
function AdminBudgetComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "mat-spinner", 11);
    \u0275\u0275elementEnd();
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "mat-card", 15)(2, "mat-card-content")(3, "div", 16);
    \u0275\u0275text(4, "Total pr\xE9visionnel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 17);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "mat-card", 15)(8, "mat-card-content")(9, "div", 16);
    \u0275\u0275text(10, "Total r\xE9alis\xE9");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 18);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "mat-card", 15)(14, "mat-card-content")(15, "div", 16);
    \u0275\u0275text(16, "Taux d'ex\xE9cution");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 17);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", ctx_r0.fmt(ctx_r0.totalPrev()), " FCFA");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", ctx_r0.fmt(ctx_r0.totalReal()), " FCFA");
    \u0275\u0275advance(5);
    \u0275\u0275classProp("ok", ctx_r0.tauxExec() >= 80)("warn", ctx_r0.tauxExec() < 80);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.tauxExec(), " % ");
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Aucune ligne budg\xE9taire pour ", ctx_r0.annee(), ".");
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_9_th_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 32);
    \u0275\u0275text(1, "Cat\xE9gorie");
    \u0275\u0275elementEnd();
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_9_td_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(l_r2.categorie);
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_9_th_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 34);
    \u0275\u0275text(1, "Pr\xE9visionnel (FCFA)");
    \u0275\u0275elementEnd();
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_9_td_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.fmt(l_r3.montantPrevisionnel));
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_9_th_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 34);
    \u0275\u0275text(1, "R\xE9alis\xE9 (FCFA)");
    \u0275\u0275elementEnd();
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_9_td_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.fmt(l_r4.montantRealise));
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_9_th_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 34);
    \u0275\u0275text(1, "Taux");
    \u0275\u0275elementEnd();
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_9_td_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 35)(1, "span", 36);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275classProp("taux-ok", ctx_r0.taux(l_r5) >= 80)("taux-warn", ctx_r0.taux(l_r5) < 80);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.taux(l_r5), " % ");
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_9_th_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 32);
    \u0275\u0275text(1, "Statut");
    \u0275\u0275elementEnd();
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_9_td_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37)(1, "span", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.labelStatut(l_r6.statut));
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_9_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 32);
    \u0275\u0275text(1, "Actions");
    \u0275\u0275elementEnd();
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_9_td_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 37)(1, "button", 39);
    \u0275\u0275listener("click", function AdminBudgetComponent_Conditional_26_Conditional_9_td_18_Template_button_click_1_listener() {
      const l_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openEdit(l_r8));
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "button", 40);
    \u0275\u0275listener("click", function AdminBudgetComponent_Conditional_26_Conditional_9_td_18_Template_button_click_4_listener() {
      const l_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.delete(l_r8));
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "delete");
    \u0275\u0275elementEnd()()();
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_9_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 41);
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_9_tr_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 42);
  }
}
function AdminBudgetComponent_Conditional_26_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 14);
    \u0275\u0275elementContainerStart(1, 19);
    \u0275\u0275template(2, AdminBudgetComponent_Conditional_26_Conditional_9_th_2_Template, 2, 0, "th", 20)(3, AdminBudgetComponent_Conditional_26_Conditional_9_td_3_Template, 2, 1, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(4, 22);
    \u0275\u0275template(5, AdminBudgetComponent_Conditional_26_Conditional_9_th_5_Template, 2, 0, "th", 23)(6, AdminBudgetComponent_Conditional_26_Conditional_9_td_6_Template, 2, 1, "td", 24);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(7, 25);
    \u0275\u0275template(8, AdminBudgetComponent_Conditional_26_Conditional_9_th_8_Template, 2, 0, "th", 23)(9, AdminBudgetComponent_Conditional_26_Conditional_9_td_9_Template, 2, 1, "td", 24);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(10, 26);
    \u0275\u0275template(11, AdminBudgetComponent_Conditional_26_Conditional_9_th_11_Template, 2, 0, "th", 23)(12, AdminBudgetComponent_Conditional_26_Conditional_9_td_12_Template, 3, 5, "td", 24);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(13, 27);
    \u0275\u0275template(14, AdminBudgetComponent_Conditional_26_Conditional_9_th_14_Template, 2, 0, "th", 20)(15, AdminBudgetComponent_Conditional_26_Conditional_9_td_15_Template, 3, 1, "td", 28);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(16, 29);
    \u0275\u0275template(17, AdminBudgetComponent_Conditional_26_Conditional_9_th_17_Template, 2, 0, "th", 20)(18, AdminBudgetComponent_Conditional_26_Conditional_9_td_18_Template, 7, 0, "td", 28);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(19, AdminBudgetComponent_Conditional_26_Conditional_9_tr_19_Template, 1, 0, "tr", 30)(20, AdminBudgetComponent_Conditional_26_Conditional_9_tr_20_Template, 1, 0, "tr", 31);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("dataSource", ctx_r0.lignes());
    \u0275\u0275advance(19);
    \u0275\u0275property("matHeaderRowDef", ctx_r0.displayedCols);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r0.displayedCols);
  }
}
function AdminBudgetComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AdminBudgetComponent_Conditional_26_Conditional_0_Template, 19, 7, "div", 12);
    \u0275\u0275elementStart(1, "mat-card")(2, "mat-card-header")(3, "mat-card-title")(4, "mat-icon");
    \u0275\u0275text(5, "account_balance");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "mat-card-content");
    \u0275\u0275conditionalCreate(8, AdminBudgetComponent_Conditional_26_Conditional_8_Template, 2, 1, "p", 13)(9, AdminBudgetComponent_Conditional_26_Conditional_9_Template, 21, 3, "table", 14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.lignes().length > 0 ? 0 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" Lignes budg\xE9taires (", ctx_r0.lignes().length, ") ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.lignes().length === 0 ? 8 : 9);
  }
}
var AdminBudgetComponent = class _AdminBudgetComponent {
  adminService = inject(AdminService);
  authService = inject(AuthService);
  snackBar = inject(MatSnackBar);
  dialog = inject(MatDialog);
  lignes = signal([], ...ngDevMode ? [{ debugName: "lignes" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  annee = signal(2025, ...ngDevMode ? [{ debugName: "annee" }] : []);
  anneeInput = 2025;
  displayedCols = ["categorie", "previsionnel", "realise", "taux", "statut", "actions"];
  totalPrev = computed(() => this.lignes().reduce((s, l) => s + (l.montantPrevisionnel ?? 0), 0), ...ngDevMode ? [{ debugName: "totalPrev" }] : []);
  totalReal = computed(() => this.lignes().reduce((s, l) => s + (l.montantRealise ?? 0), 0), ...ngDevMode ? [{ debugName: "totalReal" }] : []);
  tauxExec = computed(() => this.totalPrev() > 0 ? Math.round(this.totalReal() / this.totalPrev() * 100) : 0, ...ngDevMode ? [{ debugName: "tauxExec" }] : []);
  get adminId() {
    return this.authService.getCurrentUser()?.id ?? 1;
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading.set(true);
    this.adminService.getBudgetByAnnee(this.annee()).subscribe({
      next: (data) => {
        this.lignes.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open("Erreur chargement budget", "Fermer", { duration: 3e3 });
        this.loading.set(false);
      }
    });
  }
  charger() {
    this.annee.set(this.anneeInput);
    this.load();
  }
  taux(ligne) {
    if (!ligne.montantPrevisionnel || ligne.montantPrevisionnel === 0)
      return 0;
    return Math.round((ligne.montantRealise ?? 0) / ligne.montantPrevisionnel * 100);
  }
  openCreate() {
    const ref = this.dialog.open(AdminBudgetDialogComponent, {
      width: "520px",
      data: { annee: this.annee(), adminId: this.adminId }
    });
    ref.afterClosed().subscribe((result) => {
      if (!result)
        return;
      this.adminService.createBudgetLigne(result).subscribe({
        next: () => {
          this.snackBar.open("Ligne cr\xE9\xE9e", "Fermer", { duration: 2e3 });
          this.load();
        },
        error: () => this.snackBar.open("Erreur cr\xE9ation", "Fermer", { duration: 3e3 })
      });
    });
  }
  openEdit(ligne) {
    const ref = this.dialog.open(AdminBudgetDialogComponent, {
      width: "520px",
      data: { ligne, annee: this.annee(), adminId: this.adminId }
    });
    ref.afterClosed().subscribe((result) => {
      if (!result)
        return;
      this.adminService.updateBudgetLigne(ligne.id, result).subscribe({
        next: () => {
          this.snackBar.open("Ligne mise \xE0 jour", "Fermer", { duration: 2e3 });
          this.load();
        },
        error: () => this.snackBar.open("Erreur modification", "Fermer", { duration: 3e3 })
      });
    });
  }
  delete(ligne) {
    if (!confirm(`Supprimer la ligne "${ligne.categorie}" ?`))
      return;
    this.adminService.deleteBudgetLigne(ligne.id).subscribe({
      next: () => {
        this.snackBar.open("Ligne supprim\xE9e", "Fermer", { duration: 2e3 });
        this.load();
      },
      error: () => this.snackBar.open("Erreur suppression", "Fermer", { duration: 3e3 })
    });
  }
  labelStatut(statut) {
    const map = { EN_COURS: "En cours", REALISE: "R\xE9alis\xE9", ANNULE: "Annul\xE9" };
    return statut ? map[statut] ?? statut : "\u2014";
  }
  fmt(n) {
    return n != null ? n.toLocaleString("fr-FR") : "\u2014";
  }
  static \u0275fac = function AdminBudgetComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminBudgetComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminBudgetComponent, selectors: [["app-admin-budget"]], decls: 27, vars: 3, consts: [[1, "layout"], [1, "content"], [1, "page-header"], [1, "subtitle"], ["mat-flat-button", "", "color", "primary", 3, "click"], [1, "filter-card"], [1, "filter-row"], ["appearance", "outline"], ["matInput", "", "type", "number", 3, "ngModelChange", "keyup.enter", "ngModel"], ["mat-stroked-button", "", "color", "primary", 3, "click"], [1, "spinner-wrap"], ["diameter", "48"], [1, "summary-grid"], [1, "empty-state"], ["mat-table", "", 1, "full-width", 3, "dataSource"], [1, "summary-card"], [1, "summary-label"], [1, "summary-value"], [1, "summary-value", "realise"], ["matColumnDef", "categorie"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", "class", "cat-cell", 4, "matCellDef"], ["matColumnDef", "previsionnel"], ["mat-header-cell", "", "class", "num-header", 4, "matHeaderCellDef"], ["mat-cell", "", "class", "num-cell", 4, "matCellDef"], ["matColumnDef", "realise"], ["matColumnDef", "taux"], ["matColumnDef", "statut"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "actions"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", ""], ["mat-cell", "", 1, "cat-cell"], ["mat-header-cell", "", 1, "num-header"], ["mat-cell", "", 1, "num-cell"], [1, "chip"], ["mat-cell", ""], [1, "chip", "statut-chip"], ["mat-icon-button", "", "color", "primary", "title", "Modifier", 3, "click"], ["mat-icon-button", "", "color", "warn", "title", "Supprimer", 3, "click"], ["mat-header-row", ""], ["mat-row", ""]], template: function AdminBudgetComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-header");
      \u0275\u0275elementStart(1, "div", 0);
      \u0275\u0275element(2, "app-sidebar");
      \u0275\u0275elementStart(3, "main", 1)(4, "div", 2)(5, "div")(6, "h1");
      \u0275\u0275text(7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 3);
      \u0275\u0275text(9, "Suivi des lignes budg\xE9taires de l'universit\xE9");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "button", 4);
      \u0275\u0275listener("click", function AdminBudgetComponent_Template_button_click_10_listener() {
        return ctx.openCreate();
      });
      \u0275\u0275elementStart(11, "mat-icon");
      \u0275\u0275text(12, "add");
      \u0275\u0275elementEnd();
      \u0275\u0275text(13, " Nouvelle ligne ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "mat-card", 5)(15, "mat-card-content")(16, "div", 6)(17, "mat-form-field", 7)(18, "mat-label");
      \u0275\u0275text(19, "Ann\xE9e");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function AdminBudgetComponent_Template_input_ngModelChange_20_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.anneeInput, $event) || (ctx.anneeInput = $event);
        return $event;
      });
      \u0275\u0275listener("keyup.enter", function AdminBudgetComponent_Template_input_keyup_enter_20_listener() {
        return ctx.charger();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "button", 9);
      \u0275\u0275listener("click", function AdminBudgetComponent_Template_button_click_21_listener() {
        return ctx.charger();
      });
      \u0275\u0275elementStart(22, "mat-icon");
      \u0275\u0275text(23, "search");
      \u0275\u0275elementEnd();
      \u0275\u0275text(24, " Charger ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275conditionalCreate(25, AdminBudgetComponent_Conditional_25_Template, 2, 0, "div", 10)(26, AdminBudgetComponent_Conditional_26_Template, 10, 3);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1("Budget ", ctx.annee());
      \u0275\u0275advance(13);
      \u0275\u0275twoWayProperty("ngModel", ctx.anneeInput);
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.loading() ? 25 : 26);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    DefaultValueAccessor,
    NumberValueAccessor,
    NgControlStatus,
    NgModel,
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
    MatButtonModule,
    MatButton,
    MatIconButton,
    MatIconModule,
    MatIcon,
    MatFormFieldModule,
    MatFormField,
    MatLabel,
    MatInputModule,
    MatInput,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    MatSnackBarModule,
    MatDialogModule,
    MatChipsModule,
    HeaderComponent,
    SidebarComponent
  ], styles: ["\n\n.layout[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: calc(100vh - 64px);\n}\n.content[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 24px;\n  background: #f5f5f5;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 24px;\n}\n.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 24px;\n  font-weight: 600;\n}\n.subtitle[_ngcontent-%COMP%] {\n  color: #666;\n  margin: 4px 0 0;\n}\n.filter-card[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.filter-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.filter-row[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  width: 160px;\n}\n.spinner-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 48px;\n}\n.summary-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n  margin-bottom: 16px;\n}\n.summary-card[_ngcontent-%COMP%]   mat-card-content[_ngcontent-%COMP%] {\n  padding: 16px !important;\n}\n.summary-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #888;\n  text-transform: uppercase;\n  font-weight: 600;\n  margin-bottom: 8px;\n}\n.summary-value[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 700;\n  color: #333;\n}\n.summary-value.realise[_ngcontent-%COMP%] {\n  color: #2e7d32;\n}\n.summary-value.ok[_ngcontent-%COMP%] {\n  color: #2e7d32;\n}\n.summary-value.warn[_ngcontent-%COMP%] {\n  color: #e65100;\n}\n.full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #999;\n  padding: 32px;\n}\n.cat-cell[_ngcontent-%COMP%] {\n  max-width: 260px;\n}\n.num-header[_ngcontent-%COMP%], \n.num-cell[_ngcontent-%COMP%] {\n  text-align: right !important;\n}\n.chip[_ngcontent-%COMP%] {\n  padding: 2px 10px;\n  border-radius: 12px;\n  font-size: 12px;\n  font-weight: 500;\n}\n.taux-ok[_ngcontent-%COMP%] {\n  background: #e8f5e9;\n  color: #2e7d32;\n}\n.taux-warn[_ngcontent-%COMP%] {\n  background: #fff3e0;\n  color: #e65100;\n}\n.statut-chip[_ngcontent-%COMP%] {\n  background: #f3e5f5;\n  color: #6a1b9a;\n}\n/*# sourceMappingURL=admin-budget.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminBudgetComponent, [{
    type: Component,
    args: [{ selector: "app-admin-budget", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatCardModule,
      MatTableModule,
      MatButtonModule,
      MatIconModule,
      MatFormFieldModule,
      MatInputModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      MatDialogModule,
      MatChipsModule,
      HeaderComponent,
      SidebarComponent
    ], template: `<app-header></app-header>
<div class="layout">
  <app-sidebar></app-sidebar>

  <main class="content">
    <div class="page-header">
      <div>
        <h1>Budget {{ annee() }}</h1>
        <p class="subtitle">Suivi des lignes budg\xE9taires de l'universit\xE9</p>
      </div>
      <button mat-flat-button color="primary" (click)="openCreate()">
        <mat-icon>add</mat-icon> Nouvelle ligne
      </button>
    </div>

    <!-- Filtre ann\xE9e -->
    <mat-card class="filter-card">
      <mat-card-content>
        <div class="filter-row">
          <mat-form-field appearance="outline">
            <mat-label>Ann\xE9e</mat-label>
            <input matInput type="number" [(ngModel)]="anneeInput" (keyup.enter)="charger()" />
          </mat-form-field>
          <button mat-stroked-button color="primary" (click)="charger()">
            <mat-icon>search</mat-icon> Charger
          </button>
        </div>
      </mat-card-content>
    </mat-card>

    @if (loading()) {
      <div class="spinner-wrap"><mat-spinner diameter="48"></mat-spinner></div>
    } @else {

      <!-- Cartes r\xE9sum\xE9 -->
      @if (lignes().length > 0) {
        <div class="summary-grid">
          <mat-card class="summary-card">
            <mat-card-content>
              <div class="summary-label">Total pr\xE9visionnel</div>
              <div class="summary-value">{{ fmt(totalPrev()) }} FCFA</div>
            </mat-card-content>
          </mat-card>
          <mat-card class="summary-card">
            <mat-card-content>
              <div class="summary-label">Total r\xE9alis\xE9</div>
              <div class="summary-value realise">{{ fmt(totalReal()) }} FCFA</div>
            </mat-card-content>
          </mat-card>
          <mat-card class="summary-card">
            <mat-card-content>
              <div class="summary-label">Taux d'ex\xE9cution</div>
              <div class="summary-value" [class.ok]="tauxExec() >= 80" [class.warn]="tauxExec() < 80">
                {{ tauxExec() }} %
              </div>
            </mat-card-content>
          </mat-card>
        </div>
      }

      <!-- Table -->
      <mat-card>
        <mat-card-header>
          <mat-card-title>
            <mat-icon>account_balance</mat-icon>
            Lignes budg\xE9taires ({{ lignes().length }})
          </mat-card-title>
        </mat-card-header>
        <mat-card-content>
          @if (lignes().length === 0) {
            <p class="empty-state">Aucune ligne budg\xE9taire pour {{ annee() }}.</p>
          } @else {
            <table mat-table [dataSource]="lignes()" class="full-width">

              <ng-container matColumnDef="categorie">
                <th mat-header-cell *matHeaderCellDef>Cat\xE9gorie</th>
                <td mat-cell *matCellDef="let l" class="cat-cell">{{ l.categorie }}</td>
              </ng-container>

              <ng-container matColumnDef="previsionnel">
                <th mat-header-cell *matHeaderCellDef class="num-header">Pr\xE9visionnel (FCFA)</th>
                <td mat-cell *matCellDef="let l" class="num-cell">{{ fmt(l.montantPrevisionnel) }}</td>
              </ng-container>

              <ng-container matColumnDef="realise">
                <th mat-header-cell *matHeaderCellDef class="num-header">R\xE9alis\xE9 (FCFA)</th>
                <td mat-cell *matCellDef="let l" class="num-cell">{{ fmt(l.montantRealise) }}</td>
              </ng-container>

              <ng-container matColumnDef="taux">
                <th mat-header-cell *matHeaderCellDef class="num-header">Taux</th>
                <td mat-cell *matCellDef="let l" class="num-cell">
                  <span class="chip" [class.taux-ok]="taux(l) >= 80" [class.taux-warn]="taux(l) < 80">
                    {{ taux(l) }} %
                  </span>
                </td>
              </ng-container>

              <ng-container matColumnDef="statut">
                <th mat-header-cell *matHeaderCellDef>Statut</th>
                <td mat-cell *matCellDef="let l">
                  <span class="chip statut-chip">{{ labelStatut(l.statut) }}</span>
                </td>
              </ng-container>

              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef>Actions</th>
                <td mat-cell *matCellDef="let l">
                  <button mat-icon-button color="primary" title="Modifier" (click)="openEdit(l)">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button mat-icon-button color="warn" title="Supprimer" (click)="delete(l)">
                    <mat-icon>delete</mat-icon>
                  </button>
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedCols"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedCols;"></tr>
            </table>
          }
        </mat-card-content>
      </mat-card>
    }
  </main>
</div>

<style>
.layout { display: flex; min-height: calc(100vh - 64px); }
.content { flex: 1; padding: 24px; background: #f5f5f5; }
.page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; }
.page-header h1 { margin: 0; font-size: 24px; font-weight: 600; }
.subtitle { color: #666; margin: 4px 0 0; }
.filter-card { margin-bottom: 16px; }
.filter-row { display: flex; align-items: center; gap: 16px; }
.filter-row mat-form-field { width: 160px; }
.spinner-wrap { display: flex; justify-content: center; padding: 48px; }
.summary-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 16px; }
.summary-card mat-card-content { padding: 16px !important; }
.summary-label { font-size: 12px; color: #888; text-transform: uppercase; font-weight: 600; margin-bottom: 8px; }
.summary-value { font-size: 22px; font-weight: 700; color: #333; }
.summary-value.realise { color: #2e7d32; }
.summary-value.ok { color: #2e7d32; }
.summary-value.warn { color: #e65100; }
.full-width { width: 100%; }
.empty-state { text-align: center; color: #999; padding: 32px; }
.cat-cell { max-width: 260px; }
.num-header, .num-cell { text-align: right !important; }
.chip { padding: 2px 10px; border-radius: 12px; font-size: 12px; font-weight: 500; }
.taux-ok { background: #e8f5e9; color: #2e7d32; }
.taux-warn { background: #fff3e0; color: #e65100; }
.statut-chip { background: #f3e5f5; color: #6a1b9a; }
</style>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminBudgetComponent, { className: "AdminBudgetComponent", filePath: "src/app/features/admin/budget/admin-budget.component.ts", lineNumber: 32 });
})();
export {
  AdminBudgetComponent
};
//# sourceMappingURL=chunk-5PAWXYUH.js.map
