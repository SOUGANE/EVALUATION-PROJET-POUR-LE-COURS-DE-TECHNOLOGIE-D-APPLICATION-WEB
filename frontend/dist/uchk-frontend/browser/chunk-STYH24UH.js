import {
  environment
} from "./chunk-Y4E7QZQL.js";
import {
  HttpClient
} from "./chunk-ZWWRNPE3.js";
import {
  Injectable,
  inject,
  map,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-ROAZGC2F.js";

// src/app/core/services/insertion.service.ts
var InsertionService = class _InsertionService {
  http = inject(HttpClient);
  API = `${environment.apiUrl}/insertion`;
  // ── Stages ────────────────────────────────────────────────
  findAllStages(statut) {
    const params = statut ? `?statut=${statut}` : "";
    return this.http.get(`${this.API}/stages${params}`).pipe(map((r) => r.data));
  }
  findStageById(id) {
    return this.http.get(`${this.API}/stages/${id}`).pipe(map((r) => r.data));
  }
  createStage(stage) {
    return this.http.post(`${this.API}/stages`, stage).pipe(map((r) => r.data));
  }
  updateStage(id, stage) {
    return this.http.put(`${this.API}/stages/${id}`, stage).pipe(map((r) => r.data));
  }
  deleteStage(id) {
    return this.http.delete(`${this.API}/stages/${id}`);
  }
  // ── Partenaires ───────────────────────────────────────────
  findAllPartenaires() {
    return this.http.get(`${this.API}/partenaires`).pipe(map((r) => r.data));
  }
  createPartenaire(partenaire) {
    return this.http.post(`${this.API}/partenaires`, partenaire).pipe(map((r) => r.data));
  }
  updatePartenaire(id, partenaire) {
    return this.http.put(`${this.API}/partenaires/${id}`, partenaire).pipe(map((r) => r.data));
  }
  // ── Stats ─────────────────────────────────────────────────
  getStats() {
    return this.http.get(`${this.API}/stats`).pipe(map((r) => r.data));
  }
  static \u0275fac = function InsertionService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _InsertionService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _InsertionService, factory: _InsertionService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InsertionService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  InsertionService
};
//# sourceMappingURL=chunk-STYH24UH.js.map
