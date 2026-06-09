import "./chunk-JURKDGMK.js";
import {
  FormationService
} from "./chunk-63WA65SN.js";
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
  DatePipe,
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
  RequiredValidator,
  Router
} from "./chunk-ZWWRNPE3.js";
import {
  Component,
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
  ɵɵinterpolate2,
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
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-ROAZGC2F.js";
import {
  __spreadValues
} from "./chunk-WDMUDEB6.js";

// src/app/features/formation/liste/formation-dialog.component.ts
var FormationDialogComponent = class _FormationDialogComponent {
  dialogRef = inject(MatDialogRef);
  data = inject(MAT_DIALOG_DATA);
  form = this.data.formation ? __spreadValues({}, this.data.formation) : { intitule: "", type: "", niveau: "", dateDebut: "", dateFin: "", nbFormesH: 0, nbFormesF: 0, montantFinancement: 0, typeFinancement: "ETAT" };
  submit() {
    this.dialogRef.close(this.form);
  }
  static \u0275fac = function FormationDialogComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormationDialogComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FormationDialogComponent, selectors: [["app-formation-dialog"]], decls: 72, vars: 12, consts: [["mat-dialog-title", ""], ["appearance", "outline", 1, "full"], ["matInput", "", "required", "", 3, "ngModelChange", "ngModel"], [1, "row2"], ["appearance", "outline"], [3, "ngModelChange", "ngModel"], ["value", "LICENCE"], ["value", "MASTER"], ["value", "DOCTORAT"], ["value", "BTS"], ["value", "FORMATION_CONTINUE"], ["value", "BAC+2"], ["value", "BAC+3"], ["value", "BAC+5"], ["value", "BAC+8"], ["matInput", "", "type", "date", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "number", "min", "0", 3, "ngModelChange", "ngModel"], ["value", "ETAT"], ["value", "PRIVE"], ["value", "MIXTE"], ["align", "end"], ["mat-button", "", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"]], template: function FormationDialogComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h2", 0);
      \u0275\u0275text(1);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "mat-dialog-content")(3, "mat-form-field", 1)(4, "mat-label");
      \u0275\u0275text(5, "Intitul\xE9");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "input", 2);
      \u0275\u0275twoWayListener("ngModelChange", function FormationDialogComponent_Template_input_ngModelChange_6_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.intitule, $event) || (ctx.form.intitule = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 3)(8, "mat-form-field", 4)(9, "mat-label");
      \u0275\u0275text(10, "Type");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "mat-select", 5);
      \u0275\u0275twoWayListener("ngModelChange", function FormationDialogComponent_Template_mat_select_ngModelChange_11_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.type, $event) || (ctx.form.type = $event);
        return $event;
      });
      \u0275\u0275elementStart(12, "mat-option", 6);
      \u0275\u0275text(13, "Licence");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "mat-option", 7);
      \u0275\u0275text(15, "Master");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "mat-option", 8);
      \u0275\u0275text(17, "Doctorat");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "mat-option", 9);
      \u0275\u0275text(19, "BTS");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "mat-option", 10);
      \u0275\u0275text(21, "Formation continue");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(22, "mat-form-field", 4)(23, "mat-label");
      \u0275\u0275text(24, "Niveau");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "mat-select", 5);
      \u0275\u0275twoWayListener("ngModelChange", function FormationDialogComponent_Template_mat_select_ngModelChange_25_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.niveau, $event) || (ctx.form.niveau = $event);
        return $event;
      });
      \u0275\u0275elementStart(26, "mat-option", 11);
      \u0275\u0275text(27, "BAC+2");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "mat-option", 12);
      \u0275\u0275text(29, "BAC+3");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "mat-option", 13);
      \u0275\u0275text(31, "BAC+5");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "mat-option", 14);
      \u0275\u0275text(33, "BAC+8");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(34, "div", 3)(35, "mat-form-field", 4)(36, "mat-label");
      \u0275\u0275text(37, "Date de d\xE9but");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "input", 15);
      \u0275\u0275twoWayListener("ngModelChange", function FormationDialogComponent_Template_input_ngModelChange_38_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.dateDebut, $event) || (ctx.form.dateDebut = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(39, "mat-form-field", 4)(40, "mat-label");
      \u0275\u0275text(41, "Date de fin");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "input", 15);
      \u0275\u0275twoWayListener("ngModelChange", function FormationDialogComponent_Template_input_ngModelChange_42_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.dateFin, $event) || (ctx.form.dateFin = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(43, "div", 3)(44, "mat-form-field", 4)(45, "mat-label");
      \u0275\u0275text(46, "Form\xE9s H");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "input", 16);
      \u0275\u0275twoWayListener("ngModelChange", function FormationDialogComponent_Template_input_ngModelChange_47_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.nbFormesH, $event) || (ctx.form.nbFormesH = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(48, "mat-form-field", 4)(49, "mat-label");
      \u0275\u0275text(50, "Form\xE9s F");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "input", 16);
      \u0275\u0275twoWayListener("ngModelChange", function FormationDialogComponent_Template_input_ngModelChange_51_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.nbFormesF, $event) || (ctx.form.nbFormesF = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(52, "div", 3)(53, "mat-form-field", 4)(54, "mat-label");
      \u0275\u0275text(55, "Financement (FCFA)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "input", 16);
      \u0275\u0275twoWayListener("ngModelChange", function FormationDialogComponent_Template_input_ngModelChange_56_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.montantFinancement, $event) || (ctx.form.montantFinancement = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(57, "mat-form-field", 4)(58, "mat-label");
      \u0275\u0275text(59, "Type de financement");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(60, "mat-select", 5);
      \u0275\u0275twoWayListener("ngModelChange", function FormationDialogComponent_Template_mat_select_ngModelChange_60_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.typeFinancement, $event) || (ctx.form.typeFinancement = $event);
        return $event;
      });
      \u0275\u0275elementStart(61, "mat-option", 17);
      \u0275\u0275text(62, "\xC9tat");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "mat-option", 18);
      \u0275\u0275text(64, "Priv\xE9");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(65, "mat-option", 19);
      \u0275\u0275text(66, "Mixte");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(67, "mat-dialog-actions", 20)(68, "button", 21);
      \u0275\u0275listener("click", function FormationDialogComponent_Template_button_click_68_listener() {
        return ctx.dialogRef.close();
      });
      \u0275\u0275text(69, "Annuler");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(70, "button", 22);
      \u0275\u0275listener("click", function FormationDialogComponent_Template_button_click_70_listener() {
        return ctx.submit();
      });
      \u0275\u0275text(71);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.data.formation ? "Modifier la formation" : "Nouvelle formation");
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.intitule);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.type);
      \u0275\u0275advance(14);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.niveau);
      \u0275\u0275advance(13);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.dateDebut);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.dateFin);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.nbFormesH);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.nbFormesF);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.montantFinancement);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.typeFinancement);
      \u0275\u0275advance(10);
      \u0275\u0275property("disabled", !ctx.form.intitule);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.data.formation ? "Enregistrer" : "Cr\xE9er", " ");
    }
  }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, RequiredValidator, MinValidator, NgModel, MatDialogModule, MatDialogTitle, MatDialogActions, MatDialogContent, MatFormFieldModule, MatFormField, MatLabel, MatInputModule, MatInput, MatSelectModule, MatSelect, MatOption, MatButtonModule, MatButton], styles: ["\n\nmat-dialog-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 520px;\n}\n.full[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-bottom: 8px;\n}\n.row2[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n  margin-bottom: 8px;\n}\n.row2[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n/*# sourceMappingURL=formation-dialog.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormationDialogComponent, [{
    type: Component,
    args: [{
      selector: "app-formation-dialog",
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
    <h2 mat-dialog-title>{{ data.formation ? 'Modifier la formation' : 'Nouvelle formation' }}</h2>
    <mat-dialog-content>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Intitul\xE9</mat-label>
        <input matInput [(ngModel)]="form.intitule" required />
      </mat-form-field>

      <div class="row2">
        <mat-form-field appearance="outline">
          <mat-label>Type</mat-label>
          <mat-select [(ngModel)]="form.type">
            <mat-option value="LICENCE">Licence</mat-option>
            <mat-option value="MASTER">Master</mat-option>
            <mat-option value="DOCTORAT">Doctorat</mat-option>
            <mat-option value="BTS">BTS</mat-option>
            <mat-option value="FORMATION_CONTINUE">Formation continue</mat-option>
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Niveau</mat-label>
          <mat-select [(ngModel)]="form.niveau">
            <mat-option value="BAC+2">BAC+2</mat-option>
            <mat-option value="BAC+3">BAC+3</mat-option>
            <mat-option value="BAC+5">BAC+5</mat-option>
            <mat-option value="BAC+8">BAC+8</mat-option>
          </mat-select>
        </mat-form-field>
      </div>

      <div class="row2">
        <mat-form-field appearance="outline">
          <mat-label>Date de d\xE9but</mat-label>
          <input matInput type="date" [(ngModel)]="form.dateDebut" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Date de fin</mat-label>
          <input matInput type="date" [(ngModel)]="form.dateFin" />
        </mat-form-field>
      </div>

      <div class="row2">
        <mat-form-field appearance="outline">
          <mat-label>Form\xE9s H</mat-label>
          <input matInput type="number" [(ngModel)]="form.nbFormesH" min="0" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Form\xE9s F</mat-label>
          <input matInput type="number" [(ngModel)]="form.nbFormesF" min="0" />
        </mat-form-field>
      </div>

      <div class="row2">
        <mat-form-field appearance="outline">
          <mat-label>Financement (FCFA)</mat-label>
          <input matInput type="number" [(ngModel)]="form.montantFinancement" min="0" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Type de financement</mat-label>
          <mat-select [(ngModel)]="form.typeFinancement">
            <mat-option value="ETAT">\xC9tat</mat-option>
            <mat-option value="PRIVE">Priv\xE9</mat-option>
            <mat-option value="MIXTE">Mixte</mat-option>
          </mat-select>
        </mat-form-field>
      </div>

    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Annuler</button>
      <button mat-flat-button color="primary"
              [disabled]="!form.intitule"
              (click)="submit()">
        {{ data.formation ? 'Enregistrer' : 'Cr\xE9er' }}
      </button>
    </mat-dialog-actions>

    <style>
      mat-dialog-content { display: flex; flex-direction: column; min-width: 520px; }
      .full { width: 100%; margin-bottom: 8px; }
      .row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 8px; }
      .row2 mat-form-field { width: 100%; }
    </style>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FormationDialogComponent, { className: "FormationDialogComponent", filePath: "src/app/features/formation/liste/formation-dialog.component.ts", lineNumber: 110 });
})();

// src/app/features/formation/liste/formation-liste.component.ts
function FormationListeComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "mat-spinner", 6);
    \u0275\u0275elementEnd();
  }
}
function FormationListeComponent_Conditional_15_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1, "Aucune formation enregistr\xE9e.");
    \u0275\u0275elementEnd();
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_th_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 22);
    \u0275\u0275text(1, "Intitul\xE9");
    \u0275\u0275elementEnd();
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_td_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(f_r1.intitule);
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_th_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 22);
    \u0275\u0275text(1, "Type");
    \u0275\u0275elementEnd();
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_td_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 24)(1, "span", 25);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r2.type ?? "\u2014");
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_th_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 22);
    \u0275\u0275text(1, "Niveau");
    \u0275\u0275elementEnd();
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_td_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(f_r3.niveau ?? "\u2014");
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_th_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 22);
    \u0275\u0275text(1, "D\xE9but");
    \u0275\u0275elementEnd();
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_td_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 24);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, f_r4.dateDebut, "dd/MM/yyyy"));
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_th_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 22);
    \u0275\u0275text(1, "Fin");
    \u0275\u0275elementEnd();
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_td_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 24);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, f_r5.dateFin, "dd/MM/yyyy"));
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 22);
    \u0275\u0275text(1, "Effectif");
    \u0275\u0275elementEnd();
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_td_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 24)(1, "span", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r6 = ctx.$implicit;
    const ctx_r6 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("title", \u0275\u0275interpolate2("H : ", f_r6.nbFormesH ?? 0, "  /  F : ", f_r6.nbFormesF ?? 0));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r6.effectif(f_r6), " ");
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_th_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 22);
    \u0275\u0275text(1, "Statut");
    \u0275\u0275elementEnd();
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_td_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 24)(1, "span", 27);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r8 = ctx.$implicit;
    const ctx_r6 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r6.isActive(f_r8))("closed", !ctx_r6.isActive(f_r8));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r6.isActive(f_r8) ? "En cours" : "Termin\xE9e", " ");
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_th_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 22);
    \u0275\u0275text(1, "Actions");
    \u0275\u0275elementEnd();
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_td_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 24)(1, "button", 28);
    \u0275\u0275listener("click", function FormationListeComponent_Conditional_15_Conditional_8_td_24_Template_button_click_1_listener() {
      const f_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r6 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r6.openDetail(f_r10));
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "visibility");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "button", 29);
    \u0275\u0275listener("click", function FormationListeComponent_Conditional_15_Conditional_8_td_24_Template_button_click_4_listener() {
      const f_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r6 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r6.openEdit(f_r10));
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 30);
    \u0275\u0275listener("click", function FormationListeComponent_Conditional_15_Conditional_8_td_24_Template_button_click_7_listener() {
      const f_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r6 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r6.delete(f_r10));
    });
    \u0275\u0275elementStart(8, "mat-icon");
    \u0275\u0275text(9, "delete");
    \u0275\u0275elementEnd()()();
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_tr_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 31);
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_tr_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 32);
  }
}
function FormationListeComponent_Conditional_15_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 8);
    \u0275\u0275elementContainerStart(1, 9);
    \u0275\u0275template(2, FormationListeComponent_Conditional_15_Conditional_8_th_2_Template, 2, 0, "th", 10)(3, FormationListeComponent_Conditional_15_Conditional_8_td_3_Template, 2, 1, "td", 11);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(4, 12);
    \u0275\u0275template(5, FormationListeComponent_Conditional_15_Conditional_8_th_5_Template, 2, 0, "th", 10)(6, FormationListeComponent_Conditional_15_Conditional_8_td_6_Template, 3, 1, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(7, 14);
    \u0275\u0275template(8, FormationListeComponent_Conditional_15_Conditional_8_th_8_Template, 2, 0, "th", 10)(9, FormationListeComponent_Conditional_15_Conditional_8_td_9_Template, 2, 1, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(10, 15);
    \u0275\u0275template(11, FormationListeComponent_Conditional_15_Conditional_8_th_11_Template, 2, 0, "th", 10)(12, FormationListeComponent_Conditional_15_Conditional_8_td_12_Template, 3, 4, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(13, 16);
    \u0275\u0275template(14, FormationListeComponent_Conditional_15_Conditional_8_th_14_Template, 2, 0, "th", 10)(15, FormationListeComponent_Conditional_15_Conditional_8_td_15_Template, 3, 4, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(16, 17);
    \u0275\u0275template(17, FormationListeComponent_Conditional_15_Conditional_8_th_17_Template, 2, 0, "th", 10)(18, FormationListeComponent_Conditional_15_Conditional_8_td_18_Template, 3, 4, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(19, 18);
    \u0275\u0275template(20, FormationListeComponent_Conditional_15_Conditional_8_th_20_Template, 2, 0, "th", 10)(21, FormationListeComponent_Conditional_15_Conditional_8_td_21_Template, 3, 5, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(22, 19);
    \u0275\u0275template(23, FormationListeComponent_Conditional_15_Conditional_8_th_23_Template, 2, 0, "th", 10)(24, FormationListeComponent_Conditional_15_Conditional_8_td_24_Template, 10, 0, "td", 13);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(25, FormationListeComponent_Conditional_15_Conditional_8_tr_25_Template, 1, 0, "tr", 20)(26, FormationListeComponent_Conditional_15_Conditional_8_tr_26_Template, 1, 0, "tr", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r6 = \u0275\u0275nextContext(2);
    \u0275\u0275property("dataSource", ctx_r6.formations());
    \u0275\u0275advance(25);
    \u0275\u0275property("matHeaderRowDef", ctx_r6.displayedCols);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r6.displayedCols);
  }
}
function FormationListeComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-card")(1, "mat-card-header")(2, "mat-card-title")(3, "mat-icon");
    \u0275\u0275text(4, "school");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "mat-card-content");
    \u0275\u0275conditionalCreate(7, FormationListeComponent_Conditional_15_Conditional_7_Template, 2, 0, "p", 7)(8, FormationListeComponent_Conditional_15_Conditional_8_Template, 27, 3, "table", 8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r6 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" Formations (", ctx_r6.formations().length, ") ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r6.formations().length === 0 ? 7 : 8);
  }
}
var FormationListeComponent = class _FormationListeComponent {
  formationService = inject(FormationService);
  snackBar = inject(MatSnackBar);
  dialog = inject(MatDialog);
  router = inject(Router);
  formations = signal([], ...ngDevMode ? [{ debugName: "formations" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  displayedCols = ["intitule", "type", "niveau", "dateDebut", "dateFin", "effectif", "statut", "actions"];
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading.set(true);
    this.formationService.findAll().subscribe({
      next: (data) => {
        this.formations.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open("Erreur chargement formations", "Fermer", { duration: 3e3 });
        this.loading.set(false);
      }
    });
  }
  openCreate() {
    const ref = this.dialog.open(FormationDialogComponent, { width: "580px", data: {} });
    ref.afterClosed().subscribe((result) => {
      if (!result)
        return;
      this.formationService.create(result).subscribe({
        next: () => {
          this.snackBar.open("Formation cr\xE9\xE9e", "Fermer", { duration: 2e3 });
          this.load();
        },
        error: () => this.snackBar.open("Erreur cr\xE9ation", "Fermer", { duration: 3e3 })
      });
    });
  }
  openEdit(f) {
    const ref = this.dialog.open(FormationDialogComponent, { width: "580px", data: { formation: f } });
    ref.afterClosed().subscribe((result) => {
      if (!result)
        return;
      this.formationService.update(f.id, result).subscribe({
        next: () => {
          this.snackBar.open("Formation mise \xE0 jour", "Fermer", { duration: 2e3 });
          this.load();
        },
        error: () => this.snackBar.open("Erreur modification", "Fermer", { duration: 3e3 })
      });
    });
  }
  openDetail(f) {
    this.router.navigate(["/formation/detail", f.id]);
  }
  delete(f) {
    if (!confirm(`Supprimer la formation "${f.intitule}" ?`))
      return;
    this.formationService.delete(f.id).subscribe({
      next: () => {
        this.snackBar.open("Formation supprim\xE9e", "Fermer", { duration: 2e3 });
        this.load();
      },
      error: () => this.snackBar.open("Erreur suppression", "Fermer", { duration: 3e3 })
    });
  }
  effectif(f) {
    return (f.nbFormesH ?? 0) + (f.nbFormesF ?? 0);
  }
  isActive(f) {
    if (!f.dateFin)
      return true;
    return new Date(f.dateFin) >= /* @__PURE__ */ new Date();
  }
  static \u0275fac = function FormationListeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormationListeComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FormationListeComponent, selectors: [["app-formation-liste"]], decls: 16, vars: 1, consts: [[1, "layout"], [1, "content"], [1, "page-header"], [1, "subtitle"], ["mat-flat-button", "", "color", "primary", 3, "click"], [1, "spinner-wrap"], ["diameter", "48"], [1, "empty-state"], ["mat-table", "", 1, "full-width", 3, "dataSource"], ["matColumnDef", "intitule"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", "class", "intitule-cell", 4, "matCellDef"], ["matColumnDef", "type"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "niveau"], ["matColumnDef", "dateDebut"], ["matColumnDef", "dateFin"], ["matColumnDef", "effectif"], ["matColumnDef", "statut"], ["matColumnDef", "actions"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", ""], ["mat-cell", "", 1, "intitule-cell"], ["mat-cell", ""], [1, "chip", "type-chip"], [3, "title"], [1, "chip"], ["mat-icon-button", "", "title", "Voir le d\xE9tail", 3, "click"], ["mat-icon-button", "", "color", "primary", "title", "Modifier", 3, "click"], ["mat-icon-button", "", "color", "warn", "title", "Supprimer", 3, "click"], ["mat-header-row", ""], ["mat-row", ""]], template: function FormationListeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-header");
      \u0275\u0275elementStart(1, "div", 0);
      \u0275\u0275element(2, "app-sidebar");
      \u0275\u0275elementStart(3, "main", 1)(4, "div", 2)(5, "div")(6, "h1");
      \u0275\u0275text(7, "Formations");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 3);
      \u0275\u0275text(9, "Gestion des formations et programmes de l'universit\xE9");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "button", 4);
      \u0275\u0275listener("click", function FormationListeComponent_Template_button_click_10_listener() {
        return ctx.openCreate();
      });
      \u0275\u0275elementStart(11, "mat-icon");
      \u0275\u0275text(12, "add");
      \u0275\u0275elementEnd();
      \u0275\u0275text(13, " Nouvelle formation ");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(14, FormationListeComponent_Conditional_14_Template, 2, 0, "div", 5)(15, FormationListeComponent_Conditional_15_Template, 9, 2, "mat-card");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(14);
      \u0275\u0275conditional(ctx.loading() ? 14 : 15);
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
    MatButtonModule,
    MatButton,
    MatIconButton,
    MatIconModule,
    MatIcon,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    MatSnackBarModule,
    MatDialogModule,
    MatChipsModule,
    HeaderComponent,
    SidebarComponent,
    DatePipe
  ], styles: ["\n\n.layout[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: calc(100vh - 64px);\n}\n.content[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 24px;\n  background: #f5f5f5;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 24px;\n}\n.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 24px;\n  font-weight: 600;\n}\n.subtitle[_ngcontent-%COMP%] {\n  color: #666;\n  margin: 4px 0 0;\n}\n.spinner-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 48px;\n}\n.full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #999;\n  padding: 32px;\n}\n.intitule-cell[_ngcontent-%COMP%] {\n  max-width: 300px;\n  font-weight: 500;\n}\n.chip[_ngcontent-%COMP%] {\n  padding: 2px 10px;\n  border-radius: 12px;\n  font-size: 12px;\n  font-weight: 500;\n}\n.type-chip[_ngcontent-%COMP%] {\n  background: #e3f2fd;\n  color: #1565c0;\n}\n.active[_ngcontent-%COMP%] {\n  background: #e8f5e9;\n  color: #2e7d32;\n}\n.closed[_ngcontent-%COMP%] {\n  background: #fce4ec;\n  color: #c62828;\n}\n/*# sourceMappingURL=formation-liste.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormationListeComponent, [{
    type: Component,
    args: [{ selector: "app-formation-liste", standalone: true, imports: [
      CommonModule,
      MatCardModule,
      MatTableModule,
      MatButtonModule,
      MatIconModule,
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
        <h1>Formations</h1>
        <p class="subtitle">Gestion des formations et programmes de l'universit\xE9</p>
      </div>
      <button mat-flat-button color="primary" (click)="openCreate()">
        <mat-icon>add</mat-icon> Nouvelle formation
      </button>
    </div>

    @if (loading()) {
      <div class="spinner-wrap"><mat-spinner diameter="48"></mat-spinner></div>
    } @else {
      <mat-card>
        <mat-card-header>
          <mat-card-title>
            <mat-icon>school</mat-icon>
            Formations ({{ formations().length }})
          </mat-card-title>
        </mat-card-header>
        <mat-card-content>
          @if (formations().length === 0) {
            <p class="empty-state">Aucune formation enregistr\xE9e.</p>
          } @else {
            <table mat-table [dataSource]="formations()" class="full-width">

              <ng-container matColumnDef="intitule">
                <th mat-header-cell *matHeaderCellDef>Intitul\xE9</th>
                <td mat-cell *matCellDef="let f" class="intitule-cell">{{ f.intitule }}</td>
              </ng-container>

              <ng-container matColumnDef="type">
                <th mat-header-cell *matHeaderCellDef>Type</th>
                <td mat-cell *matCellDef="let f">
                  <span class="chip type-chip">{{ f.type ?? '\u2014' }}</span>
                </td>
              </ng-container>

              <ng-container matColumnDef="niveau">
                <th mat-header-cell *matHeaderCellDef>Niveau</th>
                <td mat-cell *matCellDef="let f">{{ f.niveau ?? '\u2014' }}</td>
              </ng-container>

              <ng-container matColumnDef="dateDebut">
                <th mat-header-cell *matHeaderCellDef>D\xE9but</th>
                <td mat-cell *matCellDef="let f">{{ f.dateDebut | date:'dd/MM/yyyy' }}</td>
              </ng-container>

              <ng-container matColumnDef="dateFin">
                <th mat-header-cell *matHeaderCellDef>Fin</th>
                <td mat-cell *matCellDef="let f">{{ f.dateFin | date:'dd/MM/yyyy' }}</td>
              </ng-container>

              <ng-container matColumnDef="effectif">
                <th mat-header-cell *matHeaderCellDef>Effectif</th>
                <td mat-cell *matCellDef="let f">
                  <span title="H : {{ f.nbFormesH ?? 0 }}  /  F : {{ f.nbFormesF ?? 0 }}">
                    {{ effectif(f) }}
                  </span>
                </td>
              </ng-container>

              <ng-container matColumnDef="statut">
                <th mat-header-cell *matHeaderCellDef>Statut</th>
                <td mat-cell *matCellDef="let f">
                  <span class="chip" [class.active]="isActive(f)" [class.closed]="!isActive(f)">
                    {{ isActive(f) ? 'En cours' : 'Termin\xE9e' }}
                  </span>
                </td>
              </ng-container>

              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef>Actions</th>
                <td mat-cell *matCellDef="let f">
                  <button mat-icon-button title="Voir le d\xE9tail" (click)="openDetail(f)">
                    <mat-icon>visibility</mat-icon>
                  </button>
                  <button mat-icon-button color="primary" title="Modifier" (click)="openEdit(f)">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button mat-icon-button color="warn" title="Supprimer" (click)="delete(f)">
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
.spinner-wrap { display: flex; justify-content: center; padding: 48px; }
.full-width { width: 100%; }
.empty-state { text-align: center; color: #999; padding: 32px; }
.intitule-cell { max-width: 300px; font-weight: 500; }
.chip { padding: 2px 10px; border-radius: 12px; font-size: 12px; font-weight: 500; }
.type-chip { background: #e3f2fd; color: #1565c0; }
.active { background: #e8f5e9; color: #2e7d32; }
.closed { background: #fce4ec; color: #c62828; }
</style>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FormationListeComponent, { className: "FormationListeComponent", filePath: "src/app/features/formation/liste/formation-liste.component.ts", lineNumber: 29 });
})();
export {
  FormationListeComponent
};
//# sourceMappingURL=chunk-UTTCRUGD.js.map
