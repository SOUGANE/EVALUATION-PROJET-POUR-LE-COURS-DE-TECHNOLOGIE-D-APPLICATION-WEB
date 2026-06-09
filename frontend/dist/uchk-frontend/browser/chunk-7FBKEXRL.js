import "./chunk-WDMUDEB6.js";

// src/app/features/admin/admin.routes.ts
var ADMIN_ROUTES = [
  { path: "", redirectTo: "dashboard", pathMatch: "full" },
  {
    path: "dashboard",
    loadComponent: () => import("./chunk-KHHLOPNO.js").then((m) => m.AdminDashboardComponent)
  },
  {
    path: "courrier",
    loadComponent: () => import("./chunk-6PT5J5IE.js").then((m) => m.AdminCourrierComponent)
  },
  {
    path: "budget",
    loadComponent: () => import("./chunk-5PAWXYUH.js").then((m) => m.AdminBudgetComponent)
  },
  {
    path: "documents",
    loadComponent: () => import("./chunk-OH62FG7R.js").then((m) => m.AdminDocumentsComponent)
  },
  {
    path: "rh",
    loadComponent: () => import("./chunk-4MY4JR6H.js").then((m) => m.AdminRhComponent)
  },
  {
    path: "utilisateurs",
    loadComponent: () => import("./chunk-363VVBLL.js").then((m) => m.AdminUtilisateursComponent)
  }
];
export {
  ADMIN_ROUTES
};
//# sourceMappingURL=chunk-7FBKEXRL.js.map
