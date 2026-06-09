import "./chunk-WDMUDEB6.js";

// src/app/features/insertion/insertion.routes.ts
var INSERTION_ROUTES = [
  { path: "", redirectTo: "dashboard", pathMatch: "full" },
  {
    path: "dashboard",
    loadComponent: () => import("./chunk-DXHOGUHK.js").then((m) => m.InsertionDashboardComponent)
  },
  {
    path: "stages",
    loadComponent: () => import("./chunk-26T42RMB.js").then((m) => m.InsertionStagesComponent)
  }
];
export {
  INSERTION_ROUTES
};
//# sourceMappingURL=chunk-HMZWZJLQ.js.map
