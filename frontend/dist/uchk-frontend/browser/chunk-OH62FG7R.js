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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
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

// src/app/features/admin/documents/admin-document-dialog.component.ts
var _forTrack0 = ($index, $item) => $item.value;
function AdminDocumentDialogComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r1 = ctx.$implicit;
    \u0275\u0275property("value", t_r1.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r1.label);
  }
}
var AdminDocumentDialogComponent = class _AdminDocumentDialogComponent {
  dialogRef = inject(MatDialogRef);
  data = inject(MAT_DIALOG_DATA);
  form = {
    type: null,
    reference: "",
    niveauAcces: "",
    cheminFichier: "",
    statut: "ACTIF"
  };
  submit() {
    this.dialogRef.close(__spreadProps(__spreadValues({}, this.form), { dateCreation: (/* @__PURE__ */ new Date()).toISOString().split("T")[0] }));
  }
  static \u0275fac = function AdminDocumentDialogComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminDocumentDialogComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminDocumentDialogComponent, selectors: [["app-admin-document-dialog"]], decls: 32, vars: 5, consts: [["mat-dialog-title", ""], ["appearance", "outline", 1, "full"], ["required", "", 3, "ngModelChange", "ngModel"], [3, "value"], ["matInput", "", "placeholder", "Ex : NSI-2026-001", "required", "", 3, "ngModelChange", "ngModel"], ["value", "PUBLIC"], ["value", "ADMINISTRATIF"], ["value", "DIRECTION"], ["matInput", "", "placeholder", "/docs/mon_fichier.pdf", 3, "ngModelChange", "ngModel"], ["align", "end"], ["mat-button", "", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"]], template: function AdminDocumentDialogComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h2", 0);
      \u0275\u0275text(1, "Nouveau document");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "mat-dialog-content")(3, "mat-form-field", 1)(4, "mat-label");
      \u0275\u0275text(5, "Type");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "mat-select", 2);
      \u0275\u0275twoWayListener("ngModelChange", function AdminDocumentDialogComponent_Template_mat_select_ngModelChange_6_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.type, $event) || (ctx.form.type = $event);
        return $event;
      });
      \u0275\u0275repeaterCreate(7, AdminDocumentDialogComponent_For_8_Template, 2, 2, "mat-option", 3, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "mat-form-field", 1)(10, "mat-label");
      \u0275\u0275text(11, "R\xE9f\xE9rence");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "input", 4);
      \u0275\u0275twoWayListener("ngModelChange", function AdminDocumentDialogComponent_Template_input_ngModelChange_12_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.reference, $event) || (ctx.form.reference = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "mat-form-field", 1)(14, "mat-label");
      \u0275\u0275text(15, "Niveau d'acc\xE8s");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "mat-select", 2);
      \u0275\u0275twoWayListener("ngModelChange", function AdminDocumentDialogComponent_Template_mat_select_ngModelChange_16_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.niveauAcces, $event) || (ctx.form.niveauAcces = $event);
        return $event;
      });
      \u0275\u0275elementStart(17, "mat-option", 5);
      \u0275\u0275text(18, "Public");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "mat-option", 6);
      \u0275\u0275text(20, "Administratif");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "mat-option", 7);
      \u0275\u0275text(22, "Direction");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(23, "mat-form-field", 1)(24, "mat-label");
      \u0275\u0275text(25, "Chemin / URL du fichier");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function AdminDocumentDialogComponent_Template_input_ngModelChange_26_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.cheminFichier, $event) || (ctx.form.cheminFichier = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(27, "mat-dialog-actions", 9)(28, "button", 10);
      \u0275\u0275listener("click", function AdminDocumentDialogComponent_Template_button_click_28_listener() {
        return ctx.dialogRef.close();
      });
      \u0275\u0275text(29, "Annuler");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "button", 11);
      \u0275\u0275listener("click", function AdminDocumentDialogComponent_Template_button_click_30_listener() {
        return ctx.submit();
      });
      \u0275\u0275text(31, " Cr\xE9er ");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.type);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.data.types);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.reference);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.niveauAcces);
      \u0275\u0275advance(10);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.cheminFichier);
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", !ctx.form.type || !ctx.form.reference || !ctx.form.niveauAcces);
    }
  }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, RequiredValidator, NgModel, MatDialogModule, MatDialogTitle, MatDialogActions, MatDialogContent, MatFormFieldModule, MatFormField, MatLabel, MatInputModule, MatInput, MatSelectModule, MatSelect, MatOption, MatButtonModule, MatButton], styles: ["\n\n.full[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-bottom: 8px;\n}\nmat-dialog-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 420px;\n}\n/*# sourceMappingURL=admin-document-dialog.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminDocumentDialogComponent, [{
    type: Component,
    args: [{
      selector: "app-admin-document-dialog",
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
    <h2 mat-dialog-title>Nouveau document</h2>
    <mat-dialog-content>
      <mat-form-field appearance="outline" class="full">
        <mat-label>Type</mat-label>
        <mat-select [(ngModel)]="form.type" required>
          @for (t of data.types; track t.value) {
            <mat-option [value]="t.value">{{ t.label }}</mat-option>
          }
        </mat-select>
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>R\xE9f\xE9rence</mat-label>
        <input matInput [(ngModel)]="form.reference" placeholder="Ex : NSI-2026-001" required />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Niveau d'acc\xE8s</mat-label>
        <mat-select [(ngModel)]="form.niveauAcces" required>
          <mat-option value="PUBLIC">Public</mat-option>
          <mat-option value="ADMINISTRATIF">Administratif</mat-option>
          <mat-option value="DIRECTION">Direction</mat-option>
        </mat-select>
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Chemin / URL du fichier</mat-label>
        <input matInput [(ngModel)]="form.cheminFichier" placeholder="/docs/mon_fichier.pdf" />
      </mat-form-field>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Annuler</button>
      <button mat-flat-button color="primary"
              [disabled]="!form.type || !form.reference || !form.niveauAcces"
              (click)="submit()">
        Cr\xE9er
      </button>
    </mat-dialog-actions>

    <style>
      .full { width: 100%; margin-bottom: 8px; }
      mat-dialog-content { display: flex; flex-direction: column; min-width: 420px; }
    </style>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminDocumentDialogComponent, { className: "AdminDocumentDialogComponent", filePath: "src/app/features/admin/documents/admin-document-dialog.component.ts", lineNumber: 66 });
})();

// src/app/features/admin/documents/admin-documents.component.ts
var _forTrack02 = ($index, $item) => $item.value;
function AdminDocumentsComponent_For_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r1 = ctx.$implicit;
    \u0275\u0275property("value", t_r1.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r1.label);
  }
}
function AdminDocumentsComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "mat-spinner", 11);
    \u0275\u0275elementEnd();
  }
}
function AdminDocumentsComponent_Conditional_25_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12);
    \u0275\u0275text(1, "Aucun document trouv\xE9.");
    \u0275\u0275elementEnd();
  }
}
function AdminDocumentsComponent_Conditional_25_Conditional_8_th_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 24);
    \u0275\u0275text(1, "R\xE9f\xE9rence");
    \u0275\u0275elementEnd();
  }
}
function AdminDocumentsComponent_Conditional_25_Conditional_8_td_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r2.reference ?? "\u2014");
  }
}
function AdminDocumentsComponent_Conditional_25_Conditional_8_th_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 24);
    \u0275\u0275text(1, "Type");
    \u0275\u0275elementEnd();
  }
}
function AdminDocumentsComponent_Conditional_25_Conditional_8_td_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 25)(1, "span", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.labelType(d_r3.type));
  }
}
function AdminDocumentsComponent_Conditional_25_Conditional_8_th_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 24);
    \u0275\u0275text(1, "Date");
    \u0275\u0275elementEnd();
  }
}
function AdminDocumentsComponent_Conditional_25_Conditional_8_td_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 25);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, d_r5.dateCreation, "dd/MM/yyyy"));
  }
}
function AdminDocumentsComponent_Conditional_25_Conditional_8_th_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 24);
    \u0275\u0275text(1, "Acc\xE8s");
    \u0275\u0275elementEnd();
  }
}
function AdminDocumentsComponent_Conditional_25_Conditional_8_td_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 25)(1, "span", 27);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r6 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r6.niveauAcces ?? "\u2014");
  }
}
function AdminDocumentsComponent_Conditional_25_Conditional_8_th_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 24);
    \u0275\u0275text(1, "Statut");
    \u0275\u0275elementEnd();
  }
}
function AdminDocumentsComponent_Conditional_25_Conditional_8_td_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r7.statut ?? "\u2014");
  }
}
function AdminDocumentsComponent_Conditional_25_Conditional_8_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 24);
    \u0275\u0275text(1, "Actions");
    \u0275\u0275elementEnd();
  }
}
function AdminDocumentsComponent_Conditional_25_Conditional_8_td_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 25)(1, "button", 28);
    \u0275\u0275listener("click", function AdminDocumentsComponent_Conditional_25_Conditional_8_td_18_Template_button_click_1_listener() {
      const d_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.delete(d_r9.id));
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "delete");
    \u0275\u0275elementEnd()()();
  }
}
function AdminDocumentsComponent_Conditional_25_Conditional_8_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 29);
  }
}
function AdminDocumentsComponent_Conditional_25_Conditional_8_tr_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 30);
  }
}
function AdminDocumentsComponent_Conditional_25_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 13);
    \u0275\u0275elementContainerStart(1, 14);
    \u0275\u0275template(2, AdminDocumentsComponent_Conditional_25_Conditional_8_th_2_Template, 2, 0, "th", 15)(3, AdminDocumentsComponent_Conditional_25_Conditional_8_td_3_Template, 2, 1, "td", 16);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(4, 17);
    \u0275\u0275template(5, AdminDocumentsComponent_Conditional_25_Conditional_8_th_5_Template, 2, 0, "th", 15)(6, AdminDocumentsComponent_Conditional_25_Conditional_8_td_6_Template, 3, 1, "td", 16);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(7, 18);
    \u0275\u0275template(8, AdminDocumentsComponent_Conditional_25_Conditional_8_th_8_Template, 2, 0, "th", 15)(9, AdminDocumentsComponent_Conditional_25_Conditional_8_td_9_Template, 3, 4, "td", 16);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(10, 19);
    \u0275\u0275template(11, AdminDocumentsComponent_Conditional_25_Conditional_8_th_11_Template, 2, 0, "th", 15)(12, AdminDocumentsComponent_Conditional_25_Conditional_8_td_12_Template, 3, 1, "td", 16);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(13, 20);
    \u0275\u0275template(14, AdminDocumentsComponent_Conditional_25_Conditional_8_th_14_Template, 2, 0, "th", 15)(15, AdminDocumentsComponent_Conditional_25_Conditional_8_td_15_Template, 2, 1, "td", 16);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(16, 21);
    \u0275\u0275template(17, AdminDocumentsComponent_Conditional_25_Conditional_8_th_17_Template, 2, 0, "th", 15)(18, AdminDocumentsComponent_Conditional_25_Conditional_8_td_18_Template, 4, 0, "td", 16);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(19, AdminDocumentsComponent_Conditional_25_Conditional_8_tr_19_Template, 1, 0, "tr", 22)(20, AdminDocumentsComponent_Conditional_25_Conditional_8_tr_20_Template, 1, 0, "tr", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("dataSource", ctx_r3.documents());
    \u0275\u0275advance(19);
    \u0275\u0275property("matHeaderRowDef", ctx_r3.displayedCols);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r3.displayedCols);
  }
}
function AdminDocumentsComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-card")(1, "mat-card-header")(2, "mat-card-title")(3, "mat-icon");
    \u0275\u0275text(4, "folder");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "mat-card-content");
    \u0275\u0275conditionalCreate(7, AdminDocumentsComponent_Conditional_25_Conditional_7_Template, 2, 0, "p", 12)(8, AdminDocumentsComponent_Conditional_25_Conditional_8_Template, 21, 3, "table", 13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" Documents archiv\xE9s (", ctx_r3.documents().length, ") ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.documents().length === 0 ? 7 : 8);
  }
}
var AdminDocumentsComponent = class _AdminDocumentsComponent {
  adminService = inject(AdminService);
  snackBar = inject(MatSnackBar);
  dialog = inject(MatDialog);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  documents = signal([], ...ngDevMode ? [{ debugName: "documents" }] : []);
  filtre = signal("", ...ngDevMode ? [{ debugName: "filtre" }] : []);
  types = [
    { value: "NOTE_SERVICE_INTERNE", label: "Note de service interne" },
    { value: "NOTE_SERVICE_EXTERNE", label: "Note de service externe" },
    { value: "NOTE_ADMINISTRATIVE", label: "Note administrative" },
    { value: "CIRCULAIRE", label: "Circulaire" },
    { value: "RAPPORT", label: "Rapport" },
    { value: "COMPTE_RENDU", label: "Compte rendu" }
  ];
  displayedCols = ["reference", "type", "dateCreation", "niveauAcces", "statut", "actions"];
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading.set(true);
    const type = this.filtre();
    this.adminService.getDocuments(type || void 0).subscribe({
      next: (docs) => {
        this.documents.set(docs);
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open("Erreur chargement documents", "Fermer", { duration: 3e3 });
        this.loading.set(false);
      }
    });
  }
  onFiltreChange(value) {
    this.filtre.set(value);
    this.load();
  }
  openCreateDialog() {
    const ref = this.dialog.open(AdminDocumentDialogComponent, {
      width: "520px",
      data: { types: this.types }
    });
    ref.afterClosed().subscribe((result) => {
      if (result) {
        this.adminService.createDocument(result).subscribe({
          next: () => {
            this.snackBar.open("Document cr\xE9\xE9", "Fermer", { duration: 2e3 });
            this.load();
          },
          error: () => this.snackBar.open("Erreur cr\xE9ation document", "Fermer", { duration: 3e3 })
        });
      }
    });
  }
  delete(id) {
    if (!confirm("Supprimer ce document ?"))
      return;
    this.adminService.deleteDocument(id).subscribe({
      next: () => {
        this.snackBar.open("Document supprim\xE9", "Fermer", { duration: 2e3 });
        this.load();
      },
      error: () => this.snackBar.open("Erreur suppression", "Fermer", { duration: 3e3 })
    });
  }
  labelType(type) {
    return this.types.find((t) => t.value === type)?.label ?? (type ?? "\u2014");
  }
  static \u0275fac = function AdminDocumentsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminDocumentsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminDocumentsComponent, selectors: [["app-admin-documents"]], decls: 26, vars: 2, consts: [[1, "layout"], [1, "content"], [1, "page-header"], [1, "subtitle"], ["mat-flat-button", "", "color", "primary", 3, "click"], [1, "filter-card"], ["appearance", "outline"], [3, "selectionChange", "value"], ["value", ""], [3, "value"], [1, "spinner-wrap"], ["diameter", "48"], [1, "empty-state"], ["mat-table", "", 1, "full-width", 3, "dataSource"], ["matColumnDef", "reference"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "type"], ["matColumnDef", "dateCreation"], ["matColumnDef", "niveauAcces"], ["matColumnDef", "statut"], ["matColumnDef", "actions"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", ""], ["mat-cell", ""], [1, "chip", "type-chip"], [1, "chip", "access-chip"], ["mat-icon-button", "", "color", "warn", "title", "Supprimer", 3, "click"], ["mat-header-row", ""], ["mat-row", ""]], template: function AdminDocumentsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-header");
      \u0275\u0275elementStart(1, "div", 0);
      \u0275\u0275element(2, "app-sidebar");
      \u0275\u0275elementStart(3, "main", 1)(4, "div", 2)(5, "div")(6, "h1");
      \u0275\u0275text(7, "Gestion documentaire");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 3);
      \u0275\u0275text(9, "Notes de service, circulaires et documents administratifs");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "button", 4);
      \u0275\u0275listener("click", function AdminDocumentsComponent_Template_button_click_10_listener() {
        return ctx.openCreateDialog();
      });
      \u0275\u0275elementStart(11, "mat-icon");
      \u0275\u0275text(12, "add");
      \u0275\u0275elementEnd();
      \u0275\u0275text(13, " Ajouter un document ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "mat-card", 5)(15, "mat-card-content")(16, "mat-form-field", 6)(17, "mat-label");
      \u0275\u0275text(18, "Filtrer par type");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "mat-select", 7);
      \u0275\u0275listener("selectionChange", function AdminDocumentsComponent_Template_mat_select_selectionChange_19_listener($event) {
        return ctx.onFiltreChange($event.value);
      });
      \u0275\u0275elementStart(20, "mat-option", 8);
      \u0275\u0275text(21, "Tous les types");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(22, AdminDocumentsComponent_For_23_Template, 2, 2, "mat-option", 9, _forTrack02);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275conditionalCreate(24, AdminDocumentsComponent_Conditional_24_Template, 2, 0, "div", 10)(25, AdminDocumentsComponent_Conditional_25_Template, 9, 2, "mat-card");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(19);
      \u0275\u0275property("value", ctx.filtre());
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.types);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.loading() ? 24 : 25);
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
  ], styles: ["\n\n.layout[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: calc(100vh - 64px);\n}\n.content[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 24px;\n  background: #f5f5f5;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 24px;\n}\n.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 24px;\n  font-weight: 600;\n}\n.subtitle[_ngcontent-%COMP%] {\n  color: #666;\n  margin: 4px 0 0;\n}\n.filter-card[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.filter-card[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  width: 320px;\n}\n.spinner-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 48px;\n}\n.full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #999;\n  padding: 32px;\n}\n.chip[_ngcontent-%COMP%] {\n  padding: 2px 10px;\n  border-radius: 12px;\n  font-size: 12px;\n  font-weight: 500;\n}\n.type-chip[_ngcontent-%COMP%] {\n  background: #e3f2fd;\n  color: #1565c0;\n}\n.access-chip[_ngcontent-%COMP%] {\n  background: #e8f5e9;\n  color: #2e7d32;\n}\n/*# sourceMappingURL=admin-documents.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminDocumentsComponent, [{
    type: Component,
    args: [{ selector: "app-admin-documents", standalone: true, imports: [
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
        <h1>Gestion documentaire</h1>
        <p class="subtitle">Notes de service, circulaires et documents administratifs</p>
      </div>
      <button mat-flat-button color="primary" (click)="openCreateDialog()">
        <mat-icon>add</mat-icon> Ajouter un document
      </button>
    </div>

    <!-- Filtre par type -->
    <mat-card class="filter-card">
      <mat-card-content>
        <mat-form-field appearance="outline">
          <mat-label>Filtrer par type</mat-label>
          <mat-select [value]="filtre()" (selectionChange)="onFiltreChange($event.value)">
            <mat-option value="">Tous les types</mat-option>
            @for (t of types; track t.value) {
              <mat-option [value]="t.value">{{ t.label }}</mat-option>
            }
          </mat-select>
        </mat-form-field>
      </mat-card-content>
    </mat-card>

    @if (loading()) {
      <div class="spinner-wrap">
        <mat-spinner diameter="48"></mat-spinner>
      </div>
    } @else {
      <mat-card>
        <mat-card-header>
          <mat-card-title>
            <mat-icon>folder</mat-icon>
            Documents archiv\xE9s ({{ documents().length }})
          </mat-card-title>
        </mat-card-header>
        <mat-card-content>
          @if (documents().length === 0) {
            <p class="empty-state">Aucun document trouv\xE9.</p>
          } @else {
            <table mat-table [dataSource]="documents()" class="full-width">
              <ng-container matColumnDef="reference">
                <th mat-header-cell *matHeaderCellDef>R\xE9f\xE9rence</th>
                <td mat-cell *matCellDef="let d">{{ d.reference ?? '\u2014' }}</td>
              </ng-container>
              <ng-container matColumnDef="type">
                <th mat-header-cell *matHeaderCellDef>Type</th>
                <td mat-cell *matCellDef="let d">
                  <span class="chip type-chip">{{ labelType(d.type) }}</span>
                </td>
              </ng-container>
              <ng-container matColumnDef="dateCreation">
                <th mat-header-cell *matHeaderCellDef>Date</th>
                <td mat-cell *matCellDef="let d">{{ d.dateCreation | date:'dd/MM/yyyy' }}</td>
              </ng-container>
              <ng-container matColumnDef="niveauAcces">
                <th mat-header-cell *matHeaderCellDef>Acc\xE8s</th>
                <td mat-cell *matCellDef="let d">
                  <span class="chip access-chip">{{ d.niveauAcces ?? '\u2014' }}</span>
                </td>
              </ng-container>
              <ng-container matColumnDef="statut">
                <th mat-header-cell *matHeaderCellDef>Statut</th>
                <td mat-cell *matCellDef="let d">{{ d.statut ?? '\u2014' }}</td>
              </ng-container>
              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef>Actions</th>
                <td mat-cell *matCellDef="let d">
                  <button mat-icon-button color="warn" (click)="delete(d.id)" title="Supprimer">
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
.filter-card mat-form-field { width: 320px; }
.spinner-wrap { display: flex; justify-content: center; padding: 48px; }
.full-width { width: 100%; }
.empty-state { text-align: center; color: #999; padding: 32px; }
.chip { padding: 2px 10px; border-radius: 12px; font-size: 12px; font-weight: 500; }
.type-chip { background: #e3f2fd; color: #1565c0; }
.access-chip { background: #e8f5e9; color: #2e7d32; }
</style>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminDocumentsComponent, { className: "AdminDocumentsComponent", filePath: "src/app/features/admin/documents/admin-documents.component.ts", lineNumber: 33 });
})();
export {
  AdminDocumentsComponent
};
//# sourceMappingURL=chunk-OH62FG7R.js.map
