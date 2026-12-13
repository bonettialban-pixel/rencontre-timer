# Charte Graphique & Identité Visuelle — Rencontre Timer

## 1. Positionnement & Ton
* **Concept :** Rencontres amicales spontanées, anonymes, en journée (8h–20h) et chronométrées (15, 30 ou 45 min).
* **Ambiance visuelle :** Chaleureuse, rassurante, ludique et décomplexée. Évite les codes sombres ou séducteurs des applications de rencontre classiques.
* **Ton éditorial :** Simple, bienveillant, direct et humain (tutoiement ou vouvoiement doux, phrases courtes).

---

## 2. Palette de Couleurs

| Rôle | Nom | Code Hex | Usage principal |
| :--- | :--- | :--- | :--- |
| **Fond principal** | Pierre Claire | `#F7F5F0` | Arrière-plan général de l'application et des supports imprimés |
| **Surface / Cartes** | Blanc Pur | `#FFFFFF` | Carte principale, vignettes d'activités, badges en ligne |
| **Champs & Boutons doux** | Sable Doux | `#EFECE6` | Champs de saisie, boutons secondaires, arrière-plans neutres |
| **Couleur primaire (Action)** | Terracotta | `#F97316` | Bouton d'action principal (« Trouver un voisin »), autocollant de titre, logo |
| **Ombre 3D Primaire** | Terracotta Foncé | `#C2410C` | Effet bouton en relief (3D) et textes contrastés sur fond clair |
| **Couleur secondaire (Validation)** | Vert Sauge | `#86EFAC` | Boutons de durée sélectionnés, radar actif, bouton de partage |
| **Ombre 3D Secondaire** | Vert Forêt Clair | `#22C55E` | Effet relief des boutons sauge et pastille « En ligne » |
| **Accent / Règle d'or** | Ambre Pastel | `#FDE68A` | Bandeau de journée (8h–20h), rappel d'échange mutuel des contacts, alerte 2 min |
| **Texte principal** | Ardoise Profonde | `#1E293B` | Titres, labels, textes principaux (contraste élevé) |
| **Texte secondaire** | Gris Ardoise | `#64748B` | Sous-titres, textes d'aide, mentions légales |
| **Alerte / Sécurité** | Rouge Signal | `#DC2626` | Lien « Signaler / Bloquer » |

---

## 3. Typographie

* **Titres & Boutons principaux (Display) :** **Fredoka** (Graisses : *SemiBold 600*, *Bold 700*)
  * *Style :* Police arrondie, épaisse et accueillante qui évoque le jeu et la convivialité.
  * *Effet signature :* Le mot clé du titre principal est placé dans un autocollant Terracotta (`#F97316`) légèrement incliné (`rotate(-2deg)`) avec une ombre portée franche (`0 5px 0 #C2410C`).
* **Corps de texte & Interface (UI) :** **Plus Jakarta Sans** (Graisses : *Medium 500*, *SemiBold 600*, *Bold 700*, *ExtraBold 800*)
  * *Style :* Géométrique, très lisible sur écran mobile et adaptée aux chiffres du chronomètre (`font-variant-numeric: tabular-nums`).

---

## 4. Composants & Formes (UI Kit)

* **Arrondis généreux :**
  * Carte principale : `border-radius: 30px`
  * Boutons d'action 3D : `border-radius: 20px`
  * Cartes d'activités & blocs d'info : `border-radius: 16px` à `20px`
  * Champs de saisie : `border-radius: 14px`
  * Badges et étiquettes : `border-radius: 99px` (pilules)
* **Boutons tactiles 3D :** Utilisation d'une bordure inférieure épaisse (`box-shadow: 0 6px 0`) qui s'enfonce au clic (`translateY(4px)`) pour donner une sensation physique de bouton de chronomètre.
* **Iconographie & Illustrations :**
  * **Un café (15 min) :** Tasse blanche fumante sur fond pêche doux (`#FFEDD5`).
  * **Une balade (30 min) :** Sentier ensoleillé dans un parc arboré sur fond vert tendre (`#DCFCE7`).
  * **Au restaurant (45 min) :** Table dressée avec deux chaises et carafe sur fond ambre clair (`#FEF3C7`).

---

## 5. Règles de Sécurité & Confiance intégrées au Design
1. **Badge de journée permanent :** Pastille jaune soleil `☀️ De jour (8h - 20h)` visible dès l'en-tête.
2. **Encadré ambre de consentement mutuel :** Rappel visuel constant que les coordonnées ne sont révélées qu'en cas de double validation à la fin du timer.
3. **Écran signal plein écran :** Bandeau couleur vif + mot de passe aléatoire pour se reconnaître sans photo de profil dans l'espace public.
