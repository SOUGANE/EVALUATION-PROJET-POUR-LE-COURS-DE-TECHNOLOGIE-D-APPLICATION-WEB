SET NAMES utf8mb4;

-- Courriers
UPDATE courrier SET
  objet        = 'Demande de partenariat académique',
  expediteur   = 'Université Gaston Berger',
  destinataire = 'UCHK — Direction'
WHERE id = 1;

UPDATE courrier SET
  objet        = 'Notification de subvention — Projet DAKAR IA',
  expediteur   = 'Ministère de l''Enseignement Supérieur',
  destinataire = 'UCHK — Direction Financière'
WHERE id = 2;

UPDATE courrier SET
  objet        = 'Réponse à la demande de partenariat de l''UGB',
  expediteur   = 'UCHK — Direction',
  destinataire = 'Université Gaston Berger'
WHERE id = 3;

-- Formations
UPDATE formation SET intitule = 'Master Ingénierie Logicielle 2026' WHERE id = 1;

SELECT 'Encodage corrigé' AS statut;
