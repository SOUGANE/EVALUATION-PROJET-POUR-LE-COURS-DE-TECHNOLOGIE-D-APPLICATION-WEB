import {
  MatInput,
  MatInputModule
} from "./chunk-CCLWIYAC.js";
import {
  MatFormFieldModule
} from "./chunk-H42V6ZMZ.js";
import {
  AuthService,
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardModule,
  MatCardSubtitle,
  MatCardTitle,
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-Y4E7QZQL.js";
import {
  CommonModule,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  MatButton,
  MatButtonModule,
  MatError,
  MatFormField,
  MatLabel,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Router,
  Validators,
  ɵNgNoValidate
} from "./chunk-ZWWRNPE3.js";
import {
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-ROAZGC2F.js";
import "./chunk-WDMUDEB6.js";

// src/app/features/auth/login/login.component.ts
function LoginComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Email requis");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Format d'email invalide");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Mot de passe requis");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Minimum 6 caract\xE8res");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function LoginComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 8);
  }
}
var ROLE_ROUTES = {
  ADMIN: "/admin/dashboard",
  ENSEIGNANT: "/formateur/dashboard",
  ENSEIGNANT_ASSOCIE: "/formateur/dashboard",
  TUTEUR: "/formateur/dashboard",
  ETUDIANT: "/etudiant/dashboard",
  APPUI_INSERTION: "/insertion/dashboard"
};
var LoginComponent = class _LoginComponent {
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);
  form = this.fb.group({
    email: ["", [Validators.required, Validators.email]],
    motDePasse: ["", [Validators.required, Validators.minLength(6)]]
  });
  loading = false;
  error = "";
  submit() {
    if (this.form.invalid)
      return;
    this.loading = true;
    this.error = "";
    const { email, motDePasse } = this.form.value;
    this.authService.login(email, motDePasse).subscribe({
      next: (user) => {
        this.loading = false;
        this.router.navigate([ROLE_ROUTES[user.role] ?? "/login"]);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || "Identifiants invalides";
      }
    });
  }
  static \u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 26, vars: 9, consts: [[1, "login-container"], [1, "login-card"], [3, "ngSubmit", "formGroup"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "type", "email", "formControlName", "email", "placeholder", "email@uchk.sn", "autocomplete", "email"], ["matInput", "", "type", "password", "formControlName", "motDePasse", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", "autocomplete", "current-password"], [1, "error-msg"], ["mat-raised-button", "", "color", "primary", "type", "submit", 1, "full-width", 3, "disabled"], ["diameter", "20", 2, "display", "inline-block", "margin-right", "8px"]], template: function LoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "mat-card", 1)(2, "mat-card-header")(3, "mat-card-title");
      \u0275\u0275text(4, "UCHK \u2014 Connexion");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "mat-card-subtitle");
      \u0275\u0275text(6, "Universit\xE9 Cheikh Hamidou Kane");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "mat-card-content")(8, "form", 2);
      \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_8_listener() {
        return ctx.submit();
      });
      \u0275\u0275elementStart(9, "mat-form-field", 3)(10, "mat-label");
      \u0275\u0275text(11, "Email");
      \u0275\u0275elementEnd();
      \u0275\u0275element(12, "input", 4);
      \u0275\u0275conditionalCreate(13, LoginComponent_Conditional_13_Template, 2, 0, "mat-error");
      \u0275\u0275conditionalCreate(14, LoginComponent_Conditional_14_Template, 2, 0, "mat-error");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "mat-form-field", 3)(16, "mat-label");
      \u0275\u0275text(17, "Mot de passe");
      \u0275\u0275elementEnd();
      \u0275\u0275element(18, "input", 5);
      \u0275\u0275conditionalCreate(19, LoginComponent_Conditional_19_Template, 2, 0, "mat-error");
      \u0275\u0275conditionalCreate(20, LoginComponent_Conditional_20_Template, 2, 0, "mat-error");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(21, LoginComponent_Conditional_21_Template, 2, 1, "div", 6);
      \u0275\u0275elementStart(22, "button", 7);
      \u0275\u0275conditionalCreate(23, LoginComponent_Conditional_23_Template, 1, 0, "mat-spinner", 8);
      \u0275\u0275elementStart(24, "span");
      \u0275\u0275text(25);
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      let tmp_1_0;
      let tmp_2_0;
      let tmp_3_0;
      let tmp_4_0;
      \u0275\u0275advance(8);
      \u0275\u0275property("formGroup", ctx.form);
      \u0275\u0275advance(5);
      \u0275\u0275conditional(((tmp_1_0 = ctx.form.get("email")) == null ? null : tmp_1_0.hasError("required")) && ((tmp_1_0 = ctx.form.get("email")) == null ? null : tmp_1_0.touched) ? 13 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(((tmp_2_0 = ctx.form.get("email")) == null ? null : tmp_2_0.hasError("email")) ? 14 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275conditional(((tmp_3_0 = ctx.form.get("motDePasse")) == null ? null : tmp_3_0.hasError("required")) && ((tmp_3_0 = ctx.form.get("motDePasse")) == null ? null : tmp_3_0.touched) ? 19 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(((tmp_4_0 = ctx.form.get("motDePasse")) == null ? null : tmp_4_0.hasError("minlength")) ? 20 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error ? 21 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.loading);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading ? 23 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.loading ? "Connexion..." : "Se connecter");
    }
  }, dependencies: [
    CommonModule,
    ReactiveFormsModule,
    \u0275NgNoValidate,
    DefaultValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    FormGroupDirective,
    FormControlName,
    MatCardModule,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardSubtitle,
    MatCardTitle,
    MatFormFieldModule,
    MatFormField,
    MatLabel,
    MatError,
    MatInputModule,
    MatInput,
    MatButtonModule,
    MatButton,
    MatProgressSpinnerModule,
    MatProgressSpinner
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{ selector: "app-login", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatCardModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatProgressSpinnerModule
    ], template: `<div class="login-container">
  <mat-card class="login-card">
    <mat-card-header>
      <mat-card-title>UCHK \u2014 Connexion</mat-card-title>
      <mat-card-subtitle>Universit\xE9 Cheikh Hamidou Kane</mat-card-subtitle>
    </mat-card-header>

    <mat-card-content>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Email</mat-label>
          <input matInput type="email" formControlName="email" placeholder="email@uchk.sn" autocomplete="email">
          @if (form.get('email')?.hasError('required') && form.get('email')?.touched) {
            <mat-error>Email requis</mat-error>
          }
          @if (form.get('email')?.hasError('email')) {
            <mat-error>Format d'email invalide</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Mot de passe</mat-label>
          <input matInput type="password" formControlName="motDePasse" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" autocomplete="current-password">
          @if (form.get('motDePasse')?.hasError('required') && form.get('motDePasse')?.touched) {
            <mat-error>Mot de passe requis</mat-error>
          }
          @if (form.get('motDePasse')?.hasError('minlength')) {
            <mat-error>Minimum 6 caract\xE8res</mat-error>
          }
        </mat-form-field>

        @if (error) {
          <div class="error-msg">{{ error }}</div>
        }

        <button mat-raised-button color="primary" type="submit" class="full-width" [disabled]="loading">
          @if (loading) {
            <mat-spinner diameter="20" style="display:inline-block;margin-right:8px"></mat-spinner>
          }
          <span>{{ loading ? 'Connexion...' : 'Se connecter' }}</span>
        </button>
      </form>
    </mat-card-content>
  </mat-card>
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/app/features/auth/login/login.component.ts", lineNumber: 36 });
})();
export {
  LoginComponent
};
//# sourceMappingURL=chunk-HB7BCWLJ.js.map
