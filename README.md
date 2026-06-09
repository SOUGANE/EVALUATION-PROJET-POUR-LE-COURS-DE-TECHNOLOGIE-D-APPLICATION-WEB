# Système d'information UCHK

Système d'information complet de l'**Université Cheikh Hamidou Kane** (UCHK), couvrant la gestion des formations, des étudiants, de l'insertion professionnelle et de la communication institutionnelle.

---

## Description du projet

Le SI UNCHK est une application web full-stack permettant à l'université de gérer :
- Les **formations** et leurs cours, emplois du temps et évaluations
- Les **étudiants** (notes, relevés de notes, stages, diplômes)
- L'**administration** (courrier, documents, budget)
- La **communication** (comptes rendus de réunion, notifications)
- L'**insertion professionnelle** (stages, partenaires entreprises, statistiques)

Six rôles utilisateurs sont supportés : `ADMIN`, `ENSEIGNANT`, `ENSEIGNANT_ASSOCIE`, `TUTEUR`, `ETUDIANT`, `APPUI_INSERTION`.

---

## Prérequis

| Outil | Version minimale |
|-------|-----------------|
| Java (JDK) | 21 |
| Maven | 3.9+ |
| Node.js | 20+ |
| npm | 10+ |
| Angular CLI | 20 |
| MySQL | 8.0 |

---

## Installation

### 1. Base de données

```bash
mysql -u root -p < database/init.sql
```

Crée la base `uchk_db` avec les 18 tables, les index et des données de test.

> Compte admin de test : `admin@uchk.sn` / `admin123`

### 2. Backend (Spring Boot)

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Le serveur démarre sur **http://localhost:8080**.

Pour surcharger la configuration locale (sans modifier `application.properties`) :

```bash
cp src/main/resources/application.properties \
   src/main/resources/application-local.properties
# éditer application-local.properties puis :
mvn spring-boot:run -Dspring-boot.run.profiles=local
```

### 3. Frontend (Angular)

```bash
cd frontend
npm install
ng serve
```

L'application est disponible sur **http://localhost:4200**.

---

## Endpoints REST principaux

### Authentification

| Méthode | Route | Rôle requis | Description |
|---------|-------|-------------|-------------|
| POST | `/api/auth/login` | PUBLIC | Connexion — retourne un JWT |
| POST | `/api/auth/register` | PUBLIC | Création de compte |

### Étudiants

| Méthode | Route | Rôle requis | Description |
|---------|-------|-------------|-------------|
| GET | `/api/etudiants` | ADMIN | Liste paginée |
| GET | `/api/etudiants/{id}` | ADMIN, ETUDIANT | Fiche étudiant |
| POST | `/api/etudiants` | ADMIN | Créer un étudiant |
| PUT | `/api/etudiants/{id}` | ADMIN | Modifier |
| DELETE | `/api/etudiants/{id}` | ADMIN | Supprimer |
| GET | `/api/etudiants/{id}/notes` | ADMIN, ETUDIANT | Notes de l'étudiant |
| GET | `/api/etudiants/{id}/moyenne` | ADMIN, ETUDIANT | Moyenne générale |
| GET | `/api/etudiants/{id}/stages` | ADMIN, ETUDIANT | Stages de l'étudiant |

### Formations

| Méthode | Route | Rôle requis | Description |
|---------|-------|-------------|-------------|
| GET | `/api/formations` | Tous (auth) | Liste des formations |
| GET | `/api/formations/{id}` | Tous (auth) | Détail formation |
| POST | `/api/formations` | ADMIN | Créer une formation |
| PUT | `/api/formations/{id}` | ADMIN | Modifier |
| DELETE | `/api/formations/{id}` | ADMIN | Supprimer |
| GET | `/api/formations/{id}/cours` | Tous (auth) | Cours de la formation |
| GET | `/api/formations/{id}/evaluations` | Tous (auth) | Évaluations |
| POST | `/api/formations/{id}/formateurs/{fid}` | ADMIN | Assigner un formateur |

### Administration

| Méthode | Route | Rôle requis | Description |
|---------|-------|-------------|-------------|
| GET | `/api/admin/courrier` | ADMIN | Liste courriers (filtre `?sens=`) |
| POST | `/api/admin/courrier` | ADMIN | Enregistrer un courrier |
| PUT | `/api/admin/courrier/{id}` | ADMIN | Modifier un courrier |
| DELETE | `/api/admin/courrier/{id}` | ADMIN | Supprimer un courrier |
| GET | `/api/admin/budget/{annee}` | ADMIN | Budget par année |
| POST | `/api/admin/budget` | ADMIN | Créer une ligne budgétaire |
| PUT | `/api/admin/budget/{id}` | ADMIN | Modifier une ligne |
| GET | `/api/admin/stats` | ADMIN | KPIs globaux |

### Communication

| Méthode | Route | Rôle requis | Description |
|---------|-------|-------------|-------------|
| GET | `/api/communication/comptes-rendus` | ADMIN, ENSEIGNANT, TUTEUR | Liste (filtre `?type=`) |
| POST | `/api/communication/comptes-rendus` | ADMIN, ENSEIGNANT | Créer un CR |
| PUT | `/api/communication/comptes-rendus/{id}` | ADMIN, ENSEIGNANT | Modifier |
| DELETE | `/api/communication/comptes-rendus/{id}` | ADMIN | Supprimer |

### Insertion professionnelle

| Méthode | Route | Rôle requis | Description |
|---------|-------|-------------|-------------|
| GET | `/api/insertion/stages` | ADMIN, APPUI_INSERTION | Liste (filtre `?statut=`) |
| POST | `/api/insertion/stages` | APPUI_INSERTION | Créer un stage |
| PUT | `/api/insertion/stages/{id}` | APPUI_INSERTION | Modifier |
| DELETE | `/api/insertion/stages/{id}` | APPUI_INSERTION | Supprimer |
| GET | `/api/insertion/partenaires` | ADMIN, APPUI_INSERTION | Liste partenaires |
| POST | `/api/insertion/partenaires` | APPUI_INSERTION | Créer un partenaire |
| GET | `/api/insertion/stats` | ADMIN, APPUI_INSERTION | Statistiques insertion |

### Exports

| Méthode | Route | Rôle requis | Description |
|---------|-------|-------------|-------------|
| GET | `/api/export/releve-notes/{id}` | ADMIN, ETUDIANT | PDF relevé de notes |
| GET | `/api/export/liste-etudiants/{formationId}` | ADMIN | PDF liste par formation |
| GET | `/api/export/stats-formations` | ADMIN | Excel statistiques formations |
| GET | `/api/export/registre-courrier/{annee}` | ADMIN | Excel registre courrier |

---

## Barème d'évaluation

| Critère | Points |
|---------|--------|
| Frontend (Angular — UI, navigation, composants) | 5 pts |
| Middleware (Spring Security, JWT, intercepteurs) | 5 pts |
| Backend (API REST, services, exports) | 5 pts |
| Livrables (documentation, scripts SQL, qualité du code) | 5 pts |
| **Total** | **20 pts** |

---

## Structure du projet

```
uchk-app/
├── backend/          # Spring Boot 3.2 — Java 21
├── frontend/         # Angular 20 + Angular Material
├── database/         # Scripts SQL (init.sql)
├── docs/             # Documentation technique```
