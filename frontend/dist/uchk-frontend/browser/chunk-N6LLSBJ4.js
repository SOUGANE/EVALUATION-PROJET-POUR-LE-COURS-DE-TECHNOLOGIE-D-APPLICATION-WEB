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

// src/app/core/services/admin.service.ts
var AdminService = class _AdminService {
  http = inject(HttpClient);
  API = `${environment.apiUrl}/admin`;
  // ── Courrier ──────────────────────────────────────────────
  getCourriers(sens) {
    const params = sens ? `?sens=${sens}` : "";
    return this.http.get(`${this.API}/courrier${params}`).pipe(map((r) => r.data));
  }
  getCourrierById(id) {
    return this.http.get(`${this.API}/courrier/${id}`).pipe(map((r) => r.data));
  }
  createCourrier(courrier) {
    return this.http.post(`${this.API}/courrier`, courrier).pipe(map((r) => r.data));
  }
  updateCourrier(id, courrier) {
    return this.http.put(`${this.API}/courrier/${id}`, courrier).pipe(map((r) => r.data));
  }
  deleteCourrier(id) {
    return this.http.delete(`${this.API}/courrier/${id}`);
  }
  // ── Budget ────────────────────────────────────────────────
  getBudgetByAnnee(annee) {
    return this.http.get(`${this.API}/budget/${annee}`).pipe(map((r) => r.data));
  }
  createBudgetLigne(ligne) {
    return this.http.post(`${this.API}/budget`, ligne).pipe(map((r) => r.data));
  }
  updateBudgetLigne(id, ligne) {
    return this.http.put(`${this.API}/budget/${id}`, ligne).pipe(map((r) => r.data));
  }
  deleteBudgetLigne(id) {
    return this.http.delete(`${this.API}/budget/${id}`);
  }
  // ── Documents ─────────────────────────────────────────────
  getDocuments(type) {
    const params = type ? `?type=${type}` : "";
    return this.http.get(`${this.API}/documents${params}`).pipe(map((r) => r.data));
  }
  createDocument(doc) {
    return this.http.post(`${this.API}/documents`, doc).pipe(map((r) => r.data));
  }
  deleteDocument(id) {
    return this.http.delete(`${this.API}/documents/${id}`);
  }
  // ── RH ────────────────────────────────────────────────────
  getFormateurs() {
    return this.http.get(`${this.API}/personnel/formateurs`).pipe(map((r) => r.data));
  }
  // ── Stats ─────────────────────────────────────────────────
  getStats() {
    return this.http.get(`${this.API}/stats`).pipe(map((r) => r.data));
  }
  static \u0275fac = function AdminService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminService, factory: _AdminService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  AdminService
};
//# sourceMappingURL=chunk-N6LLSBJ4.js.map
