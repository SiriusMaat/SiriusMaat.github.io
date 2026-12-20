/*
 * SIRIUS'MAAT — CHARGEUR CENTRAL DE MODULES
 * Fichier : SiriusMaat.js
 * Emplacement : racine du dépôt
 *
 * Chaque page HTML charge uniquement ce fichier passerelle :
 * <script type="module" src="./SiriusMaat.js"></script>
 *
 * Les modules interactifs du site sont ensuite importés ici, une seule fois.
 * Pour ajouter un module, ajoutez simplement un import dans cette section.
 */

// ─────────────────────────────────────────────────────────────
// MODULES DU PORTAIL
// ─────────────────────────────────────────────────────────────

// Krakabraham : cristal farceur, tours aléatoires et explosions « BOM ».
import "./Bomkrackabraham.js";
import "./Achievements.js";
import "./LoreWindows.js";
// Futurs modules globaux à ajouter ici :
// import "./NomDuModule.js";
// import "./AutreModule.js";

// ─────────────────────────────────────────────────────────────
// POINT D'ENTRÉE CENTRAL
// ─────────────────────────────────────────────────────────────

// Les modules importés ci-dessus s'initialisent eux-mêmes.
// Ce fichier reste volontairement léger : il orchestre les imports,
// sans dupliquer leur logique ni dépendre du contenu d'une page précise.
