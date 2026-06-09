import "./chunk-WDMUDEB6.js";

// src/app/features/etudiant/etudiant.routes.ts
var ETUDIANT_ROUTES = [
  { path: "", redirectTo: "dashboard", pathMatch: "full" },
  {
    path: "dashboard",
    loadComponent: () => import("./chunk-FLISWD2N.js").then((m) => m.EtudiantDashboardComponent)
  },
  {
    path: "notes",
    loadComponent: () => import("./chunk-TULJ4EMN.js").then((m) => m.EtudiantNotesComponent)
  },
  {
    path: "stages",
    loadComponent: () => import("./chunk-YOJCUN56.js").then((m) => m.EtudiantStagesComponent)
  },
  {
    path: "cours",
    loadComponent: () => import("./chunk-MWT3RSJG.js").then((m) => m.EtudiantCoursComponent)
  }
];
export {
  ETUDIANT_ROUTES
};
//# sourceMappingURL=chunk-LWUHFU6X.js.map
