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

// src/app/core/services/formation.service.ts
var FormationService = class _FormationService {
  http = inject(HttpClient);
  API = `${environment.apiUrl}/formations`;
  findAll() {
    return this.http.get(this.API).pipe(map((r) => r.data));
  }
  findById(id) {
    return this.http.get(`${this.API}/${id}`).pipe(map((r) => r.data));
  }
  create(formation) {
    return this.http.post(this.API, formation).pipe(map((r) => r.data));
  }
  update(id, formation) {
    return this.http.put(`${this.API}/${id}`, formation).pipe(map((r) => r.data));
  }
  delete(id) {
    return this.http.delete(`${this.API}/${id}`);
  }
  getCours(id) {
    return this.http.get(`${this.API}/${id}/cours`).pipe(map((r) => r.data));
  }
  getEvaluations(id) {
    return this.http.get(`${this.API}/${id}/evaluations`).pipe(map((r) => r.data));
  }
  assignerFormateur(formationId, formateurId) {
    return this.http.post(`${this.API}/${formationId}/formateurs/${formateurId}`, {});
  }
  static \u0275fac = function FormationService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormationService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _FormationService, factory: _FormationService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormationService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  FormationService
};
//# sourceMappingURL=chunk-63WA65SN.js.map
