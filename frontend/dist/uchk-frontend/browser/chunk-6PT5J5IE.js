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
  NgControlStatus,
  NgModel,
  RequiredValidator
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

// src/app/features/admin/courrier/admin-courrier-dialog.component.ts
var AdminCourrierDialogComponent = class _AdminCourrierDialogComponent {
  dialogRef = inject(MatDialogRef);
  data = inject(MAT_DIALOG_DATA);
  form = this.data.courrier ? __spreadValues({}, this.data.courrier) : { sens: void 0, objet: "", numeroEnregistrement: "", expediteur: "", destinataire: "", dateCourrier: "", statut: "EN_ATTENTE" };
  submit() {
    this.dialogRef.close(this.form);
  }
  static \u0275fac = function AdminCourrierDialogComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminCourrierDialogComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminCourrierDialogComponent, selectors: [["app-admin-courrier-dialog"]], decls: 48, vars: 10, consts: [["mat-dialog-title", ""], ["appearance", "outline", 1, "full"], ["required", "", 3, "ngModelChange", "ngModel"], ["value", "ARRIVE"], ["value", "DEPART"], ["matInput", "", "placeholder", "Ex : ARR-2026-001", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "rows", "3", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "date", 3, "ngModelChange", "ngModel"], [3, "ngModelChange", "ngModel"], ["value", "EN_ATTENTE"], ["value", "TRAITE"], ["value", "ENVOYE"], ["value", "ARCHIVE"], ["align", "end"], ["mat-button", "", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"]], template: function AdminCourrierDialogComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h2", 0);
      \u0275\u0275text(1);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "mat-dialog-content")(3, "mat-form-field", 1)(4, "mat-label");
      \u0275\u0275text(5, "Sens");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "mat-select", 2);
      \u0275\u0275twoWayListener("ngModelChange", function AdminCourrierDialogComponent_Template_mat_select_ngModelChange_6_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.sens, $event) || (ctx.form.sens = $event);
        return $event;
      });
      \u0275\u0275elementStart(7, "mat-option", 3);
      \u0275\u0275text(8, "Arriv\xE9e");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "mat-option", 4);
      \u0275\u0275text(10, "D\xE9part");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "mat-form-field", 1)(12, "mat-label");
      \u0275\u0275text(13, "Num\xE9ro d'enregistrement");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "input", 5);
      \u0275\u0275twoWayListener("ngModelChange", function AdminCourrierDialogComponent_Template_input_ngModelChange_14_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.numeroEnregistrement, $event) || (ctx.form.numeroEnregistrement = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "mat-form-field", 1)(16, "mat-label");
      \u0275\u0275text(17, "Objet");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "textarea", 6);
      \u0275\u0275twoWayListener("ngModelChange", function AdminCourrierDialogComponent_Template_textarea_ngModelChange_18_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.objet, $event) || (ctx.form.objet = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "mat-form-field", 1)(20, "mat-label");
      \u0275\u0275text(21, "Exp\xE9diteur");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "input", 7);
      \u0275\u0275twoWayListener("ngModelChange", function AdminCourrierDialogComponent_Template_input_ngModelChange_22_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.expediteur, $event) || (ctx.form.expediteur = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "mat-form-field", 1)(24, "mat-label");
      \u0275\u0275text(25, "Destinataire");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "input", 7);
      \u0275\u0275twoWayListener("ngModelChange", function AdminCourrierDialogComponent_Template_input_ngModelChange_26_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.destinataire, $event) || (ctx.form.destinataire = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "mat-form-field", 1)(28, "mat-label");
      \u0275\u0275text(29, "Date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function AdminCourrierDialogComponent_Template_input_ngModelChange_30_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.dateCourrier, $event) || (ctx.form.dateCourrier = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "mat-form-field", 1)(32, "mat-label");
      \u0275\u0275text(33, "Statut");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "mat-select", 9);
      \u0275\u0275twoWayListener("ngModelChange", function AdminCourrierDialogComponent_Template_mat_select_ngModelChange_34_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.statut, $event) || (ctx.form.statut = $event);
        return $event;
      });
      \u0275\u0275elementStart(35, "mat-option", 10);
      \u0275\u0275text(36, "En attente");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "mat-option", 11);
      \u0275\u0275text(38, "Trait\xE9");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "mat-option", 12);
      \u0275\u0275text(40, "Envoy\xE9");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "mat-option", 13);
      \u0275\u0275text(42, "Archiv\xE9");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(43, "mat-dialog-actions", 14)(44, "button", 15);
      \u0275\u0275listener("click", function AdminCourrierDialogComponent_Template_button_click_44_listener() {
        return ctx.dialogRef.close();
      });
      \u0275\u0275text(45, "Annuler");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "button", 16);
      \u0275\u0275listener("click", function AdminCourrierDialogComponent_Template_button_click_46_listener() {
        return ctx.submit();
      });
      \u0275\u0275text(47);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.data.courrier ? "Modifier le courrier" : "Nouveau courrier");
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.sens);
      \u0275\u0275advance(8);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.numeroEnregistrement);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.objet);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.expediteur);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.destinataire);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.dateCourrier);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.statut);
      \u0275\u0275advance(12);
      \u0275\u0275property("disabled", !ctx.form.sens || !ctx.form.objet || !ctx.form.numeroEnregistrement);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.data.courrier ? "Enregistrer" : "Cr\xE9er", " ");
    }
  }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, RequiredValidator, NgModel, MatDialogModule, MatDialogTitle, MatDialogActions, MatDialogContent, MatFormFieldModule, MatFormField, MatLabel, MatInputModule, MatInput, MatSelectModule, MatSelect, MatOption, MatButtonModule, MatButton], styles: ["\n\n.full[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-bottom: 8px;\n}\nmat-dialog-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 480px;\n}\n/*# sourceMappingURL=admin-courrier-dialog.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminCourrierDialogComponent, [{
    type: Component,
    args: [{
      selector: "app-admin-courrier-dialog",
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
    <h2 mat-dialog-title>{{ data.courrier ? 'Modifier le courrier' : 'Nouveau courrier' }}</h2>
    <mat-dialog-content>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Sens</mat-label>
        <mat-select [(ngModel)]="form.sens" required>
          <mat-option value="ARRIVE">Arriv\xE9e</mat-option>
          <mat-option value="DEPART">D\xE9part</mat-option>
        </mat-select>
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Num\xE9ro d'enregistrement</mat-label>
        <input matInput [(ngModel)]="form.numeroEnregistrement" placeholder="Ex : ARR-2026-001" required />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Objet</mat-label>
        <textarea matInput [(ngModel)]="form.objet" rows="3" required></textarea>
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Exp\xE9diteur</mat-label>
        <input matInput [(ngModel)]="form.expediteur" />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Destinataire</mat-label>
        <input matInput [(ngModel)]="form.destinataire" />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Date</mat-label>
        <input matInput [(ngModel)]="form.dateCourrier" type="date" />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Statut</mat-label>
        <mat-select [(ngModel)]="form.statut">
          <mat-option value="EN_ATTENTE">En attente</mat-option>
          <mat-option value="TRAITE">Trait\xE9</mat-option>
          <mat-option value="ENVOYE">Envoy\xE9</mat-option>
          <mat-option value="ARCHIVE">Archiv\xE9</mat-option>
        </mat-select>
      </mat-form-field>

    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Annuler</button>
      <button mat-flat-button color="primary"
              [disabled]="!form.sens || !form.objet || !form.numeroEnregistrement"
              (click)="submit()">
        {{ data.courrier ? 'Enregistrer' : 'Cr\xE9er' }}
      </button>
    </mat-dialog-actions>

    <style>
      .full { width: 100%; margin-bottom: 8px; }
      mat-dialog-content { display: flex; flex-direction: column; min-width: 480px; }
    </style>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminCourrierDialogComponent, { className: "AdminCourrierDialogComponent", filePath: "src/app/features/admin/courrier/admin-courrier-dialog.component.ts", lineNumber: 83 });
})();

// src/app/features/admin/courrier/admin-courrier-detail.component.ts
var AdminCourrierDetailComponent = class _AdminCourrierDetailComponent {
  dialogRef = inject(MatDialogRef);
  c = inject(MAT_DIALOG_DATA);
  static \u0275fac = function AdminCourrierDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminCourrierDetailComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminCourrierDetailComponent, selectors: [["app-admin-courrier-detail"]], decls: 45, vars: 14, consts: [["mat-dialog-title", ""], [2, "vertical-align", "middle", "margin-right", "8px"], [1, "grid"], [1, "field"], [1, "label"], [1, "chip"], [1, "field", "full"], ["align", "end"], ["mat-flat-button", "", 3, "click"]], template: function AdminCourrierDetailComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h2", 0)(1, "mat-icon", 1);
      \u0275\u0275text(2, "mail");
      \u0275\u0275elementEnd();
      \u0275\u0275text(3, " D\xE9tail du courrier ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "mat-dialog-content")(5, "div", 2)(6, "div", 3)(7, "span", 4);
      \u0275\u0275text(8, "N\xB0 enregistrement");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "span");
      \u0275\u0275text(10);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "div", 3)(12, "span", 4);
      \u0275\u0275text(13, "Sens");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "span", 5);
      \u0275\u0275text(15);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "div", 6)(17, "span", 4);
      \u0275\u0275text(18, "Objet");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "span");
      \u0275\u0275text(20);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "div", 3)(22, "span", 4);
      \u0275\u0275text(23, "Exp\xE9diteur");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "span");
      \u0275\u0275text(25);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(26, "div", 3)(27, "span", 4);
      \u0275\u0275text(28, "Destinataire");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "span");
      \u0275\u0275text(30);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "div", 3)(32, "span", 4);
      \u0275\u0275text(33, "Date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "span");
      \u0275\u0275text(35);
      \u0275\u0275pipe(36, "date");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(37, "div", 3)(38, "span", 4);
      \u0275\u0275text(39, "Statut");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "span");
      \u0275\u0275text(41);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(42, "mat-dialog-actions", 7)(43, "button", 8);
      \u0275\u0275listener("click", function AdminCourrierDetailComponent_Template_button_click_43_listener() {
        return ctx.dialogRef.close();
      });
      \u0275\u0275text(44, "Fermer");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.c.numeroEnregistrement ?? "\u2014");
      \u0275\u0275advance(4);
      \u0275\u0275classProp("arrive", ctx.c.sens === "ARRIVE")("depart", ctx.c.sens === "DEPART");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.c.sens === "ARRIVE" ? "Arriv\xE9e" : "D\xE9part", " ");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.c.objet);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.c.expediteur ?? "\u2014");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.c.destinataire ?? "\u2014");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(36, 11, ctx.c.dateCourrier, "dd/MM/yyyy"));
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.c.statut ?? "\u2014");
    }
  }, dependencies: [CommonModule, MatDialogModule, MatDialogTitle, MatDialogActions, MatDialogContent, MatButtonModule, MatButton, MatIconModule, MatIcon, MatChipsModule, DatePipe], styles: ["\n\n.grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n  min-width: 480px;\n}\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.full[_ngcontent-%COMP%] {\n  grid-column: 1 / -1;\n}\n.label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: #888;\n  text-transform: uppercase;\n}\n.chip[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2px 10px;\n  border-radius: 12px;\n  font-size: 12px;\n  font-weight: 500;\n}\n.arrive[_ngcontent-%COMP%] {\n  background: #e3f2fd;\n  color: #1565c0;\n}\n.depart[_ngcontent-%COMP%] {\n  background: #fce4ec;\n  color: #c62828;\n}\n/*# sourceMappingURL=admin-courrier-detail.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminCourrierDetailComponent, [{
    type: Component,
    args: [{
      selector: "app-admin-courrier-detail",
      standalone: true,
      imports: [CommonModule, DatePipe, MatDialogModule, MatButtonModule, MatIconModule, MatChipsModule],
      template: `
    <h2 mat-dialog-title>
      <mat-icon style="vertical-align:middle;margin-right:8px">mail</mat-icon>
      D\xE9tail du courrier
    </h2>
    <mat-dialog-content>
      <div class="grid">
        <div class="field"><span class="label">N\xB0 enregistrement</span><span>{{ c.numeroEnregistrement ?? '\u2014' }}</span></div>
        <div class="field"><span class="label">Sens</span>
          <span class="chip" [class.arrive]="c.sens==='ARRIVE'" [class.depart]="c.sens==='DEPART'">
            {{ c.sens === 'ARRIVE' ? 'Arriv\xE9e' : 'D\xE9part' }}
          </span>
        </div>
        <div class="field full"><span class="label">Objet</span><span>{{ c.objet }}</span></div>
        <div class="field"><span class="label">Exp\xE9diteur</span><span>{{ c.expediteur ?? '\u2014' }}</span></div>
        <div class="field"><span class="label">Destinataire</span><span>{{ c.destinataire ?? '\u2014' }}</span></div>
        <div class="field"><span class="label">Date</span><span>{{ c.dateCourrier | date:'dd/MM/yyyy' }}</span></div>
        <div class="field"><span class="label">Statut</span><span>{{ c.statut ?? '\u2014' }}</span></div>
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-flat-button (click)="dialogRef.close()">Fermer</button>
    </mat-dialog-actions>

    <style>
      .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; min-width: 480px; }
      .field { display: flex; flex-direction: column; gap: 4px; }
      .full { grid-column: 1 / -1; }
      .label { font-size: 11px; font-weight: 600; color: #888; text-transform: uppercase; }
      .chip { display: inline-block; padding: 2px 10px; border-radius: 12px; font-size: 12px; font-weight: 500; }
      .arrive { background: #e3f2fd; color: #1565c0; }
      .depart { background: #fce4ec; color: #c62828; }
    </style>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminCourrierDetailComponent, { className: "AdminCourrierDetailComponent", filePath: "src/app/features/admin/courrier/admin-courrier-detail.component.ts", lineNumber: 48 });
})();

// src/app/features/admin/courrier/admin-courrier.component.ts
function AdminCourrierComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275element(1, "mat-spinner", 12);
    \u0275\u0275elementEnd();
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1, "Aucun courrier trouv\xE9.");
    \u0275\u0275elementEnd();
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_th_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 28);
    \u0275\u0275text(1, "N\xB0");
    \u0275\u0275elementEnd();
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_td_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r1.numeroEnregistrement ?? "\u2014");
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_th_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 28);
    \u0275\u0275text(1, "Sens");
    \u0275\u0275elementEnd();
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_td_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 29)(1, "span", 30);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275classProp("arrive", c_r2.sens === "ARRIVE")("depart", c_r2.sens === "DEPART");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", c_r2.sens === "ARRIVE" ? "Arriv\xE9e" : "D\xE9part", " ");
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_th_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 28);
    \u0275\u0275text(1, "Objet");
    \u0275\u0275elementEnd();
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_td_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r3.objet);
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_th_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 28);
    \u0275\u0275text(1, "Exp\xE9diteur");
    \u0275\u0275elementEnd();
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_td_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r4.expediteur ?? "\u2014");
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_th_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 28);
    \u0275\u0275text(1, "Destinataire");
    \u0275\u0275elementEnd();
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_td_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r5.destinataire ?? "\u2014");
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 28);
    \u0275\u0275text(1, "Date");
    \u0275\u0275elementEnd();
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_td_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, c_r6.dateCourrier, "dd/MM/yyyy"));
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_th_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 28);
    \u0275\u0275text(1, "Statut");
    \u0275\u0275elementEnd();
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_td_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 29)(1, "span", 32);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r7 = ctx.$implicit;
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r7.labelStatut(c_r7.statut));
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_th_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 28);
    \u0275\u0275text(1, "Actions");
    \u0275\u0275elementEnd();
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_td_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 29)(1, "button", 33);
    \u0275\u0275listener("click", function AdminCourrierComponent_Conditional_27_Conditional_8_td_24_Template_button_click_1_listener() {
      const c_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.openDetail(c_r10));
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "visibility");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "button", 34);
    \u0275\u0275listener("click", function AdminCourrierComponent_Conditional_27_Conditional_8_td_24_Template_button_click_4_listener() {
      const c_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.openEdit(c_r10));
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 35);
    \u0275\u0275listener("click", function AdminCourrierComponent_Conditional_27_Conditional_8_td_24_Template_button_click_7_listener() {
      const c_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.delete(c_r10));
    });
    \u0275\u0275elementStart(8, "mat-icon");
    \u0275\u0275text(9, "delete");
    \u0275\u0275elementEnd()()();
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_tr_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 36);
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_tr_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 37);
  }
}
function AdminCourrierComponent_Conditional_27_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 14);
    \u0275\u0275elementContainerStart(1, 15);
    \u0275\u0275template(2, AdminCourrierComponent_Conditional_27_Conditional_8_th_2_Template, 2, 0, "th", 16)(3, AdminCourrierComponent_Conditional_27_Conditional_8_td_3_Template, 2, 1, "td", 17);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(4, 18);
    \u0275\u0275template(5, AdminCourrierComponent_Conditional_27_Conditional_8_th_5_Template, 2, 0, "th", 16)(6, AdminCourrierComponent_Conditional_27_Conditional_8_td_6_Template, 3, 5, "td", 17);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(7, 19);
    \u0275\u0275template(8, AdminCourrierComponent_Conditional_27_Conditional_8_th_8_Template, 2, 0, "th", 16)(9, AdminCourrierComponent_Conditional_27_Conditional_8_td_9_Template, 2, 1, "td", 20);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(10, 21);
    \u0275\u0275template(11, AdminCourrierComponent_Conditional_27_Conditional_8_th_11_Template, 2, 0, "th", 16)(12, AdminCourrierComponent_Conditional_27_Conditional_8_td_12_Template, 2, 1, "td", 17);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(13, 22);
    \u0275\u0275template(14, AdminCourrierComponent_Conditional_27_Conditional_8_th_14_Template, 2, 0, "th", 16)(15, AdminCourrierComponent_Conditional_27_Conditional_8_td_15_Template, 2, 1, "td", 17);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(16, 23);
    \u0275\u0275template(17, AdminCourrierComponent_Conditional_27_Conditional_8_th_17_Template, 2, 0, "th", 16)(18, AdminCourrierComponent_Conditional_27_Conditional_8_td_18_Template, 3, 4, "td", 17);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(19, 24);
    \u0275\u0275template(20, AdminCourrierComponent_Conditional_27_Conditional_8_th_20_Template, 2, 0, "th", 16)(21, AdminCourrierComponent_Conditional_27_Conditional_8_td_21_Template, 3, 1, "td", 17);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(22, 25);
    \u0275\u0275template(23, AdminCourrierComponent_Conditional_27_Conditional_8_th_23_Template, 2, 0, "th", 16)(24, AdminCourrierComponent_Conditional_27_Conditional_8_td_24_Template, 10, 0, "td", 17);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(25, AdminCourrierComponent_Conditional_27_Conditional_8_tr_25_Template, 1, 0, "tr", 26)(26, AdminCourrierComponent_Conditional_27_Conditional_8_tr_26_Template, 1, 0, "tr", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275property("dataSource", ctx_r7.courriers());
    \u0275\u0275advance(25);
    \u0275\u0275property("matHeaderRowDef", ctx_r7.displayedCols);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r7.displayedCols);
  }
}
function AdminCourrierComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-card")(1, "mat-card-header")(2, "mat-card-title")(3, "mat-icon");
    \u0275\u0275text(4, "mail");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "mat-card-content");
    \u0275\u0275conditionalCreate(7, AdminCourrierComponent_Conditional_27_Conditional_7_Template, 2, 0, "p", 13)(8, AdminCourrierComponent_Conditional_27_Conditional_8_Template, 27, 3, "table", 14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" Courriers (", ctx_r7.courriers().length, ") ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r7.courriers().length === 0 ? 7 : 8);
  }
}
var AdminCourrierComponent = class _AdminCourrierComponent {
  adminService = inject(AdminService);
  snackBar = inject(MatSnackBar);
  dialog = inject(MatDialog);
  courriers = signal([], ...ngDevMode ? [{ debugName: "courriers" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  filtreSens = signal("", ...ngDevMode ? [{ debugName: "filtreSens" }] : []);
  displayedCols = ["numero", "sens", "objet", "expediteur", "destinataire", "date", "statut", "actions"];
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading.set(true);
    const sens = this.filtreSens();
    this.adminService.getCourriers(sens || void 0).subscribe({
      next: (data) => {
        this.courriers.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open("Erreur chargement courriers", "Fermer", { duration: 3e3 });
        this.loading.set(false);
      }
    });
  }
  onFiltreChange(value) {
    this.filtreSens.set(value);
    this.load();
  }
  openDetail(courrier) {
    this.dialog.open(AdminCourrierDetailComponent, { width: "560px", data: courrier });
  }
  openCreate() {
    const ref = this.dialog.open(AdminCourrierDialogComponent, { width: "560px", data: {} });
    ref.afterClosed().subscribe((result) => {
      if (!result)
        return;
      this.adminService.createCourrier(result).subscribe({
        next: () => {
          this.snackBar.open("Courrier cr\xE9\xE9", "Fermer", { duration: 2e3 });
          this.load();
        },
        error: () => this.snackBar.open("Erreur cr\xE9ation", "Fermer", { duration: 3e3 })
      });
    });
  }
  openEdit(courrier) {
    const ref = this.dialog.open(AdminCourrierDialogComponent, { width: "560px", data: { courrier } });
    ref.afterClosed().subscribe((result) => {
      if (!result)
        return;
      this.adminService.updateCourrier(courrier.id, result).subscribe({
        next: () => {
          this.snackBar.open("Courrier mis \xE0 jour", "Fermer", { duration: 2e3 });
          this.load();
        },
        error: () => this.snackBar.open("Erreur modification", "Fermer", { duration: 3e3 })
      });
    });
  }
  delete(courrier) {
    if (!confirm(`Supprimer le courrier "${courrier.numeroEnregistrement}" ?`))
      return;
    this.adminService.deleteCourrier(courrier.id).subscribe({
      next: () => {
        this.snackBar.open("Courrier supprim\xE9", "Fermer", { duration: 2e3 });
        this.load();
      },
      error: () => this.snackBar.open("Erreur suppression", "Fermer", { duration: 3e3 })
    });
  }
  labelStatut(statut) {
    const map = {
      EN_ATTENTE: "En attente",
      TRAITE: "Trait\xE9",
      ENVOYE: "Envoy\xE9",
      ARCHIVE: "Archiv\xE9"
    };
    return statut ? map[statut] ?? statut : "\u2014";
  }
  static \u0275fac = function AdminCourrierComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminCourrierComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminCourrierComponent, selectors: [["app-admin-courrier"]], decls: 28, vars: 2, consts: [[1, "layout"], [1, "content"], [1, "page-header"], [1, "subtitle"], ["mat-flat-button", "", "color", "primary", 3, "click"], [1, "filter-card"], ["appearance", "outline"], [3, "selectionChange", "value"], ["value", ""], ["value", "ARRIVE"], ["value", "DEPART"], [1, "spinner-wrap"], ["diameter", "48"], [1, "empty-state"], ["mat-table", "", 1, "full-width", 3, "dataSource"], ["matColumnDef", "numero"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "sens"], ["matColumnDef", "objet"], ["mat-cell", "", "class", "objet-cell", 4, "matCellDef"], ["matColumnDef", "expediteur"], ["matColumnDef", "destinataire"], ["matColumnDef", "date"], ["matColumnDef", "statut"], ["matColumnDef", "actions"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", ""], ["mat-cell", ""], [1, "chip"], ["mat-cell", "", 1, "objet-cell"], [1, "chip", "statut-chip"], ["mat-icon-button", "", "title", "Voir", 3, "click"], ["mat-icon-button", "", "color", "primary", "title", "Modifier", 3, "click"], ["mat-icon-button", "", "color", "warn", "title", "Supprimer", 3, "click"], ["mat-header-row", ""], ["mat-row", ""]], template: function AdminCourrierComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-header");
      \u0275\u0275elementStart(1, "div", 0);
      \u0275\u0275element(2, "app-sidebar");
      \u0275\u0275elementStart(3, "main", 1)(4, "div", 2)(5, "div")(6, "h1");
      \u0275\u0275text(7, "Registre des courriers");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 3);
      \u0275\u0275text(9, "Courriers arriv\xE9e et d\xE9part de l'universit\xE9");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "button", 4);
      \u0275\u0275listener("click", function AdminCourrierComponent_Template_button_click_10_listener() {
        return ctx.openCreate();
      });
      \u0275\u0275elementStart(11, "mat-icon");
      \u0275\u0275text(12, "add");
      \u0275\u0275elementEnd();
      \u0275\u0275text(13, " Nouveau courrier ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "mat-card", 5)(15, "mat-card-content")(16, "mat-form-field", 6)(17, "mat-label");
      \u0275\u0275text(18, "Filtrer par sens");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "mat-select", 7);
      \u0275\u0275listener("selectionChange", function AdminCourrierComponent_Template_mat_select_selectionChange_19_listener($event) {
        return ctx.onFiltreChange($event.value);
      });
      \u0275\u0275elementStart(20, "mat-option", 8);
      \u0275\u0275text(21, "Tous");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "mat-option", 9);
      \u0275\u0275text(23, "Arriv\xE9e");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "mat-option", 10);
      \u0275\u0275text(25, "D\xE9part");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275conditionalCreate(26, AdminCourrierComponent_Conditional_26_Template, 2, 0, "div", 11)(27, AdminCourrierComponent_Conditional_27_Template, 9, 2, "mat-card");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(19);
      \u0275\u0275property("value", ctx.filtreSens());
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.loading() ? 26 : 27);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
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
    MatSelectModule,
    MatFormField,
    MatLabel,
    MatSelect,
    MatOption,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    MatSnackBarModule,
    MatChipsModule,
    MatDialogModule,
    HeaderComponent,
    SidebarComponent,
    DatePipe
  ], styles: ["\n\n.layout[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: calc(100vh - 64px);\n}\n.content[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 24px;\n  background: #f5f5f5;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 24px;\n}\n.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 24px;\n  font-weight: 600;\n}\n.subtitle[_ngcontent-%COMP%] {\n  color: #666;\n  margin: 4px 0 0;\n}\n.filter-card[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.filter-card[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  width: 280px;\n}\n.spinner-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 48px;\n}\n.full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #999;\n  padding: 32px;\n}\n.objet-cell[_ngcontent-%COMP%] {\n  max-width: 280px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.chip[_ngcontent-%COMP%] {\n  padding: 2px 10px;\n  border-radius: 12px;\n  font-size: 12px;\n  font-weight: 500;\n}\n.arrive[_ngcontent-%COMP%] {\n  background: #e3f2fd;\n  color: #1565c0;\n}\n.depart[_ngcontent-%COMP%] {\n  background: #fce4ec;\n  color: #c62828;\n}\n.statut-chip[_ngcontent-%COMP%] {\n  background: #f3e5f5;\n  color: #6a1b9a;\n}\n/*# sourceMappingURL=admin-courrier.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminCourrierComponent, [{
    type: Component,
    args: [{ selector: "app-admin-courrier", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatCardModule,
      MatTableModule,
      MatButtonModule,
      MatIconModule,
      MatSelectModule,
      MatFormFieldModule,
      MatInputModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      MatChipsModule,
      MatDialogModule,
      HeaderComponent,
      SidebarComponent
    ], template: `<app-header></app-header>
<div class="layout">
  <app-sidebar></app-sidebar>

  <main class="content">
    <div class="page-header">
      <div>
        <h1>Registre des courriers</h1>
        <p class="subtitle">Courriers arriv\xE9e et d\xE9part de l'universit\xE9</p>
      </div>
      <button mat-flat-button color="primary" (click)="openCreate()">
        <mat-icon>add</mat-icon> Nouveau courrier
      </button>
    </div>

    <!-- Filtre -->
    <mat-card class="filter-card">
      <mat-card-content>
        <mat-form-field appearance="outline">
          <mat-label>Filtrer par sens</mat-label>
          <mat-select [value]="filtreSens()" (selectionChange)="onFiltreChange($event.value)">
            <mat-option value="">Tous</mat-option>
            <mat-option value="ARRIVE">Arriv\xE9e</mat-option>
            <mat-option value="DEPART">D\xE9part</mat-option>
          </mat-select>
        </mat-form-field>
      </mat-card-content>
    </mat-card>

    @if (loading()) {
      <div class="spinner-wrap"><mat-spinner diameter="48"></mat-spinner></div>
    } @else {
      <mat-card>
        <mat-card-header>
          <mat-card-title>
            <mat-icon>mail</mat-icon>
            Courriers ({{ courriers().length }})
          </mat-card-title>
        </mat-card-header>
        <mat-card-content>
          @if (courriers().length === 0) {
            <p class="empty-state">Aucun courrier trouv\xE9.</p>
          } @else {
            <table mat-table [dataSource]="courriers()" class="full-width">

              <ng-container matColumnDef="numero">
                <th mat-header-cell *matHeaderCellDef>N\xB0</th>
                <td mat-cell *matCellDef="let c">{{ c.numeroEnregistrement ?? '\u2014' }}</td>
              </ng-container>

              <ng-container matColumnDef="sens">
                <th mat-header-cell *matHeaderCellDef>Sens</th>
                <td mat-cell *matCellDef="let c">
                  <span class="chip" [class.arrive]="c.sens==='ARRIVE'" [class.depart]="c.sens==='DEPART'">
                    {{ c.sens === 'ARRIVE' ? 'Arriv\xE9e' : 'D\xE9part' }}
                  </span>
                </td>
              </ng-container>

              <ng-container matColumnDef="objet">
                <th mat-header-cell *matHeaderCellDef>Objet</th>
                <td mat-cell *matCellDef="let c" class="objet-cell">{{ c.objet }}</td>
              </ng-container>

              <ng-container matColumnDef="expediteur">
                <th mat-header-cell *matHeaderCellDef>Exp\xE9diteur</th>
                <td mat-cell *matCellDef="let c">{{ c.expediteur ?? '\u2014' }}</td>
              </ng-container>

              <ng-container matColumnDef="destinataire">
                <th mat-header-cell *matHeaderCellDef>Destinataire</th>
                <td mat-cell *matCellDef="let c">{{ c.destinataire ?? '\u2014' }}</td>
              </ng-container>

              <ng-container matColumnDef="date">
                <th mat-header-cell *matHeaderCellDef>Date</th>
                <td mat-cell *matCellDef="let c">{{ c.dateCourrier | date:'dd/MM/yyyy' }}</td>
              </ng-container>

              <ng-container matColumnDef="statut">
                <th mat-header-cell *matHeaderCellDef>Statut</th>
                <td mat-cell *matCellDef="let c">
                  <span class="chip statut-chip">{{ labelStatut(c.statut) }}</span>
                </td>
              </ng-container>

              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef>Actions</th>
                <td mat-cell *matCellDef="let c">
                  <button mat-icon-button title="Voir" (click)="openDetail(c)">
                    <mat-icon>visibility</mat-icon>
                  </button>
                  <button mat-icon-button color="primary" title="Modifier" (click)="openEdit(c)">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button mat-icon-button color="warn" title="Supprimer" (click)="delete(c)">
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
.filter-card mat-form-field { width: 280px; }
.spinner-wrap { display: flex; justify-content: center; padding: 48px; }
.full-width { width: 100%; }
.empty-state { text-align: center; color: #999; padding: 32px; }
.objet-cell { max-width: 280px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.chip { padding: 2px 10px; border-radius: 12px; font-size: 12px; font-weight: 500; }
.arrive { background: #e3f2fd; color: #1565c0; }
.depart { background: #fce4ec; color: #c62828; }
.statut-chip { background: #f3e5f5; color: #6a1b9a; }
</style>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminCourrierComponent, { className: "AdminCourrierComponent", filePath: "src/app/features/admin/courrier/admin-courrier.component.ts", lineNumber: 35 });
})();
export {
  AdminCourrierComponent
};
//# sourceMappingURL=chunk-6PT5J5IE.js.map
