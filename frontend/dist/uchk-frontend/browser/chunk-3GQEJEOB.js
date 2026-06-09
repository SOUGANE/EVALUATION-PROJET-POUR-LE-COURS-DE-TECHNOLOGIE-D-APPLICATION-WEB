import "./chunk-WDMUDEB6.js";

// src/app/features/formateur/formateur.routes.ts
var FORMATEUR_ROUTES = [
  { path: "", redirectTo: "dashboard", pathMatch: "full" },
  {
    path: "dashboard",
    loadComponent: () => import("./chunk-WTM25UJ3.js").then((m) => m.FormateurDashboardComponent)
  },
  {
    path: "cours",
    loadComponent: () => import("./chunk-G3HXS7VZ.js").then((m) => m.FormateurCoursComponent)
  }
];
export {
  FORMATEUR_ROUTES
};
//# sourceMappingURL=chunk-3GQEJEOB.js.map
