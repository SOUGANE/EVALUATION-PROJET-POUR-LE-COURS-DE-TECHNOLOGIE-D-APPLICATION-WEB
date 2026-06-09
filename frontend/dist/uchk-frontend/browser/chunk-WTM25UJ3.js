import {
  FormationService
} from "./chunk-63WA65SN.js";
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatNoDataRow,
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
  MatIcon,
  MatIconModule,
  SidebarComponent
} from "./chunk-YHFENR5F.js";
import "./chunk-KB2W7WHS.js";
import {
  MatCard,
  MatCardAvatar,
  MatCardContent,
  MatCardHeader,
  MatCardModule,
  MatCardTitle,
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-Y4E7QZQL.js";
import {
  A11yModule,
  AriaDescriber,
  CommonModule,
  InteractivityChecker,
  MatCommonModule,
  _CdkPrivateStyleLoader,
  _IdGenerator,
  _VisuallyHiddenLoader,
  _animationsDisabled
} from "./chunk-ZWWRNPE3.js";
import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  Directive,
  ElementRef,
  HOST_TAG_NAME,
  Input,
  NgModule,
  NgZone,
  Renderer2,
  ViewEncapsulation,
  booleanAttribute,
  forkJoin,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-ROAZGC2F.js";
import "./chunk-WDMUDEB6.js";

// node_modules/@angular/material/fesm2022/badge.mjs
var BADGE_CONTENT_CLASS = "mat-badge-content";
var _MatBadgeStyleLoader = class __MatBadgeStyleLoader {
  static \u0275fac = function _MatBadgeStyleLoader_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || __MatBadgeStyleLoader)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: __MatBadgeStyleLoader,
    selectors: [["ng-component"]],
    decls: 0,
    vars: 0,
    template: function _MatBadgeStyleLoader_Template(rf, ctx) {
    },
    styles: [".mat-badge{position:relative}.mat-badge.mat-badge{overflow:visible}.mat-badge-content{position:absolute;text-align:center;display:inline-block;transition:transform 200ms ease-in-out;transform:scale(0.6);overflow:hidden;white-space:nowrap;text-overflow:ellipsis;box-sizing:border-box;pointer-events:none;background-color:var(--mat-badge-background-color, var(--mat-sys-error));color:var(--mat-badge-text-color, var(--mat-sys-on-error));font-family:var(--mat-badge-text-font, var(--mat-sys-label-small-font));font-weight:var(--mat-badge-text-weight, var(--mat-sys-label-small-weight));border-radius:var(--mat-badge-container-shape, var(--mat-sys-corner-full))}.mat-badge-above .mat-badge-content{bottom:100%}.mat-badge-below .mat-badge-content{top:100%}.mat-badge-before .mat-badge-content{right:100%}[dir=rtl] .mat-badge-before .mat-badge-content{right:auto;left:100%}.mat-badge-after .mat-badge-content{left:100%}[dir=rtl] .mat-badge-after .mat-badge-content{left:auto;right:100%}@media(forced-colors: active){.mat-badge-content{outline:solid 1px;border-radius:0}}.mat-badge-disabled .mat-badge-content{background-color:var(--mat-badge-disabled-state-background-color, color-mix(in srgb, var(--mat-sys-error) 38%, transparent));color:var(--mat-badge-disabled-state-text-color, var(--mat-sys-on-error))}.mat-badge-hidden .mat-badge-content{display:none}.ng-animate-disabled .mat-badge-content,.mat-badge-content._mat-animation-noopable{transition:none}.mat-badge-content.mat-badge-active{transform:none}.mat-badge-small .mat-badge-content{width:var(--mat-badge-legacy-small-size-container-size, unset);height:var(--mat-badge-legacy-small-size-container-size, unset);min-width:var(--mat-badge-small-size-container-size, 6px);min-height:var(--mat-badge-small-size-container-size, 6px);line-height:var(--mat-badge-small-size-line-height, 6px);padding:var(--mat-badge-small-size-container-padding, 0);font-size:var(--mat-badge-small-size-text-size, 0);margin:var(--mat-badge-small-size-container-offset, -6px 0)}.mat-badge-small.mat-badge-overlap .mat-badge-content{margin:var(--mat-badge-small-size-container-overlap-offset, -6px)}.mat-badge-medium .mat-badge-content{width:var(--mat-badge-legacy-container-size, unset);height:var(--mat-badge-legacy-container-size, unset);min-width:var(--mat-badge-container-size, 16px);min-height:var(--mat-badge-container-size, 16px);line-height:var(--mat-badge-line-height, 16px);padding:var(--mat-badge-container-padding, 0 4px);font-size:var(--mat-badge-text-size, var(--mat-sys-label-small-size));margin:var(--mat-badge-container-offset, -12px 0)}.mat-badge-medium.mat-badge-overlap .mat-badge-content{margin:var(--mat-badge-container-overlap-offset, -12px)}.mat-badge-large .mat-badge-content{width:var(--mat-badge-legacy-large-size-container-size, unset);height:var(--mat-badge-legacy-large-size-container-size, unset);min-width:var(--mat-badge-large-size-container-size, 16px);min-height:var(--mat-badge-large-size-container-size, 16px);line-height:var(--mat-badge-large-size-line-height, 16px);padding:var(--mat-badge-large-size-container-padding, 0 4px);font-size:var(--mat-badge-large-size-text-size, var(--mat-sys-label-small-size));margin:var(--mat-badge-large-size-container-offset, -12px 0)}.mat-badge-large.mat-badge-overlap .mat-badge-content{margin:var(--mat-badge-large-size-container-overlap-offset, -12px)}\n"],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(_MatBadgeStyleLoader, [{
    type: Component,
    args: [{
      encapsulation: ViewEncapsulation.None,
      template: "",
      changeDetection: ChangeDetectionStrategy.OnPush,
      styles: [".mat-badge{position:relative}.mat-badge.mat-badge{overflow:visible}.mat-badge-content{position:absolute;text-align:center;display:inline-block;transition:transform 200ms ease-in-out;transform:scale(0.6);overflow:hidden;white-space:nowrap;text-overflow:ellipsis;box-sizing:border-box;pointer-events:none;background-color:var(--mat-badge-background-color, var(--mat-sys-error));color:var(--mat-badge-text-color, var(--mat-sys-on-error));font-family:var(--mat-badge-text-font, var(--mat-sys-label-small-font));font-weight:var(--mat-badge-text-weight, var(--mat-sys-label-small-weight));border-radius:var(--mat-badge-container-shape, var(--mat-sys-corner-full))}.mat-badge-above .mat-badge-content{bottom:100%}.mat-badge-below .mat-badge-content{top:100%}.mat-badge-before .mat-badge-content{right:100%}[dir=rtl] .mat-badge-before .mat-badge-content{right:auto;left:100%}.mat-badge-after .mat-badge-content{left:100%}[dir=rtl] .mat-badge-after .mat-badge-content{left:auto;right:100%}@media(forced-colors: active){.mat-badge-content{outline:solid 1px;border-radius:0}}.mat-badge-disabled .mat-badge-content{background-color:var(--mat-badge-disabled-state-background-color, color-mix(in srgb, var(--mat-sys-error) 38%, transparent));color:var(--mat-badge-disabled-state-text-color, var(--mat-sys-on-error))}.mat-badge-hidden .mat-badge-content{display:none}.ng-animate-disabled .mat-badge-content,.mat-badge-content._mat-animation-noopable{transition:none}.mat-badge-content.mat-badge-active{transform:none}.mat-badge-small .mat-badge-content{width:var(--mat-badge-legacy-small-size-container-size, unset);height:var(--mat-badge-legacy-small-size-container-size, unset);min-width:var(--mat-badge-small-size-container-size, 6px);min-height:var(--mat-badge-small-size-container-size, 6px);line-height:var(--mat-badge-small-size-line-height, 6px);padding:var(--mat-badge-small-size-container-padding, 0);font-size:var(--mat-badge-small-size-text-size, 0);margin:var(--mat-badge-small-size-container-offset, -6px 0)}.mat-badge-small.mat-badge-overlap .mat-badge-content{margin:var(--mat-badge-small-size-container-overlap-offset, -6px)}.mat-badge-medium .mat-badge-content{width:var(--mat-badge-legacy-container-size, unset);height:var(--mat-badge-legacy-container-size, unset);min-width:var(--mat-badge-container-size, 16px);min-height:var(--mat-badge-container-size, 16px);line-height:var(--mat-badge-line-height, 16px);padding:var(--mat-badge-container-padding, 0 4px);font-size:var(--mat-badge-text-size, var(--mat-sys-label-small-size));margin:var(--mat-badge-container-offset, -12px 0)}.mat-badge-medium.mat-badge-overlap .mat-badge-content{margin:var(--mat-badge-container-overlap-offset, -12px)}.mat-badge-large .mat-badge-content{width:var(--mat-badge-legacy-large-size-container-size, unset);height:var(--mat-badge-legacy-large-size-container-size, unset);min-width:var(--mat-badge-large-size-container-size, 16px);min-height:var(--mat-badge-large-size-container-size, 16px);line-height:var(--mat-badge-large-size-line-height, 16px);padding:var(--mat-badge-large-size-container-padding, 0 4px);font-size:var(--mat-badge-large-size-text-size, var(--mat-sys-label-small-size));margin:var(--mat-badge-large-size-container-offset, -12px 0)}.mat-badge-large.mat-badge-overlap .mat-badge-content{margin:var(--mat-badge-large-size-container-overlap-offset, -12px)}\n"]
    }]
  }], null, null);
})();
var MatBadge = class _MatBadge {
  _ngZone = inject(NgZone);
  _elementRef = inject(ElementRef);
  _ariaDescriber = inject(AriaDescriber);
  _renderer = inject(Renderer2);
  _animationsDisabled = _animationsDisabled();
  _idGenerator = inject(_IdGenerator);
  /**
   * Theme color of the badge. This API is supported in M2 themes only, it
   * has no effect in M3 themes. For color customization in M3, see https://material.angular.dev/components/badge/styling.
   *
   * For information on applying color variants in M3, see
   * https://material.angular.dev/guide/material-2-theming#optional-add-backwards-compatibility-styles-for-color-variants
   */
  get color() {
    return this._color;
  }
  set color(value) {
    this._setColor(value);
    this._color = value;
  }
  _color = "primary";
  /** Whether the badge should overlap its contents or not */
  overlap = true;
  /** Whether the badge is disabled. */
  disabled;
  /**
   * Position the badge should reside.
   * Accepts any combination of 'above'|'below' and 'before'|'after'
   */
  position = "above after";
  /** The content for the badge */
  get content() {
    return this._content;
  }
  set content(newContent) {
    this._updateRenderedContent(newContent);
  }
  _content;
  /** Message used to describe the decorated element via aria-describedby */
  get description() {
    return this._description;
  }
  set description(newDescription) {
    this._updateDescription(newDescription);
  }
  _description;
  /** Size of the badge. Can be 'small', 'medium', or 'large'. */
  size = "medium";
  /** Whether the badge is hidden. */
  hidden;
  /** Visible badge element. */
  _badgeElement;
  /** Inline badge description. Used when the badge is applied to non-interactive host elements. */
  _inlineBadgeDescription;
  /** Whether the OnInit lifecycle hook has run yet */
  _isInitialized = false;
  /** InteractivityChecker to determine if the badge host is focusable. */
  _interactivityChecker = inject(InteractivityChecker);
  _document = inject(DOCUMENT);
  constructor() {
    const styleLoader = inject(_CdkPrivateStyleLoader);
    styleLoader.load(_MatBadgeStyleLoader);
    styleLoader.load(_VisuallyHiddenLoader);
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      const nativeElement = this._elementRef.nativeElement;
      if (nativeElement.nodeType !== nativeElement.ELEMENT_NODE) {
        throw Error("matBadge must be attached to an element node.");
      }
      const tagName = inject(HOST_TAG_NAME);
      if (tagName.toLowerCase() === "mat-icon" && nativeElement.getAttribute("aria-hidden") === "true") {
        console.warn(`Detected a matBadge on an "aria-hidden" "<mat-icon>". Consider setting aria-hidden="false" in order to surface the information assistive technology.
${nativeElement.outerHTML}`);
      }
    }
  }
  /** Whether the badge is above the host or not */
  isAbove() {
    return this.position.indexOf("below") === -1;
  }
  /** Whether the badge is after the host or not */
  isAfter() {
    return this.position.indexOf("before") === -1;
  }
  /**
   * Gets the element into which the badge's content is being rendered. Undefined if the element
   * hasn't been created (e.g. if the badge doesn't have content).
   */
  getBadgeElement() {
    return this._badgeElement;
  }
  ngOnInit() {
    this._clearExistingBadges();
    if (this.content && !this._badgeElement) {
      this._badgeElement = this._createBadgeElement();
      this._updateRenderedContent(this.content);
    }
    this._isInitialized = true;
  }
  ngOnDestroy() {
    if (this._renderer.destroyNode) {
      this._renderer.destroyNode(this._badgeElement);
      this._inlineBadgeDescription?.remove();
    }
    this._ariaDescriber.removeDescription(this._elementRef.nativeElement, this.description);
  }
  /** Gets whether the badge's host element is interactive. */
  _isHostInteractive() {
    return this._interactivityChecker.isFocusable(this._elementRef.nativeElement, {
      ignoreVisibility: true
    });
  }
  /** Creates the badge element */
  _createBadgeElement() {
    const badgeElement = this._renderer.createElement("span");
    const activeClass = "mat-badge-active";
    badgeElement.setAttribute("id", this._idGenerator.getId("mat-badge-content-"));
    badgeElement.setAttribute("aria-hidden", "true");
    badgeElement.classList.add(BADGE_CONTENT_CLASS);
    if (this._animationsDisabled) {
      badgeElement.classList.add("_mat-animation-noopable");
    }
    this._elementRef.nativeElement.appendChild(badgeElement);
    if (typeof requestAnimationFrame === "function" && !this._animationsDisabled) {
      this._ngZone.runOutsideAngular(() => {
        requestAnimationFrame(() => {
          badgeElement.classList.add(activeClass);
        });
      });
    } else {
      badgeElement.classList.add(activeClass);
    }
    return badgeElement;
  }
  /** Update the text content of the badge element in the DOM, creating the element if necessary. */
  _updateRenderedContent(newContent) {
    const newContentNormalized = `${newContent ?? ""}`.trim();
    if (this._isInitialized && newContentNormalized && !this._badgeElement) {
      this._badgeElement = this._createBadgeElement();
    }
    if (this._badgeElement) {
      this._badgeElement.textContent = newContentNormalized;
    }
    this._content = newContentNormalized;
  }
  /** Updates the host element's aria description via AriaDescriber. */
  _updateDescription(newDescription) {
    this._ariaDescriber.removeDescription(this._elementRef.nativeElement, this.description);
    if (!newDescription || this._isHostInteractive()) {
      this._removeInlineDescription();
    }
    this._description = newDescription;
    if (this._isHostInteractive()) {
      this._ariaDescriber.describe(this._elementRef.nativeElement, newDescription);
    } else {
      this._updateInlineDescription();
    }
  }
  _updateInlineDescription() {
    if (!this._inlineBadgeDescription) {
      this._inlineBadgeDescription = this._document.createElement("span");
      this._inlineBadgeDescription.classList.add("cdk-visually-hidden");
    }
    this._inlineBadgeDescription.textContent = this.description;
    this._badgeElement?.appendChild(this._inlineBadgeDescription);
  }
  _removeInlineDescription() {
    this._inlineBadgeDescription?.remove();
    this._inlineBadgeDescription = void 0;
  }
  /** Adds css theme class given the color to the component host */
  _setColor(colorPalette) {
    const classList = this._elementRef.nativeElement.classList;
    classList.remove(`mat-badge-${this._color}`);
    if (colorPalette) {
      classList.add(`mat-badge-${colorPalette}`);
    }
  }
  /** Clears any existing badges that might be left over from server-side rendering. */
  _clearExistingBadges() {
    const badges = this._elementRef.nativeElement.querySelectorAll(`:scope > .${BADGE_CONTENT_CLASS}`);
    for (const badgeElement of Array.from(badges)) {
      if (badgeElement !== this._badgeElement) {
        badgeElement.remove();
      }
    }
  }
  static \u0275fac = function MatBadge_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatBadge)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatBadge,
    selectors: [["", "matBadge", ""]],
    hostAttrs: [1, "mat-badge"],
    hostVars: 20,
    hostBindings: function MatBadge_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("mat-badge-overlap", ctx.overlap)("mat-badge-above", ctx.isAbove())("mat-badge-below", !ctx.isAbove())("mat-badge-before", !ctx.isAfter())("mat-badge-after", ctx.isAfter())("mat-badge-small", ctx.size === "small")("mat-badge-medium", ctx.size === "medium")("mat-badge-large", ctx.size === "large")("mat-badge-hidden", ctx.hidden || !ctx.content)("mat-badge-disabled", ctx.disabled);
      }
    },
    inputs: {
      color: [0, "matBadgeColor", "color"],
      overlap: [2, "matBadgeOverlap", "overlap", booleanAttribute],
      disabled: [2, "matBadgeDisabled", "disabled", booleanAttribute],
      position: [0, "matBadgePosition", "position"],
      content: [0, "matBadge", "content"],
      description: [0, "matBadgeDescription", "description"],
      size: [0, "matBadgeSize", "size"],
      hidden: [2, "matBadgeHidden", "hidden", booleanAttribute]
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatBadge, [{
    type: Directive,
    args: [{
      selector: "[matBadge]",
      host: {
        "class": "mat-badge",
        "[class.mat-badge-overlap]": "overlap",
        "[class.mat-badge-above]": "isAbove()",
        "[class.mat-badge-below]": "!isAbove()",
        "[class.mat-badge-before]": "!isAfter()",
        "[class.mat-badge-after]": "isAfter()",
        "[class.mat-badge-small]": 'size === "small"',
        "[class.mat-badge-medium]": 'size === "medium"',
        "[class.mat-badge-large]": 'size === "large"',
        "[class.mat-badge-hidden]": "hidden || !content",
        "[class.mat-badge-disabled]": "disabled"
      }
    }]
  }], () => [], {
    color: [{
      type: Input,
      args: ["matBadgeColor"]
    }],
    overlap: [{
      type: Input,
      args: [{
        alias: "matBadgeOverlap",
        transform: booleanAttribute
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        alias: "matBadgeDisabled",
        transform: booleanAttribute
      }]
    }],
    position: [{
      type: Input,
      args: ["matBadgePosition"]
    }],
    content: [{
      type: Input,
      args: ["matBadge"]
    }],
    description: [{
      type: Input,
      args: ["matBadgeDescription"]
    }],
    size: [{
      type: Input,
      args: ["matBadgeSize"]
    }],
    hidden: [{
      type: Input,
      args: [{
        alias: "matBadgeHidden",
        transform: booleanAttribute
      }]
    }]
  });
})();
var MatBadgeModule = class _MatBadgeModule {
  static \u0275fac = function MatBadgeModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatBadgeModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MatBadgeModule,
    imports: [A11yModule, MatCommonModule, MatBadge, _MatBadgeStyleLoader],
    exports: [MatBadge, MatCommonModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [A11yModule, MatCommonModule, MatCommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatBadgeModule, [{
    type: NgModule,
    args: [{
      // Note: we _shouldn't_ have to import `_MatBadgeStyleLoader`,
      // but it seems to be necessary for tests.
      imports: [A11yModule, MatCommonModule, MatBadge, _MatBadgeStyleLoader],
      exports: [MatBadge, MatCommonModule]
    }]
  }], null, null);
})();

// src/app/features/formateur/dashboard/formateur-dashboard.component.ts
function FormateurDashboardComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "mat-spinner", 4);
    \u0275\u0275elementEnd();
  }
}
function FormateurDashboardComponent_Conditional_6_th_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 22);
    \u0275\u0275text(1, "Mati\xE8re");
    \u0275\u0275elementEnd();
  }
}
function FormateurDashboardComponent_Conditional_6_td_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r1.matiere);
  }
}
function FormateurDashboardComponent_Conditional_6_th_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 22);
    \u0275\u0275text(1, "Date");
    \u0275\u0275elementEnd();
  }
}
function FormateurDashboardComponent_Conditional_6_td_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r2.date);
  }
}
function FormateurDashboardComponent_Conditional_6_th_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 22);
    \u0275\u0275text(1, "Heure");
    \u0275\u0275elementEnd();
  }
}
function FormateurDashboardComponent_Conditional_6_td_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r3.heure);
  }
}
function FormateurDashboardComponent_Conditional_6_th_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 22);
    \u0275\u0275text(1, "Salle");
    \u0275\u0275elementEnd();
  }
}
function FormateurDashboardComponent_Conditional_6_td_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r4.salle);
  }
}
function FormateurDashboardComponent_Conditional_6_th_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 22);
    \u0275\u0275text(1, "Formation");
    \u0275\u0275elementEnd();
  }
}
function FormateurDashboardComponent_Conditional_6_td_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r5.formation);
  }
}
function FormateurDashboardComponent_Conditional_6_tr_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 24);
  }
}
function FormateurDashboardComponent_Conditional_6_tr_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 25);
  }
}
function FormateurDashboardComponent_Conditional_6_tr_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 26)(1, "td", 27);
    \u0275\u0275text(2, " Aucun cours cette semaine ");
    \u0275\u0275elementEnd()();
  }
}
function FormateurDashboardComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 5);
    \u0275\u0275text(1, "Tableau de bord Formateur");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 6)(3, "mat-card")(4, "mat-card-header")(5, "mat-icon", 7);
    \u0275\u0275text(6, "school");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-card-title");
    \u0275\u0275text(8, "Cours cette semaine");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "mat-card-content")(10, "div", 8);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "mat-card")(13, "mat-card-header")(14, "mat-icon", 7);
    \u0275\u0275text(15, "group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "mat-card-title");
    \u0275\u0275text(17, "\xC9tudiants suivis");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "mat-card-content")(19, "div", 8);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "mat-card")(22, "mat-card-header")(23, "mat-icon", 9);
    \u0275\u0275text(24, "assignment_late");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "mat-card-title", 10);
    \u0275\u0275text(26, " \xC9valuations \xE0 corriger ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "mat-card-content")(28, "div", 8);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(30, "mat-card")(31, "mat-card-header")(32, "mat-card-title");
    \u0275\u0275text(33, "Planning de la semaine");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "mat-card-content")(35, "table", 11);
    \u0275\u0275elementContainerStart(36, 12);
    \u0275\u0275template(37, FormateurDashboardComponent_Conditional_6_th_37_Template, 2, 0, "th", 13)(38, FormateurDashboardComponent_Conditional_6_td_38_Template, 2, 1, "td", 14);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(39, 15);
    \u0275\u0275template(40, FormateurDashboardComponent_Conditional_6_th_40_Template, 2, 0, "th", 13)(41, FormateurDashboardComponent_Conditional_6_td_41_Template, 2, 1, "td", 14);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(42, 16);
    \u0275\u0275template(43, FormateurDashboardComponent_Conditional_6_th_43_Template, 2, 0, "th", 13)(44, FormateurDashboardComponent_Conditional_6_td_44_Template, 2, 1, "td", 14);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(45, 17);
    \u0275\u0275template(46, FormateurDashboardComponent_Conditional_6_th_46_Template, 2, 0, "th", 13)(47, FormateurDashboardComponent_Conditional_6_td_47_Template, 2, 1, "td", 14);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(48, 18);
    \u0275\u0275template(49, FormateurDashboardComponent_Conditional_6_th_49_Template, 2, 0, "th", 13)(50, FormateurDashboardComponent_Conditional_6_td_50_Template, 2, 1, "td", 14);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(51, FormateurDashboardComponent_Conditional_6_tr_51_Template, 1, 0, "tr", 19)(52, FormateurDashboardComponent_Conditional_6_tr_52_Template, 1, 0, "tr", 20)(53, FormateurDashboardComponent_Conditional_6_tr_53_Template, 3, 0, "tr", 21);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate1(" ", ctx_r5.nbCoursSemaine(), " ");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", ctx_r5.nbEtudiantsSuivis(), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("matBadge", ctx_r5.nbEvalsACorreger())("matBadgeHidden", ctx_r5.nbEvalsACorreger() === 0);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("color", ctx_r5.nbEvalsACorreger() > 0 ? "#d32f2f" : "inherit");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r5.nbEvalsACorreger(), " ");
    \u0275\u0275advance(6);
    \u0275\u0275property("dataSource", ctx_r5.planning());
    \u0275\u0275advance(16);
    \u0275\u0275property("matHeaderRowDef", ctx_r5.planningCols);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r5.planningCols);
  }
}
var FormateurDashboardComponent = class _FormateurDashboardComponent {
  formationSvc = inject(FormationService);
  snackBar = inject(MatSnackBar);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  nbCoursSemaine = signal(0, ...ngDevMode ? [{ debugName: "nbCoursSemaine" }] : []);
  nbEtudiantsSuivis = signal(0, ...ngDevMode ? [{ debugName: "nbEtudiantsSuivis" }] : []);
  nbEvalsACorreger = signal(0, ...ngDevMode ? [{ debugName: "nbEvalsACorreger" }] : []);
  planning = signal([], ...ngDevMode ? [{ debugName: "planning" }] : []);
  planningCols = ["matiere", "date", "heure", "salle", "formation"];
  ngOnInit() {
    this.formationSvc.findAll().subscribe({
      next: (formations) => {
        const nbEtudiants = formations.reduce((sum, f) => sum + (f.nbFormesH ?? 0) + (f.nbFormesF ?? 0), 0);
        this.nbEtudiantsSuivis.set(nbEtudiants);
        if (!formations.length) {
          this.loading.set(false);
          return;
        }
        const cours$ = forkJoin(formations.map((f) => this.formationSvc.getCours(f.id)));
        const evals$ = forkJoin(formations.map((f) => this.formationSvc.getEvaluations(f.id)));
        forkJoin({ coursArrays: cours$, evalsArrays: evals$ }).subscribe({
          next: ({ coursArrays, evalsArrays }) => {
            const allEvals = evalsArrays.flat();
            const { start, end } = this.weekBounds();
            const planning = [];
            coursArrays.forEach((coursList, fi) => {
              const formationName = formations[fi].intitule;
              coursList.forEach((c) => {
                if (!c.dateHeure)
                  return;
                const d = new Date(c.dateHeure);
                if (d >= start && d <= end) {
                  planning.push({
                    matiere: c.matiere ?? c.intitule,
                    date: d.toLocaleDateString("fr-FR"),
                    heure: d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
                    salle: c.salle ?? "\u2014",
                    formation: formationName
                  });
                }
              });
            });
            this.nbCoursSemaine.set(planning.length);
            this.nbEvalsACorreger.set(allEvals.filter((e) => e.statut !== "CORRIGEE").length);
            this.planning.set(planning);
            this.loading.set(false);
          },
          error: () => {
            this.snackBar.open("Erreur lors du chargement des donn\xE9es", "Fermer", { duration: 4e3 });
            this.loading.set(false);
          }
        });
      },
      error: () => {
        this.snackBar.open("Erreur lors du chargement des formations", "Fermer", { duration: 4e3 });
        this.loading.set(false);
      }
    });
  }
  weekBounds() {
    const now = /* @__PURE__ */ new Date();
    const day = now.getDay();
    const monday = new Date(now);
    monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1));
    monday.setHours(0, 0, 0, 0);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    sunday.setHours(23, 59, 59, 999);
    return { start: monday, end: sunday };
  }
  static \u0275fac = function FormateurDashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormateurDashboardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FormateurDashboardComponent, selectors: [["app-formateur-dashboard"]], decls: 7, vars: 1, consts: [[2, "display", "flex", "flex-direction", "column", "height", "100vh"], [2, "display", "flex", "flex", "1", "overflow", "hidden"], [2, "flex", "1", "padding", "24px", "overflow-y", "auto"], [2, "display", "flex", "justify-content", "center", "padding", "64px"], ["diameter", "48"], [2, "margin", "0 0 24px"], [2, "display", "grid", "grid-template-columns", "repeat(3, 1fr)", "gap", "16px", "margin-bottom", "24px"], ["mat-card-avatar", "", "color", "primary"], [2, "font-size", "3rem", "font-weight", "700", "text-align", "center", "padding", "16px 0"], ["mat-card-avatar", "", "color", "warn"], ["matBadgeColor", "warn", 3, "matBadge", "matBadgeHidden"], ["mat-table", "", 2, "width", "100%", 3, "dataSource"], ["matColumnDef", "matiere"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "date"], ["matColumnDef", "heure"], ["matColumnDef", "salle"], ["matColumnDef", "formation"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["class", "mat-row", 4, "matNoDataRow"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-row", ""], ["mat-row", ""], [1, "mat-row"], ["colspan", "5", 1, "mat-cell", 2, "text-align", "center", "padding", "16px", "color", "#888"]], template: function FormateurDashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-header");
      \u0275\u0275elementStart(2, "div", 1);
      \u0275\u0275element(3, "app-sidebar");
      \u0275\u0275elementStart(4, "div", 2);
      \u0275\u0275conditionalCreate(5, FormateurDashboardComponent_Conditional_5_Template, 2, 0, "div", 3)(6, FormateurDashboardComponent_Conditional_6_Template, 54, 10);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.loading() ? 5 : 6);
    }
  }, dependencies: [
    CommonModule,
    MatCardModule,
    MatCard,
    MatCardAvatar,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatIconModule,
    MatIcon,
    MatBadgeModule,
    MatBadge,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    MatSnackBarModule,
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
    MatNoDataRow,
    HeaderComponent,
    SidebarComponent
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormateurDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-formateur-dashboard", standalone: true, imports: [
      CommonModule,
      MatCardModule,
      MatIconModule,
      MatBadgeModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      MatTableModule,
      HeaderComponent,
      SidebarComponent
    ], template: `<div style="display: flex; flex-direction: column; height: 100vh">
  <app-header></app-header>
  <div style="display: flex; flex: 1; overflow: hidden">
    <app-sidebar></app-sidebar>
    <div style="flex: 1; padding: 24px; overflow-y: auto">

      @if (loading()) {
        <div style="display: flex; justify-content: center; padding: 64px">
          <mat-spinner diameter="48"></mat-spinner>
        </div>
      } @else {

        <h2 style="margin: 0 0 24px">Tableau de bord Formateur</h2>

        <!-- Ligne 1 : 3 KPI cards -->
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px">

          <mat-card>
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">school</mat-icon>
              <mat-card-title>Cours cette semaine</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div style="font-size: 3rem; font-weight: 700; text-align: center; padding: 16px 0">
                {{ nbCoursSemaine() }}
              </div>
            </mat-card-content>
          </mat-card>

          <mat-card>
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">group</mat-icon>
              <mat-card-title>\xC9tudiants suivis</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div style="font-size: 3rem; font-weight: 700; text-align: center; padding: 16px 0">
                {{ nbEtudiantsSuivis() }}
              </div>
            </mat-card-content>
          </mat-card>

          <mat-card>
            <mat-card-header>
              <mat-icon mat-card-avatar color="warn">assignment_late</mat-icon>
              <mat-card-title
                [matBadge]="nbEvalsACorreger()"
                matBadgeColor="warn"
                [matBadgeHidden]="nbEvalsACorreger() === 0">
                \xC9valuations \xE0 corriger
              </mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div style="font-size: 3rem; font-weight: 700; text-align: center; padding: 16px 0"
                   [style.color]="nbEvalsACorreger() > 0 ? '#d32f2f' : 'inherit'">
                {{ nbEvalsACorreger() }}
              </div>
            </mat-card-content>
          </mat-card>
        </div>

        <!-- Ligne 2 : Planning semaine -->
        <mat-card>
          <mat-card-header>
            <mat-card-title>Planning de la semaine</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <table mat-table [dataSource]="planning()" style="width: 100%">
              <ng-container matColumnDef="matiere">
                <th mat-header-cell *matHeaderCellDef>Mati\xE8re</th>
                <td mat-cell *matCellDef="let row">{{ row.matiere }}</td>
              </ng-container>
              <ng-container matColumnDef="date">
                <th mat-header-cell *matHeaderCellDef>Date</th>
                <td mat-cell *matCellDef="let row">{{ row.date }}</td>
              </ng-container>
              <ng-container matColumnDef="heure">
                <th mat-header-cell *matHeaderCellDef>Heure</th>
                <td mat-cell *matCellDef="let row">{{ row.heure }}</td>
              </ng-container>
              <ng-container matColumnDef="salle">
                <th mat-header-cell *matHeaderCellDef>Salle</th>
                <td mat-cell *matCellDef="let row">{{ row.salle }}</td>
              </ng-container>
              <ng-container matColumnDef="formation">
                <th mat-header-cell *matHeaderCellDef>Formation</th>
                <td mat-cell *matCellDef="let row">{{ row.formation }}</td>
              </ng-container>
              <tr mat-header-row *matHeaderRowDef="planningCols"></tr>
              <tr mat-row *matRowDef="let row; columns: planningCols"></tr>
              <tr class="mat-row" *matNoDataRow>
                <td class="mat-cell" colspan="5" style="text-align: center; padding: 16px; color: #888">
                  Aucun cours cette semaine
                </td>
              </tr>
            </table>
          </mat-card-content>
        </mat-card>
      }
    </div>
  </div>
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FormateurDashboardComponent, { className: "FormateurDashboardComponent", filePath: "src/app/features/formateur/dashboard/formateur-dashboard.component.ts", lineNumber: 35 });
})();
export {
  FormateurDashboardComponent
};
//# sourceMappingURL=chunk-WTM25UJ3.js.map
