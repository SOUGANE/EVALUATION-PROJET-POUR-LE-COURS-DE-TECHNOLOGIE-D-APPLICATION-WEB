import "./chunk-WDMUDEB6.js";

// src/app/features/formation/formation.routes.ts
var FORMATION_ROUTES = [
  { path: "", redirectTo: "liste", pathMatch: "full" },
  {
    path: "liste",
    loadComponent: () => import("./chunk-UTTCRUGD.js").then((m) => m.FormationListeComponent)
  },
  {
    path: "detail/:id",
    loadComponent: () => import("./chunk-P4ZCPP6Y.js").then((m) => m.FormationDetailComponent)
  }
];
export {
  FORMATION_ROUTES
};
//# sourceMappingURL=chunk-LBJ75HLB.js.map
