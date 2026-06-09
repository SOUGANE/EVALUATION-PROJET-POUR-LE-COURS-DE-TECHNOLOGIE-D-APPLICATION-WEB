-- ============================================================
-- UNCHK — Script d'initialisation de la base de données
-- Université Cheikh Hamidou Kane
-- BCrypt("admin123")   = $2a$10$qgFpy3MGZjeBHUgPCGmhueLe7ZBTrpqU7QE/i4g5BOxO0tmwtLrGC
-- BCrypt("password123")= $2a$10$KX/sR8hBHtnivZmMqTtRSOQnR63fBJV43KQDDdIrzmaa25aeiTRNO
-- ============================================================

SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci;
SET CHARACTER SET utf8mb4;
SET collation_connection = utf8mb4_unicode_ci;

DROP DATABASE IF EXISTS uchk_db;
CREATE DATABASE uchk_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE uchk_db;

SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci;

-- ============================================================
-- TABLES (ordre strict pour respecter les FK)
-- ============================================================

-- 1. utilisateur — entité mère (JOINED inheritance JPA)
CREATE TABLE utilisateur (
    id                BIGINT        NOT NULL AUTO_INCREMENT,
    type_utilisateur  VARCHAR(31)   NOT NULL,
    nom               VARCHAR(100)  NOT NULL,
    prenom            VARCHAR(100)  NOT NULL,
    email             VARCHAR(255)  NOT NULL,
    mot_de_passe      VARCHAR(255)  NOT NULL,
    role              VARCHAR(50)   NOT NULL,
    actif             TINYINT(1)    NOT NULL DEFAULT 1,
    date_creation     DATETIME,
    PRIMARY KEY (id),
    UNIQUE KEY uq_utilisateur_email (email)
);

-- 2. formateur (hérite de utilisateur)
CREATE TABLE formateur (
    id              BIGINT        NOT NULL,
    matricule       VARCHAR(50),
    specialite      VARCHAR(255),
    type_formateur  VARCHAR(50),
    grade           VARCHAR(100),
    PRIMARY KEY (id),
    UNIQUE KEY uq_formateur_matricule (matricule),
    CONSTRAINT fk_formateur_utilisateur
        FOREIGN KEY (id) REFERENCES utilisateur(id) ON DELETE RESTRICT
);

-- 3. administrateur (hérite de utilisateur)
CREATE TABLE administrateur (
    id                   BIGINT        NOT NULL,
    service              VARCHAR(255),
    poste                VARCHAR(255),
    niveau_habilitation  VARCHAR(100),
    PRIMARY KEY (id),
    CONSTRAINT fk_administrateur_utilisateur
        FOREIGN KEY (id) REFERENCES utilisateur(id) ON DELETE RESTRICT
);

-- 4. formation
CREATE TABLE formation (
    id                   BIGINT        NOT NULL AUTO_INCREMENT,
    intitule             VARCHAR(255)  NOT NULL,
    type                 VARCHAR(100),
    niveau               VARCHAR(100),
    date_debut           DATE,
    date_fin             DATE,
    montant_financement  DOUBLE,
    type_financement     VARCHAR(100),
    nb_formes_h          INT,
    nb_formes_f          INT,
    PRIMARY KEY (id)
);

-- 5. etudiant (hérite de utilisateur, FK → formation)
CREATE TABLE etudiant (
    id                BIGINT        NOT NULL,
    ine               VARCHAR(50),
    date_naissance    DATE,
    annee_debut       VARCHAR(20),
    annee_sortie      VARCHAR(20),
    promo             VARCHAR(50),
    autres_formations VARCHAR(500),
    formation_id      BIGINT,
    PRIMARY KEY (id),
    UNIQUE KEY uq_etudiant_ine (ine),
    CONSTRAINT fk_etudiant_utilisateur
        FOREIGN KEY (id) REFERENCES utilisateur(id) ON DELETE RESTRICT,
    CONSTRAINT fk_etudiant_formation
        FOREIGN KEY (formation_id) REFERENCES formation(id) ON DELETE RESTRICT
);

-- 6. cours (FK → formation)
CREATE TABLE cours (
    id              BIGINT        NOT NULL AUTO_INCREMENT,
    intitule        VARCHAR(255)  NOT NULL,
    matiere         VARCHAR(255),
    volume_horaire  INT,
    salle           VARCHAR(100),
    date_heure      DATETIME,
    type            VARCHAR(50),
    formation_id    BIGINT,
    PRIMARY KEY (id),
    CONSTRAINT fk_cours_formation
        FOREIGN KEY (formation_id) REFERENCES formation(id) ON DELETE RESTRICT
);

-- 7. evaluation (FK → formation)
CREATE TABLE evaluation (
    id              BIGINT        NOT NULL AUTO_INCREMENT,
    type            VARCHAR(50),
    date            DATE,
    salle           VARCHAR(100),
    coefficient     DOUBLE,
    statut          VARCHAR(50),
    formation_id    BIGINT,
    PRIMARY KEY (id),
    CONSTRAINT fk_evaluation_formation
        FOREIGN KEY (formation_id) REFERENCES formation(id) ON DELETE RESTRICT
);

-- 8. note (FK → evaluation, FK → etudiant)
CREATE TABLE note (
    id              BIGINT        NOT NULL AUTO_INCREMENT,
    valeur          DOUBLE,
    mention         VARCHAR(50),
    date_saisie     DATE,
    evaluation_id   BIGINT,
    etudiant_id     BIGINT,
    PRIMARY KEY (id),
    CONSTRAINT fk_note_evaluation
        FOREIGN KEY (evaluation_id) REFERENCES evaluation(id) ON DELETE RESTRICT,
    CONSTRAINT fk_note_etudiant
        FOREIGN KEY (etudiant_id)   REFERENCES etudiant(id)   ON DELETE RESTRICT
);

-- 9. diplome (FK → etudiant)
CREATE TABLE diplome (
    id               BIGINT        NOT NULL AUTO_INCREMENT,
    intitule         VARCHAR(255),
    etablissement    VARCHAR(255),
    annee_obtention  INT,
    niveau           VARCHAR(100),
    etudiant_id      BIGINT,
    PRIMARY KEY (id),
    CONSTRAINT fk_diplome_etudiant
        FOREIGN KEY (etudiant_id) REFERENCES etudiant(id) ON DELETE RESTRICT
);

-- 10. partenaire
CREATE TABLE partenaire (
    id               BIGINT        NOT NULL AUTO_INCREMENT,
    raison_sociale   VARCHAR(255)  NOT NULL,
    secteur          VARCHAR(255),
    contact          VARCHAR(255),
    email            VARCHAR(255),
    type_partenariat VARCHAR(50),
    PRIMARY KEY (id)
);

-- 11. stage (FK → etudiant, FK → partenaire ON DELETE SET NULL)
CREATE TABLE stage (
    id               BIGINT        NOT NULL AUTO_INCREMENT,
    date_debut       DATE,
    date_fin         DATE,
    entreprise       VARCHAR(255),
    sujet            VARCHAR(500),
    bilan            TEXT,
    statut           VARCHAR(50),
    type_insertion   VARCHAR(50),
    registre_contact TEXT,
    etudiant_id      BIGINT,
    partenaire_id    BIGINT,
    PRIMARY KEY (id),
    CONSTRAINT fk_stage_etudiant
        FOREIGN KEY (etudiant_id)   REFERENCES etudiant(id)   ON DELETE RESTRICT,
    CONSTRAINT fk_stage_partenaire
        FOREIGN KEY (partenaire_id) REFERENCES partenaire(id) ON DELETE SET NULL
);

-- 12. compte_rendu (FK → formation, nullable)
CREATE TABLE compte_rendu (
    id              BIGINT        NOT NULL AUTO_INCREMENT,
    type            VARCHAR(50),
    titre           VARCHAR(500),
    date_reunion    DATETIME,
    lieu            VARCHAR(255),
    contenu         TEXT,
    statut          VARCHAR(50),
    formation_id    BIGINT,
    PRIMARY KEY (id),
    CONSTRAINT fk_cr_formation
        FOREIGN KEY (formation_id) REFERENCES formation(id) ON DELETE SET NULL
);

-- 13. document (FK → utilisateur)
CREATE TABLE document (
    id              BIGINT        NOT NULL AUTO_INCREMENT,
    type            VARCHAR(50),
    reference       VARCHAR(100),
    date_creation   DATE,
    chemin_fichier  VARCHAR(500),
    niveau_acces    VARCHAR(50),
    statut          VARCHAR(50),
    createur_id     BIGINT,
    PRIMARY KEY (id),
    CONSTRAINT fk_document_createur
        FOREIGN KEY (createur_id) REFERENCES utilisateur(id) ON DELETE RESTRICT
);

-- 14. courrier (FK → administrateur)
CREATE TABLE courrier (
    id                     BIGINT        NOT NULL AUTO_INCREMENT,
    sens                   VARCHAR(10)   NOT NULL,
    objet                  VARCHAR(500)  NOT NULL,
    date_courrier          DATE,
    expediteur             VARCHAR(255),
    destinataire           VARCHAR(255),
    statut                 VARCHAR(50),
    numero_enregistrement  VARCHAR(50),
    administrateur_id      BIGINT,
    PRIMARY KEY (id),
    UNIQUE KEY uq_courrier_numero_enregistrement (numero_enregistrement),
    CONSTRAINT fk_courrier_administrateur
        FOREIGN KEY (administrateur_id) REFERENCES administrateur(id) ON DELETE RESTRICT
);

-- 15. budget_ligne (FK → administrateur)
CREATE TABLE budget_ligne (
    id                    BIGINT        NOT NULL AUTO_INCREMENT,
    annee                 INT,
    categorie             VARCHAR(255),
    montant_previsionnel  DOUBLE,
    montant_realise       DOUBLE,
    statut                VARCHAR(50),
    note_orientation      TEXT,
    administrateur_id     BIGINT,
    PRIMARY KEY (id),
    CONSTRAINT fk_budget_ligne_administrateur
        FOREIGN KEY (administrateur_id) REFERENCES administrateur(id) ON DELETE RESTRICT
);

-- 16. formation_formateur (table de jointure ManyToMany)
CREATE TABLE formation_formateur (
    formation_id  BIGINT NOT NULL,
    formateur_id  BIGINT NOT NULL,
    PRIMARY KEY (formation_id, formateur_id),
    CONSTRAINT fk_ff_formation
        FOREIGN KEY (formation_id) REFERENCES formation(id)  ON DELETE RESTRICT,
    CONSTRAINT fk_ff_formateur
        FOREIGN KEY (formateur_id) REFERENCES formateur(id)  ON DELETE RESTRICT
);

-- 17. cours_formateur (table de jointure ManyToMany)
CREATE TABLE cours_formateur (
    cours_id      BIGINT NOT NULL,
    formateur_id  BIGINT NOT NULL,
    PRIMARY KEY (cours_id, formateur_id),
    CONSTRAINT fk_cf_cours
        FOREIGN KEY (cours_id)     REFERENCES cours(id)      ON DELETE RESTRICT,
    CONSTRAINT fk_cf_formateur
        FOREIGN KEY (formateur_id) REFERENCES formateur(id)  ON DELETE RESTRICT
);

-- 18. compte_rendu_participant (table de jointure ManyToMany)
CREATE TABLE compte_rendu_participant (
    compte_rendu_id  BIGINT NOT NULL,
    utilisateur_id   BIGINT NOT NULL,
    PRIMARY KEY (compte_rendu_id, utilisateur_id),
    CONSTRAINT fk_crp_compte_rendu
        FOREIGN KEY (compte_rendu_id) REFERENCES compte_rendu(id) ON DELETE RESTRICT,
    CONSTRAINT fk_crp_utilisateur
        FOREIGN KEY (utilisateur_id)  REFERENCES utilisateur(id)  ON DELETE RESTRICT
);

-- ============================================================
-- INDEXES
-- utilisateur(email), etudiant(ine), formateur(matricule) :
--   déjà indexés implicitement par les contraintes UNIQUE.
-- ============================================================
CREATE INDEX idx_etudiant_formation    ON etudiant(formation_id);
CREATE INDEX idx_cours_formation       ON cours(formation_id);
CREATE INDEX idx_evaluation_formation  ON evaluation(formation_id);
CREATE INDEX idx_note_etudiant         ON note(etudiant_id);
CREATE INDEX idx_courrier_sens_statut  ON courrier(sens, statut);
CREATE INDEX idx_stage_type_insertion  ON stage(type_insertion);
CREATE INDEX idx_document_type         ON document(type);
CREATE INDEX idx_cr_formation          ON compte_rendu(formation_id);

-- ============================================================
-- DONNÉES DE TEST
-- ============================================================

-- *** UTILISATEURS (table mère) ***
-- id 1 = Administrateur | 2-4 = Formateurs | 5-9 = Etudiants
INSERT INTO utilisateur
    (id, type_utilisateur, nom, prenom, email, mot_de_passe, role, actif, date_creation)
VALUES
(1, 'ADMINISTRATEUR', 'Diallo', 'Amadou',   'admin@uchk.sn',           '$2a$10$qgFpy3MGZjeBHUgPCGmhueLe7ZBTrpqU7QE/i4g5BOxO0tmwtLrGC', 'ADMIN',      1, '2024-09-01 08:00:00'),
(2, 'FORMATEUR',      'Sow',    'Ibrahima', 'ibrahima.sow@uchk.sn',    '$2a$10$KX/sR8hBHtnivZmMqTtRSOQnR63fBJV43KQDDdIrzmaa25aeiTRNO', 'ENSEIGNANT', 1, '2024-09-01 08:00:00'),
(3, 'FORMATEUR',      'Ndiaye', 'Fatou',    'fatou.ndiaye@uchk.sn',    '$2a$10$KX/sR8hBHtnivZmMqTtRSOQnR63fBJV43KQDDdIrzmaa25aeiTRNO', 'ENSEIGNANT', 1, '2024-09-01 08:00:00'),
(4, 'FORMATEUR',      'Ba',     'Moussa',   'moussa.ba@uchk.sn',       '$2a$10$KX/sR8hBHtnivZmMqTtRSOQnR63fBJV43KQDDdIrzmaa25aeiTRNO', 'TUTEUR',     1, '2024-09-01 08:00:00'),
(5, 'ETUDIANT',       'Kane',   'Aissatou', 'aissatou.kane@uchk.sn',   '$2a$10$KX/sR8hBHtnivZmMqTtRSOQnR63fBJV43KQDDdIrzmaa25aeiTRNO', 'ETUDIANT',   1, '2024-09-15 08:00:00'),
(6, 'ETUDIANT',       'Fall',   'Oumar',    'oumar.fall@uchk.sn',      '$2a$10$KX/sR8hBHtnivZmMqTtRSOQnR63fBJV43KQDDdIrzmaa25aeiTRNO', 'ETUDIANT',   1, '2024-09-15 08:00:00'),
(7, 'ETUDIANT',       'Diop',   'Mariama',  'mariama.diop@uchk.sn',    '$2a$10$KX/sR8hBHtnivZmMqTtRSOQnR63fBJV43KQDDdIrzmaa25aeiTRNO', 'ETUDIANT',   1, '2024-09-15 08:00:00'),
(8, 'ETUDIANT',       'Mbaye',  'Cheikh',   'cheikh.mbaye@uchk.sn',    '$2a$10$KX/sR8hBHtnivZmMqTtRSOQnR63fBJV43KQDDdIrzmaa25aeiTRNO', 'ETUDIANT',   1, '2024-09-15 08:00:00'),
(9, 'ETUDIANT',       'Sarr',   'Ndeye',    'ndeye.sarr@uchk.sn',      '$2a$10$KX/sR8hBHtnivZmMqTtRSOQnR63fBJV43KQDDdIrzmaa25aeiTRNO', 'ETUDIANT',   1, '2024-09-15 08:00:00');

-- *** ADMINISTRATEUR ***
INSERT INTO administrateur (id, service, poste, niveau_habilitation) VALUES
(1, 'Direction Générale', 'Directeur Administratif', 'HAUTE');

-- *** FORMATION ***
INSERT INTO formation
    (id, intitule, type, niveau, date_debut, date_fin, montant_financement, type_financement, nb_formes_h, nb_formes_f)
VALUES
(1, 'Master Ingénierie Logicielle 2026', 'MASTER', 'BAC+5', '2024-10-01', '2026-06-30', 15000000.00, 'ETAT', 5, 4);

-- *** FORMATEURS ***
INSERT INTO formateur (id, matricule, specialite, type_formateur, grade) VALUES
(2, 'ENS-2024-001', 'Génie Logiciel',      'ENSEIGNANT', 'Maître de Conférences'),
(3, 'ENS-2024-002', 'Systèmes Distribués', 'ENSEIGNANT', 'Professeur Associé'),
(4, 'TUT-2024-001', 'Développement Web',   'TUTEUR',     'Ingénieur Senior');

-- *** ETUDIANTS (formation_id = 1) ***
INSERT INTO etudiant (id, ine, date_naissance, annee_debut, annee_sortie, promo, formation_id) VALUES
(5, 'INE-2024-0001', '2000-03-15', '2024', '2026', 'MIL2026', 1),
(6, 'INE-2024-0002', '1999-07-22', '2024', '2026', 'MIL2026', 1),
(7, 'INE-2024-0003', '2001-01-10', '2024', '2026', 'MIL2026', 1),
(8, 'INE-2024-0004', '2000-11-05', '2024', '2026', 'MIL2026', 1),
(9, 'INE-2024-0005', '1999-09-18', '2024', '2026', 'MIL2026', 1);

-- *** COURS (3 cours liés à formation_id = 1) ***
INSERT INTO cours (id, intitule, matiere, volume_horaire, salle, date_heure, type, formation_id) VALUES
(1, 'Architecture Logicielle', 'Génie Logiciel',      45, 'Amphi A',    '2025-01-15 08:00:00', 'COURS_MAGISTRAL', 1),
(2, 'DevOps & CI/CD',          'Systèmes Distribués', 30, 'Salle 101',  '2025-01-16 10:00:00', 'TD',              1),
(3, 'Développement Mobile',    'Développement',       30, 'Salle Info', '2025-01-17 14:00:00', 'TP',              1);

-- *** EVALUATIONS (2 évaluations liées à formation_id = 1) ***
INSERT INTO evaluation (id, type, date, salle, coefficient, statut, formation_id) VALUES
(1, 'DEVOIR',       '2025-02-15', 'Amphi A', 1.0, 'TERMINE',  1),
(2, 'EXAMEN_FINAL', '2025-06-10', 'Amphi B', 2.0, 'PLANIFIE', 1);

-- *** NOTES (10 notes : 5 étudiants × 2 évaluations) ***
INSERT INTO note (valeur, mention, date_saisie, evaluation_id, etudiant_id) VALUES
(14.5, 'Bien',        '2025-02-20', 1, 5),
(12.0, 'Assez Bien',  '2025-02-20', 1, 6),
(16.5, 'Très Bien',   '2025-02-20', 1, 7),
(10.0, 'Passable',    '2025-02-20', 1, 8),
(18.0, 'Excellent',   '2025-02-20', 1, 9),
(13.0, 'Assez Bien',  '2025-06-15', 2, 5),
(11.5, 'Passable',    '2025-06-15', 2, 6),
(15.0, 'Bien',        '2025-06-15', 2, 7),
( 9.5, 'Insuffisant', '2025-06-15', 2, 8),
(17.5, 'Très Bien',   '2025-06-15', 2, 9);

-- *** PARTENAIRE (1 ENTREPRISE) ***
INSERT INTO partenaire (id, raison_sociale, secteur, contact, email, type_partenariat) VALUES
(1, 'Orange Sénégal SA', 'Télécommunications', 'M. Abdou Ndiaye', 'partenariat@orange.sn', 'ENTREPRISE');

-- *** STAGES (EN_COURS, TERMINE avec typeInsertion, VALIDE) ***
INSERT INTO stage (date_debut, date_fin, entreprise, sujet, bilan, statut, type_insertion, registre_contact, etudiant_id, partenaire_id) VALUES
('2025-04-01', NULL,         'Orange Sénégal SA',
    'Développement d''une application mobile de gestion RH',
    NULL,
    'EN_COURS',  NULL,             'M. Diallo — DRH Orange — 77 000 0001', 5, 1),
('2024-10-01', '2025-01-31', 'GIE ITER',
    'Mise en place d''une architecture microservices',
    'Stage validé avec succès. Rapport technique déposé et approuvé.',
    'VALIDE',    'EMPLOI_SALARIE', 'M. Gueye — DG ITER — 76 000 0002',     6, NULL),
('2024-07-01', '2024-12-31', 'SONATEL',
    'Optimisation des bases de données Oracle',
    'Stage terminé. Étudiant a fondé sa propre ESN suite au stage.',
    'VALIDE',    'AUTO_EMPLOI',    'Mme Sall — Innovation SONATEL',         7, NULL),
('2025-01-15', '2025-06-15', 'UCAD',
    'Recherche en intelligence artificielle',
    'Inscription en thèse à l''UCAD confirmée.',
    'VALIDE',    'POURSUITE_ETUDES', 'Pr. Fall — Labo IA UCAD',             8, NULL);

-- *** COMPTES RENDUS (REUNION admin + WEBINAIRE + REUNION tutorat liée formation 1) ***
INSERT INTO compte_rendu (type, titre, date_reunion, lieu, contenu, statut, formation_id) VALUES
('REUNION',
 'Conseil d''administration — Bilan semestriel S1 2025',
 '2025-01-20 09:00:00',
 'Salle de Conférence UCHK',
 'Examen du bilan académique du semestre 1. Taux de réussite global : 78%. Budget consommé : 65%. Décisions actées : prolongation des inscriptions tardives au 31 janvier, organisation d''une journée portes ouvertes le 15 mars 2025.',
 'VALIDE', NULL),
('WEBINAIRE',
 'Webinaire : Intelligence Artificielle et Emploi',
 '2025-02-10 14:00:00',
 'Zoom en ligne',
 'Webinaire animé par des experts en IA générative. 120 participants connectés. Thème principal : impact de l''IA sur les métiers du numérique au Sénégal. Intervenants : Dr. Sall (UNCHK), M. Diop (Orange Digital Center).',
 'VALIDE', NULL),
('REUNION',
 'Réunion tutorat — Suivi étudiants M2 S2',
 '2025-03-05 10:00:00',
 'Salle pédagogique UCHK',
 'Point sur le suivi individuel des étudiants. 3 étudiants ont des difficultés en Architecture Logicielle. Mise en place d''un tutorat renforcé bi-hebdomadaire.',
 'VALIDE', 1);

-- *** DOCUMENTS ***
INSERT INTO document (type, reference, date_creation, chemin_fichier, niveau_acces, statut, createur_id) VALUES
('NOTE_SERVICE_INTERNE',  'NSI-2025-001', '2025-01-05', '/docs/nsi_2025_001.pdf', 'ADMINISTRATIF', 'ACTIF', 1),
('NOTE_SERVICE_EXTERNE',  'NSE-2025-001', '2025-01-12', '/docs/nse_2025_001.pdf', 'PUBLIC',        'ACTIF', 1),
('NOTE_ADMINISTRATIVE',   'NA-2025-001',  '2025-02-01', '/docs/na_2025_001.pdf',  'ADMINISTRATIF', 'ACTIF', 1),
('CIRCULAIRE',            'CIRC-2025-01', '2025-02-15', '/docs/circ_2025_01.pdf', 'PUBLIC',        'ACTIF', 1),
('RAPPORT',               'RPT-2025-001', '2025-03-10', '/docs/rapport_s1.pdf',   'DIRECTION',     'ACTIF', 1);

-- *** COURRIERS (2 ARRIVE + 1 DEPART) ***
INSERT INTO courrier
    (sens, objet, date_courrier, expediteur, destinataire, statut, numero_enregistrement, administrateur_id)
VALUES
('ARRIVE',
 'Demande de partenariat académique',
 '2025-01-10', 'Université Gaston Berger', 'UCHK — Direction',
 'TRAITE', 'ARR-2025-001', 1),
('ARRIVE',
 'Notification de subvention — Projet DAKAR IA',
 '2025-02-05', 'Ministère de l''Enseignement Supérieur', 'UCHK — Direction Financière',
 'EN_ATTENTE', 'ARR-2025-002', 1),
('DEPART',
 'Réponse à la demande de partenariat de l''UGB',
 '2025-01-25', 'UCHK — Direction', 'Université Gaston Berger',
 'ENVOYE', 'DEP-2025-001', 1);

-- *** BUDGET (projet 2025 + réalisé partiel) ***
INSERT INTO budget_ligne (annee, categorie, montant_previsionnel, montant_realise, statut, note_orientation, administrateur_id) VALUES
(2025, 'Fonctionnement pédagogique', 8000000.00, 5200000.00, 'EN_COURS',
 'Priorité aux équipements informatiques et aux ressources numériques pour les TP.',  1),
(2025, 'Ressources humaines',        6000000.00, 4800000.00, 'EN_COURS',
 'Maintien du niveau de recrutement des enseignants associés et tuteurs.',             1),
(2025, 'Investissements',            3000000.00,  800000.00, 'EN_COURS',
 'Rénovation de la salle informatique principale — marché en cours.',                  1),
(2025, 'Communication & événements', 1500000.00,  950000.00, 'REALISE',
 'Journée portes ouvertes, webinaires et publications institutionnelles.',              1);

-- *** LIAISONS formation_formateur ***
INSERT INTO formation_formateur (formation_id, formateur_id) VALUES
(1, 2),
(1, 3),
(1, 4);

-- *** LIAISONS cours_formateur ***
INSERT INTO cours_formateur (cours_id, formateur_id) VALUES
(1, 2),
(2, 3),
(3, 4);

-- *** LIAISONS compte_rendu_participant ***
INSERT INTO compte_rendu_participant (compte_rendu_id, utilisateur_id) VALUES
(1, 1),
(1, 2),
(1, 3),
(2, 2),
(2, 4),
(2, 5);
