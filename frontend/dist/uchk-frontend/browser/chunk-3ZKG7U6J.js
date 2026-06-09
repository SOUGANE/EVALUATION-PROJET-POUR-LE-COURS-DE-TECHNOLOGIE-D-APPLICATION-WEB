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

// src/app/core/services/etudiant.service.ts
var EtudiantService = class _EtudiantService {
  http = inject(HttpClient);
  API = `${environment.apiUrl}/etudiants`;
  findAll(page = 0, size = 20) {
    return this.http.get(`${this.API}?page=${page}&size=${size}`).pipe(map((r) => r.data));
  }
  findById(id) {
    return this.http.get(`${this.API}/${id}`).pipe(map((r) => r.data));
  }
  create(etudiant) {
    return this.http.post(this.API, etudiant).pipe(map((r) => r.data));
  }
  update(id, etudiant) {
    return this.http.put(`${this.API}/${id}`, etudiant).pipe(map((r) => r.data));
  }
  delete(id) {
    return this.http.delete(`${this.API}/${id}`);
  }
  getNotes(id) {
    return this.http.get(`${this.API}/${id}/notes`).pipe(map((r) => r.data));
  }
  getMoyenne(id) {
    return this.http.get(`${this.API}/${id}/moyenne`).pipe(map((r) => r.data));
  }
  getStages(id) {
    return this.http.get(`${this.API}/${id}/stages`).pipe(map((r) => r.data));
  }
  getCours(id) {
    return this.http.get(`${this.API}/${id}/cours`).pipe(map((r) => r.data));
  }
  static \u0275fac = function EtudiantService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EtudiantService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _EtudiantService, factory: _EtudiantService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EtudiantService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  EtudiantService
};
//# sourceMappingURL=chunk-3ZKG7U6J.js.map
