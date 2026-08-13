import React from 'react'

export default function SystemeDeDesign() {
  return (
      <div style={{maxWidth: "1240px", margin: "0 auto", padding: "48px 40px 96px"}}>
        <header style={{borderBottom: "2px solid #0E5049", paddingBottom: "24px", marginBottom: "40px"}}>
          <div style={{display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px"}}>
            <div style={{width: "36px", height: "36px", background: "#0E5049", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800", fontSize: "15px"}}>
              GA
            </div>
            {' '}
            <div style={{fontSize: "13px", fontWeight: "700", letterSpacing: ".1em", textTransform: "uppercase", color: "#4A4A4A"}}>
              GED Archives — Système de design v1.0
            </div>
          </div>
          {' '}
          <h1 style={{fontSize: "28px", lineHeight: "36px", fontWeight: "800", margin: "0 0 8px", color: "#0E5049"}}>
            Fondations et composants
          </h1>
          {' '}
          <p style={{fontSize: "14px", lineHeight: "20px", color: "#4A4A4A", margin: "0", maxWidth: "640px"}}>
            {"Référentiel visuel de l'application de gestion électronique de documents. Interface en français, densité d'information élevée, desktop 1440 px prioritaire. Contrastes conformes WCAG 2.1 AA."}
          </p>
        </header>
        {' '}
        <section style={{marginBottom: "56px"}}>
          <h2 style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700", color: "#0E5049", margin: "0 0 4px"}}>
            01 · Couleurs
          </h2>
          {' '}
          <p style={{fontSize: "13px", color: "#4A4A4A", margin: "0 0 20px", maxWidth: "720px"}}>
            {"Le corail #E2674C sert aux indicateurs actifs, alertes et éléments non textuels (contraste 3,3:1 sur blanc). Pour tout texte blanc sur corail (CTA, liens d'alerte), utiliser le corail foncé #C4472B (4,9:1)."}
          </p>
          {' '}
          <div style={{fontSize: "11px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B7E7B", marginBottom: "8px"}}>
            Primaires et accent
          </div>
          {' '}
          <div style={{display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: "12px", marginBottom: "24px"}}>
            <div>
              <div style={{height: "64px", background: "#0E5049", borderRadius: "6px"}} />
              <div style={{fontSize: "13px", fontWeight: "600", marginTop: "6px"}}>
                Teal profond
              </div>
              <div style={{fontSize: "12px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                #0E5049 · nav, titres, actions
              </div>
            </div>
            {' '}
            <div>
              <div style={{height: "64px", background: "#0A3E38", borderRadius: "6px"}} />
              <div style={{fontSize: "13px", fontWeight: "600", marginTop: "6px"}}>
                Teal survol
              </div>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>#0A3E38</div>
            </div>
            {' '}
            <div>
              <div style={{height: "64px", background: "#E7F0EE", borderRadius: "6px", border: "1px solid #C9D4D2"}} />
              <div style={{fontSize: "13px", fontWeight: "600", marginTop: "6px"}}>
                Teal teinte
              </div>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>#E7F0EE · fonds actifs</div>
            </div>
            {' '}
            <div>
              <div style={{height: "64px", background: "#E2674C", borderRadius: "6px"}} />
              <div style={{fontSize: "13px", fontWeight: "600", marginTop: "6px"}}>
                Corail
              </div>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>#E2674C · actif, alertes</div>
            </div>
            {' '}
            <div>
              <div style={{height: "64px", background: "#C4472B", borderRadius: "6px"}} />
              <div style={{fontSize: "13px", fontWeight: "600", marginTop: "6px"}}>
                Corail foncé
              </div>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>
                #C4472B · CTA texte blanc
              </div>
            </div>
            {' '}
            <div>
              <div style={{height: "64px", background: "#FCEDE9", borderRadius: "6px", border: "1px solid #C9D4D2"}} />
              <div style={{fontSize: "13px", fontWeight: "600", marginTop: "6px"}}>
                Corail teinte
              </div>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>
                {"#FCEDE9 · fonds d'alerte"}
              </div>
            </div>
          </div>
          {' '}
          <div style={{fontSize: "11px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B7E7B", marginBottom: "8px"}}>
            Neutres
          </div>
          {' '}
          <div style={{display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: "12px", marginBottom: "24px"}}>
            <div>
              <div style={{height: "48px", background: "#FAFBFB", borderRadius: "6px", border: "1px solid #C9D4D2"}} />
              <div style={{fontSize: "13px", fontWeight: "600", marginTop: "6px"}}>Fond</div>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>#FAFBFB</div>
            </div>
            {' '}
            <div>
              <div style={{height: "48px", background: "#FFFFFF", borderRadius: "6px", border: "1px solid #C9D4D2"}} />
              <div style={{fontSize: "13px", fontWeight: "600", marginTop: "6px"}}>
                Surface
              </div>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>#FFFFFF</div>
            </div>
            {' '}
            <div>
              <div style={{height: "48px", background: "#E3EAE8", borderRadius: "6px"}} />
              <div style={{fontSize: "13px", fontWeight: "600", marginTop: "6px"}}>
                Filet léger
              </div>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>#E3EAE8 · séparateurs</div>
            </div>
            {' '}
            <div>
              <div style={{height: "48px", background: "#C9D4D2", borderRadius: "6px"}} />
              <div style={{fontSize: "13px", fontWeight: "600", marginTop: "6px"}}>
                Bordure
              </div>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>#C9D4D2 · champs</div>
            </div>
            {' '}
            <div>
              <div style={{height: "48px", background: "#4A4A4A", borderRadius: "6px"}} />
              <div style={{fontSize: "13px", fontWeight: "600", marginTop: "6px"}}>
                Texte secondaire
              </div>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>#4A4A4A</div>
            </div>
            {' '}
            <div>
              <div style={{height: "48px", background: "#1C2B29", borderRadius: "6px"}} />
              <div style={{fontSize: "13px", fontWeight: "600", marginTop: "6px"}}>Texte</div>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>#1C2B29</div>
            </div>
          </div>
          {' '}
          <div style={{fontSize: "11px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B7E7B", marginBottom: "8px"}}>
            Statuts — pastille, texte, fond
          </div>
          {' '}
          <div style={{display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "12px"}}>
            <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "6px", padding: "12px"}}>
              <div style={{display: "flex", gap: "6px", marginBottom: "8px"}}>
                <div style={{width: "40px", height: "32px", background: "#1E7A5A", borderRadius: "4px"}} />
                <div style={{width: "40px", height: "32px", background: "#E4F2EC", borderRadius: "4px"}} />
              </div>
              <div style={{fontSize: "13px", fontWeight: "600"}}>Validé</div>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>#1E7A5A / fond #E4F2EC</div>
            </div>
            {' '}
            <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "6px", padding: "12px"}}>
              <div style={{display: "flex", gap: "6px", marginBottom: "8px"}}>
                <div style={{width: "40px", height: "32px", background: "#C98A18", borderRadius: "4px"}} />
                <div style={{width: "40px", height: "32px", background: "#FAF0DC", borderRadius: "4px"}} />
              </div>
              <div style={{fontSize: "13px", fontWeight: "600"}}>En attente</div>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>
                pastille #C98A18, texte #8A5D0E
              </div>
            </div>
            {' '}
            <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "6px", padding: "12px"}}>
              <div style={{display: "flex", gap: "6px", marginBottom: "8px"}}>
                <div style={{width: "40px", height: "32px", background: "#B23B2E", borderRadius: "4px"}} />
                <div style={{width: "40px", height: "32px", background: "#F9E9E6", borderRadius: "4px"}} />
              </div>
              <div style={{fontSize: "13px", fontWeight: "600"}}>Échu</div>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>#B23B2E / fond #F9E9E6</div>
            </div>
            {' '}
            <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "6px", padding: "12px"}}>
              <div style={{display: "flex", gap: "6px", marginBottom: "8px"}}>
                <div style={{width: "40px", height: "32px", background: "#5B6B8A", borderRadius: "4px"}} />
                <div style={{width: "40px", height: "32px", background: "#EAEEF4", borderRadius: "4px"}} />
              </div>
              <div style={{fontSize: "13px", fontWeight: "600"}}>Gelé</div>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>#5B6B8A / fond #EAEEF4</div>
            </div>
          </div>
        </section>
        {' '}
        <section style={{marginBottom: "56px"}}>
          <h2 style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700", color: "#0E5049", margin: "0 0 4px"}}>
            02 · Typographie
          </h2>
          {' '}
          <p style={{fontSize: "13px", color: "#4A4A4A", margin: "0 0 20px"}}>
            Manrope, sans-serif géométrique. Base 14 px, tableaux 13 px, chiffres tabulaires (
            <span style={{fontVariantNumeric: "tabular-nums"}}>
              font-variant-numeric: tabular-nums
            </span>
            ) dans toute colonne numérique, référence ou date.
          </p>
          {' '}
          <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "8px 24px"}}>
            <div style={{display: "grid", gridTemplateColumns: "220px 1fr", gap: "16px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid #E3EAE8"}}>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>
                Titre de page · 28/36 · 800
              </div>
              <div style={{fontSize: "28px", lineHeight: "36px", fontWeight: "800"}}>
                Plan de classement
              </div>
            </div>
            {' '}
            <div style={{display: "grid", gridTemplateColumns: "220px 1fr", gap: "16px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid #E3EAE8"}}>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>
                Titre de section · 22/28 · 700
              </div>
              <div style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700"}}>
                Documents en attente de validation
              </div>
            </div>
            {' '}
            <div style={{display: "grid", gridTemplateColumns: "220px 1fr", gap: "16px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid #E3EAE8"}}>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>Sous-titre · 18/24 · 700</div>
              <div style={{fontSize: "18px", lineHeight: "24px", fontWeight: "700"}}>
                Contrats — Service Juridique
              </div>
            </div>
            {' '}
            <div style={{display: "grid", gridTemplateColumns: "220px 1fr", gap: "16px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid #E3EAE8"}}>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>
                Corps · 14/20 · 400 et 600
              </div>
              <div style={{fontSize: "14px", lineHeight: "20px"}}>
                {"Le bordereau d'élimination a été transmis au responsable archives le "}
                <strong style={{fontWeight: "600"}}>14/05/2026</strong>
                {" pour validation."}
              </div>
            </div>
            {' '}
            <div style={{display: "grid", gridTemplateColumns: "220px 1fr", gap: "16px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid #E3EAE8"}}>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>Libellé · 13/18 · 600</div>
              <div style={{fontSize: "13px", lineHeight: "18px", fontWeight: "600"}}>
                Service émetteur
              </div>
            </div>
            {' '}
            <div style={{display: "grid", gridTemplateColumns: "220px 1fr", gap: "16px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid #E3EAE8"}}>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>Légende · 12/16 · 500</div>
              <div style={{fontSize: "12px", lineHeight: "16px", fontWeight: "500", color: "#4A4A4A"}}>
                Dernière modification par KOUAMÉ Adjoua, le 03/06/2026 à 11:42
              </div>
            </div>
            {' '}
            <div style={{display: "grid", gridTemplateColumns: "220px 1fr", gap: "16px", alignItems: "baseline", padding: "14px 0"}}>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>
                Chiffres tabulaires · 13/18 · 500
              </div>
              <div style={{fontSize: "13px", lineHeight: "18px", fontWeight: "500", fontVariantNumeric: "tabular-nums"}}>
                FIN-2026-00412 · 12/03/2026 · 8 942 615 FCFA
                <br />
                RH-2026-00187 · 05/02/2026 · 1 250 000 FCFA
              </div>
            </div>
          </div>
        </section>
        {' '}
        <section style={{marginBottom: "56px"}}>
          <h2 style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700", color: "#0E5049", margin: "0 0 4px"}}>
            03 · Grille 8 px, rayons, élévation
          </h2>
          {' '}
          <p style={{fontSize: "13px", color: "#4A4A4A", margin: "0 0 20px"}}>
            Tous les espacements sont des multiples de 4/8. Page 1440 px : menu latéral 232 px, panneau de facettes 264 px, contenu fluide avec marges de 24 px.
          </p>
          {' '}
          <div style={{display: "flex", gap: "32px", flexWrap: "wrap"}}>
            <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "20px", flex: "1", minWidth: "380px"}}>
              <div style={{fontSize: "11px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B7E7B", marginBottom: "12px"}}>
                Espacements
              </div>
              {' '}
              <div style={{display: "flex", alignItems: "flex-end", gap: "16px"}}>
                <div style={{textAlign: "center"}}>
                  <div style={{width: "4px", height: "4px", background: "#0E5049", margin: "0 auto"}} />
                  <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>4</div>
                </div>
                {' '}
                <div style={{textAlign: "center"}}>
                  <div style={{width: "8px", height: "8px", background: "#0E5049", margin: "0 auto"}} />
                  <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>8</div>
                </div>
                {' '}
                <div style={{textAlign: "center"}}>
                  <div style={{width: "12px", height: "12px", background: "#0E5049", margin: "0 auto"}} />
                  <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>12</div>
                </div>
                {' '}
                <div style={{textAlign: "center"}}>
                  <div style={{width: "16px", height: "16px", background: "#0E5049", margin: "0 auto"}} />
                  <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>16</div>
                </div>
                {' '}
                <div style={{textAlign: "center"}}>
                  <div style={{width: "24px", height: "24px", background: "#0E5049", margin: "0 auto"}} />
                  <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>24</div>
                </div>
                {' '}
                <div style={{textAlign: "center"}}>
                  <div style={{width: "32px", height: "32px", background: "#0E5049", margin: "0 auto"}} />
                  <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>32</div>
                </div>
                {' '}
                <div style={{textAlign: "center"}}>
                  <div style={{width: "48px", height: "48px", background: "#0E5049", margin: "0 auto"}} />
                  <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>48</div>
                </div>
              </div>
            </div>
            {' '}
            <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "20px", flex: "1", minWidth: "380px"}}>
              <div style={{fontSize: "11px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B7E7B", marginBottom: "12px"}}>
                Rayons et ombres
              </div>
              {' '}
              <div style={{display: "flex", gap: "16px", alignItems: "center"}}>
                <div style={{textAlign: "center"}}>
                  <div style={{width: "64px", height: "48px", background: "#E7F0EE", border: "1px solid #C9D4D2", borderRadius: "4px"}} />
                  <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>
                    4 · badges
                  </div>
                </div>
                {' '}
                <div style={{textAlign: "center"}}>
                  <div style={{width: "64px", height: "48px", background: "#E7F0EE", border: "1px solid #C9D4D2", borderRadius: "6px"}} />
                  <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>
                    6 · champs, boutons
                  </div>
                </div>
                {' '}
                <div style={{textAlign: "center"}}>
                  <div style={{width: "64px", height: "48px", background: "#E7F0EE", border: "1px solid #C9D4D2", borderRadius: "8px"}} />
                  <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>
                    8 · cartes
                  </div>
                </div>
                {' '}
                <div style={{textAlign: "center"}}>
                  <div style={{width: "64px", height: "48px", background: "#fff", borderRadius: "8px", boxShadow: "0 1px 2px rgba(28,43,41,.08)"}} />
                  <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>carte</div>
                </div>
                {' '}
                <div style={{textAlign: "center"}}>
                  <div style={{width: "64px", height: "48px", background: "#fff", borderRadius: "8px", boxShadow: "0 8px 24px rgba(28,43,41,.16)"}} />
                  <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>
                    superposition
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {' '}
        <section style={{marginBottom: "56px"}}>
          <h2 style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700", color: "#0E5049", margin: "0 0 4px"}}>
            04 · Boutons
          </h2>
          {' '}
          <p style={{fontSize: "13px", color: "#4A4A4A", margin: "0 0 20px"}}>
            Hauteur 36 px (28 px compact), rayon 6, libellé 14/600. Anneau de focus : 2 px teal décalé de 2 px. Toute action destructrice ouvre une modale de confirmation.
          </p>
          {' '}
          <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "24px", display: "grid", gridTemplateColumns: "repeat(5,auto)", gap: "24px 32px", justifyContent: "start", alignItems: "center"}}>
            <button style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix4">
              Enregistrer
            </button>
            {' '}
            <button style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix12">
              Exporter
            </button>
            {' '}
            <button style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix12">
              Annuler
            </button>
            {' '}
            <button style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#B23B2E", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix28">
              Supprimer
            </button>
            {' '}
            <button style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#C4472B", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix6">
              Déposer un document
            </button>
            {' '}
            <div style={{fontSize: "12px", color: "#4A4A4A"}}>Primaire</div>
            {' '}
            <div style={{fontSize: "12px", color: "#4A4A4A"}}>Secondaire</div>
            {' '}
            <div style={{fontSize: "12px", color: "#4A4A4A"}}>Tertiaire</div>
            {' '}
            <div style={{fontSize: "12px", color: "#4A4A4A"}}>Danger</div>
            {' '}
            <div style={{fontSize: "12px", color: "#4A4A4A"}}>CTA corail foncé</div>
            {' '}
            <button disabled={true} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#E3EAE8", color: "#8AA09C", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "not-allowed"}}>
              Enregistrer
            </button>
            {' '}
            <button disabled={true} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "1px solid #C9D4D2", background: "#fff", color: "#8AA09C", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "not-allowed"}}>
              Exporter
            </button>
            {' '}
            <button style={{height: "28px", padding: "0 12px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
              Compact 28
            </button>
            {' '}
            <div />
            <div />
            {' '}
            <div style={{fontSize: "12px", color: "#4A4A4A"}}>Désactivé</div>
            {' '}
            <div style={{fontSize: "12px", color: "#4A4A4A"}}>Désactivé</div>
            {' '}
            <div style={{fontSize: "12px", color: "#4A4A4A"}}>Taille compacte</div>
            {' '}
            <div />
            <div />
          </div>
        </section>
        {' '}
        <section style={{marginBottom: "56px"}}>
          <h2 style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700", color: "#0E5049", margin: "0 0 4px"}}>
            05 · Formulaires
          </h2>
          {' '}
          <p style={{fontSize: "13px", color: "#4A4A4A", margin: "0 0 20px"}}>
            Champs de 36 px, libellé au-dessus (13/600), aide ou erreur en dessous (12 px). Les champs obligatoires portent un astérisque corail foncé.
          </p>
          {' '}
          <div style={{display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "24px", background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "24px"}}>
            <div>
              <label htmlFor="ds-in1" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                {"Titre du document "}
                <span style={{color: "#C4472B"}}>*</span>
              </label>
              {' '}
              <input id="ds-in1" type="text" placeholder="Ex. : Facture CIE n° 445210" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", color: "#1C2B29", background: "#fff"}} className="ix1" />
              {' '}
              <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>
                Intitulé figurant sur le document.
              </div>
            </div>
            {' '}
            <div>
              <label htmlFor="ds-in2" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                {"Référence "}
                <span style={{color: "#C4472B"}}>*</span>
              </label>
              {' '}
              <input id="ds-in2" type="text" value="FIN-2026-00517" readOnly={true} style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #B23B2E", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", fontVariantNumeric: "tabular-nums", color: "#1C2B29", background: "#fff"}} />
              {' '}
              <div style={{fontSize: "12px", color: "#B23B2E", marginTop: "6px", fontWeight: "600"}}>
                Cette référence existe déjà dans le fonds Finance.
              </div>
            </div>
            {' '}
            <div>
              <label htmlFor="ds-sel1" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                {"Service émetteur "}
                <span style={{color: "#C4472B"}}>*</span>
              </label>
              {' '}
              <select id="ds-sel1" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", color: "#1C2B29", background: "#fff"}} className="ix1">
                <option>Finance</option>
                <option>Ressources humaines</option>
                <option>Juridique</option>
                <option>Direction Générale</option>
              </select>
              {' '}
              <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>
                Détermine le masque de numérotation.
              </div>
            </div>
            {' '}
            <div>
              <label style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                {"Date du document "}
                <span style={{color: "#C4472B"}}>*</span>
              </label>
              {' '}
              <div style={{position: "relative"}}>
                <input type="text" value="12/06/2026" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #0E5049", outline: "1px solid #0E5049", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", fontVariantNumeric: "tabular-nums", color: "#1C2B29", background: "#fff"}} readOnly={true} />
                {' '}
                <div style={{position: "absolute", top: "44px", left: "0", width: "264px", background: "#fff", border: "1px solid #C9D4D2", borderRadius: "8px", boxShadow: "0 8px 24px rgba(28,43,41,.16)", padding: "12px", zIndex: "2"}}>
                  <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px"}}>
                    <button style={{width: "28px", height: "28px", border: "none", background: "transparent", borderRadius: "4px", cursor: "pointer", color: "#0E5049", fontSize: "14px"}} className="ix3">
                      ‹
                    </button>
                    {' '}
                    <div style={{fontSize: "13px", fontWeight: "700"}}>Juin 2026</div>
                    {' '}
                    <button style={{width: "28px", height: "28px", border: "none", background: "transparent", borderRadius: "4px", cursor: "pointer", color: "#0E5049", fontSize: "14px"}} className="ix3">
                      ›
                    </button>
                  </div>
                  {' '}
                  <div style={{display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: "2px", fontSize: "12px", textAlign: "center", fontVariantNumeric: "tabular-nums"}}>
                    <div style={{color: "#6B7E7B", fontWeight: "600", padding: "4px 0"}}>L</div>
                    <div style={{color: "#6B7E7B", fontWeight: "600", padding: "4px 0"}}>M</div>
                    <div style={{color: "#6B7E7B", fontWeight: "600", padding: "4px 0"}}>M</div>
                    <div style={{color: "#6B7E7B", fontWeight: "600", padding: "4px 0"}}>J</div>
                    <div style={{color: "#6B7E7B", fontWeight: "600", padding: "4px 0"}}>V</div>
                    <div style={{color: "#6B7E7B", fontWeight: "600", padding: "4px 0"}}>S</div>
                    <div style={{color: "#6B7E7B", fontWeight: "600", padding: "4px 0"}}>D</div>
                    {' '}
                    <div style={{padding: "5px 0", color: "#8AA09C"}}>1</div>
                    <div style={{padding: "5px 0"}}>2</div>
                    <div style={{padding: "5px 0"}}>3</div>
                    <div style={{padding: "5px 0"}}>4</div>
                    <div style={{padding: "5px 0"}}>5</div>
                    <div style={{padding: "5px 0"}}>6</div>
                    <div style={{padding: "5px 0"}}>7</div>
                    {' '}
                    <div style={{padding: "5px 0"}}>8</div>
                    <div style={{padding: "5px 0"}}>9</div>
                    <div style={{padding: "5px 0"}}>10</div>
                    <div style={{padding: "5px 0"}}>11</div>
                    <div style={{padding: "5px 0", background: "#0E5049", color: "#fff", borderRadius: "4px", fontWeight: "700"}}>
                      12
                    </div>
                    <div style={{padding: "5px 0"}}>13</div>
                    <div style={{padding: "5px 0"}}>14</div>
                    {' '}
                    <div style={{padding: "5px 0"}}>15</div>
                    <div style={{padding: "5px 0"}}>16</div>
                    <div style={{padding: "5px 0"}}>17</div>
                    <div style={{padding: "5px 0"}}>18</div>
                    <div style={{padding: "5px 0"}}>19</div>
                    <div style={{padding: "5px 0"}}>20</div>
                    <div style={{padding: "5px 0"}}>21</div>
                  </div>
                </div>
              </div>
              {' '}
              <div style={{height: "216px"}} />
              {' '}
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>
                Sélecteur de date — format JJ/MM/AAAA, semaine débutant le lundi.
              </div>
            </div>
            {' '}
            <div>
              <label htmlFor="ds-in3" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                Emplacement physique
              </label>
              {' '}
              <input id="ds-in3" type="text" disabled={true} value="Salle B · Travée 4 · Boîte 112" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #E3EAE8", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", color: "#8AA09C", background: "#FAFBFB"}} />
              {' '}
              <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>
                Champ désactivé — hérité de la boîte parente.
              </div>
            </div>
            {' '}
            <div>
              <div style={{fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                Zone de dépôt de fichiers
              </div>
              {' '}
              <div style={{border: "2px dashed #C9D4D2", borderRadius: "8px", padding: "20px", textAlign: "center", background: "#FAFBFB", cursor: "pointer"}} className="ix19">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{marginBottom: "6px"}}>
                  <path d="M12 16V5m0 0l-4 4m4-4l4 4" stroke="#0E5049" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4 19h16" stroke="#0E5049" strokeWidth="2" strokeLinecap="round" />
                </svg>
                {' '}
                <div style={{fontSize: "13px", fontWeight: "600", color: "#0E5049"}}>
                  Glissez vos fichiers ici
                </div>
                {' '}
                <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "2px"}}>
                  {"ou "}
                  <a href="#" style={{fontWeight: "600"}}>parcourir</a>
                  {" · PDF, DOCX, XLSX, JPG, PNG, TIFF, ZIP · 100 Mo max"}
                </div>
              </div>
            </div>
          </div>
        </section>
        {' '}
        <section style={{marginBottom: "56px"}}>
          <h2 style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700", color: "#0E5049", margin: "0 0 4px"}}>
            06 · Badges et chips
          </h2>
          {' '}
          <p style={{fontSize: "13px", color: "#4A4A4A", margin: "0 0 20px"}}>
            Statut : fond teinté, pastille pleine, texte foncé de la même famille. Confidentialité : contour, sans fond. Hauteur 22 px, rayon 4, libellé 12/600.
          </p>
          {' '}
          <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "24px", display: "flex", flexDirection: "column", gap: "20px"}}>
            <div style={{display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap"}}>
              <div style={{width: "130px", fontSize: "11px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B7E7B"}}>
                Statut
              </div>
              {' '}
              <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#E4F2EC", color: "#17604A", fontSize: "12px", fontWeight: "600"}}>
                <span style={{width: "6px", height: "6px", borderRadius: "50%", background: "#1E7A5A"}} />
                Validé
              </span>
              {' '}
              <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#FAF0DC", color: "#8A5D0E", fontSize: "12px", fontWeight: "600"}}>
                <span style={{width: "6px", height: "6px", borderRadius: "50%", background: "#C98A18"}} />
                En attente
              </span>
              {' '}
              <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#F9E9E6", color: "#B23B2E", fontSize: "12px", fontWeight: "600"}}>
                <span style={{width: "6px", height: "6px", borderRadius: "50%", background: "#B23B2E"}} />
                Échu
              </span>
              {' '}
              <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#EAEEF4", color: "#47546E", fontSize: "12px", fontWeight: "600"}}>
                <span style={{width: "6px", height: "6px", borderRadius: "50%", background: "#5B6B8A"}} />
                Gelé
              </span>
              {' '}
              <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#EDF1F0", color: "#4A4A4A", fontSize: "12px", fontWeight: "600"}}>
                <span style={{width: "6px", height: "6px", borderRadius: "50%", background: "#8AA09C"}} />
                Brouillon
              </span>
            </div>
            {' '}
            <div style={{display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap"}}>
              <div style={{width: "130px", fontSize: "11px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B7E7B"}}>
                Confidentialité
              </div>
              {' '}
              <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 8px", borderRadius: "4px", border: "1px solid #C9D4D2", color: "#4A4A4A", fontSize: "12px", fontWeight: "600"}}>
                Public
              </span>
              {' '}
              <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 8px", borderRadius: "4px", border: "1px solid #0E5049", color: "#0E5049", fontSize: "12px", fontWeight: "600"}}>
                Interne
              </span>
              {' '}
              <span style={{display: "inline-flex", alignItems: "center", gap: "5px", height: "22px", padding: "0 8px", borderRadius: "4px", border: "1px solid #8A5D0E", color: "#8A5D0E", fontSize: "12px", fontWeight: "600"}}>
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                  <rect x="2" y="5" width="8" height="6" rx="1" fill="#8A5D0E" />
                  <path d="M4 5V3.5a2 2 0 0 1 4 0V5" stroke="#8A5D0E" strokeWidth="1.4" />
                </svg>
                Confidentiel
              </span>
              {' '}
              <span style={{display: "inline-flex", alignItems: "center", gap: "5px", height: "22px", padding: "0 8px", borderRadius: "4px", border: "1px solid #B23B2E", color: "#B23B2E", fontSize: "12px", fontWeight: "600"}}>
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                  <rect x="2" y="5" width="8" height="6" rx="1" fill="#B23B2E" />
                  <path d="M4 5V3.5a2 2 0 0 1 4 0V5" stroke="#B23B2E" strokeWidth="1.4" />
                </svg>
                Secret
              </span>
            </div>
            {' '}
            <div style={{display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap"}}>
              <div style={{width: "130px", fontSize: "11px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B7E7B"}}>
                Chips mot-clé
              </div>
              {' '}
              <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "26px", padding: "0 4px 0 10px", borderRadius: "13px", background: "#E7F0EE", color: "#0E5049", fontSize: "13px", fontWeight: "600"}}>
                marché public
                <button aria-label="Retirer le mot-clé marché public" style={{width: "18px", height: "18px", border: "none", borderRadius: "50%", background: "transparent", color: "#0E5049", cursor: "pointer", fontSize: "13px", lineHeight: "1", padding: "0"}} className="ix13">
                  ×
                </button>
              </span>
              {' '}
              <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "26px", padding: "0 4px 0 10px", borderRadius: "13px", background: "#E7F0EE", color: "#0E5049", fontSize: "13px", fontWeight: "600"}}>
                exercice 2026
                <button aria-label="Retirer le mot-clé exercice 2026" style={{width: "18px", height: "18px", border: "none", borderRadius: "50%", background: "transparent", color: "#0E5049", cursor: "pointer", fontSize: "13px", lineHeight: "1", padding: "0"}} className="ix13">
                  ×
                </button>
              </span>
              {' '}
              <span style={{display: "inline-flex", alignItems: "center", height: "26px", padding: "0 10px", borderRadius: "13px", border: "1px dashed #C9D4D2", color: "#4A4A4A", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix21">
                + Ajouter
              </span>
            </div>
          </div>
        </section>
        {' '}
        <section style={{marginBottom: "56px"}}>
          <h2 style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700", color: "#0E5049", margin: "0 0 4px"}}>
            07 · Tableau de données et pagination
          </h2>
          {' '}
          <p style={{fontSize: "13px", color: "#4A4A4A", margin: "0 0 20px"}}>
            Lignes de 44 px, texte 13 px, en-tête triable (12/700 majuscules). Survol #FAFBFB, sélection #E7F0EE avec filet corail à gauche.
          </p>
          {' '}
          <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", overflow: "hidden"}}>
            <table style={{width: "100%", borderCollapse: "collapse", fontSize: "13px"}}>
              <thead>
                <tr style={{borderBottom: "1px solid #C9D4D2"}}>
                  <th style={{width: "40px", padding: "0 12px", height: "40px"}}>
                    <input type="checkbox" aria-label="Tout sélectionner" style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                  </th>
                  <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A", cursor: "pointer"}}>
                    Référence
                  </th>
                  <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#0E5049", cursor: "pointer"}}>
                    Date ↓
                  </th>
                  <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A", cursor: "pointer"}}>
                    Titre
                  </th>
                  <th style={{textAlign: "right", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                    Montant
                  </th>
                  <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                    Statut
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr style={{borderBottom: "1px solid #E3EAE8", background: "#E7F0EE", boxShadow: "inset 3px 0 0 #E2674C"}}>
                  <td style={{padding: "0 12px", height: "44px"}}>
                    <input type="checkbox" checked={true} readOnly={true} aria-label="Ligne sélectionnée" style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                  </td>
                  <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums", fontWeight: "600"}}>
                    FIN-2026-00412
                  </td>
                  <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums"}}>
                    12/03/2026
                  </td>
                  <td style={{padding: "0 12px"}}>
                    <a href="#" style={{textDecoration: "none", fontWeight: "600"}}>
                      Facture CIE n° 445210 — mars 2026
                    </a>
                  </td>
                  <td style={{padding: "0 12px", textAlign: "right", fontVariantNumeric: "tabular-nums"}}>
                    8 942 615 FCFA
                  </td>
                  <td style={{padding: "0 12px"}}>
                    <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#E4F2EC", color: "#17604A", fontSize: "12px", fontWeight: "600"}}>
                      <span style={{width: "6px", height: "6px", borderRadius: "50%", background: "#1E7A5A"}} />
                      Validé
                    </span>
                  </td>
                </tr>
                <tr style={{borderBottom: "1px solid #E3EAE8"}} className="ix11">
                  <td style={{padding: "0 12px", height: "44px"}}>
                    <input type="checkbox" aria-label="Sélectionner la ligne" style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                  </td>
                  <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums", fontWeight: "600"}}>
                    RH-2026-00187
                  </td>
                  <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums"}}>
                    05/02/2026
                  </td>
                  <td style={{padding: "0 12px"}}>
                    <a href="#" style={{textDecoration: "none", fontWeight: "600"}}>
                      Contrat de travail — KOUASSI Aya Bertille
                    </a>
                  </td>
                  <td style={{padding: "0 12px", textAlign: "right", fontVariantNumeric: "tabular-nums"}}>
                    —
                  </td>
                  <td style={{padding: "0 12px"}}>
                    <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#FAF0DC", color: "#8A5D0E", fontSize: "12px", fontWeight: "600"}}>
                      <span style={{width: "6px", height: "6px", borderRadius: "50%", background: "#C98A18"}} />
                      En attente
                    </span>
                  </td>
                </tr>
                <tr className="ix11">
                  <td style={{padding: "0 12px", height: "44px"}}>
                    <input type="checkbox" aria-label="Sélectionner la ligne" style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                  </td>
                  <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums", fontWeight: "600"}}>
                    JUR-2025-00093
                  </td>
                  <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums"}}>
                    18/11/2025
                  </td>
                  <td style={{padding: "0 12px"}}>
                    <a href="#" style={{textDecoration: "none", fontWeight: "600"}}>
                      {"Protocole d'accord — SCI Les Palmiers"}
                    </a>
                  </td>
                  <td style={{padding: "0 12px", textAlign: "right", fontVariantNumeric: "tabular-nums"}}>
                    45 800 000 FCFA
                  </td>
                  <td style={{padding: "0 12px"}}>
                    <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#EAEEF4", color: "#47546E", fontSize: "12px", fontWeight: "600"}}>
                      <span style={{width: "6px", height: "6px", borderRadius: "50%", background: "#5B6B8A"}} />
                      Gelé
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
            {' '}
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", borderTop: "1px solid #C9D4D2"}}>
              <div style={{fontSize: "13px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                1–25 sur 182 034 résultats
              </div>
              {' '}
              <div style={{display: "flex", gap: "4px", alignItems: "center"}}>
                <button disabled={true} style={{height: "28px", padding: "0 10px", border: "1px solid #E3EAE8", borderRadius: "6px", background: "#fff", color: "#8AA09C", fontFamily: "inherit", fontSize: "13px", cursor: "not-allowed"}}>
                  ‹ Précédent
                </button>
                {' '}
                <button style={{width: "28px", height: "28px", border: "none", borderRadius: "6px", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "13px", fontWeight: "700", cursor: "pointer", fontVariantNumeric: "tabular-nums"}}>
                  1
                </button>
                {' '}
                <button style={{width: "28px", height: "28px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#1C2B29", fontFamily: "inherit", fontSize: "13px", cursor: "pointer", fontVariantNumeric: "tabular-nums"}} className="ix3">
                  2
                </button>
                {' '}
                <button style={{width: "28px", height: "28px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#1C2B29", fontFamily: "inherit", fontSize: "13px", cursor: "pointer", fontVariantNumeric: "tabular-nums"}} className="ix3">
                  3
                </button>
                {' '}
                <span style={{fontSize: "13px", color: "#4A4A4A", padding: "0 4px"}}>…</span>
                {' '}
                <button style={{height: "28px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#1C2B29", fontFamily: "inherit", fontSize: "13px", cursor: "pointer", fontVariantNumeric: "tabular-nums"}} className="ix3">
                  7 282
                </button>
                {' '}
                <button style={{height: "28px", padding: "0 10px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#1C2B29", fontFamily: "inherit", fontSize: "13px", cursor: "pointer"}} className="ix3">
                  Suivant ›
                </button>
              </div>
            </div>
          </div>
        </section>
        {' '}
        <section style={{marginBottom: "56px"}}>
          <h2 style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700", color: "#0E5049", margin: "0 0 4px"}}>
            08 · Navigation
          </h2>
          {' '}
          <p style={{fontSize: "13px", color: "#4A4A4A", margin: "0 0 20px"}}>
            {"Menu latéral persistant de 232 px sur teal profond, élément actif marqué d'un filet corail. Fil d'Ariane et onglets pour la navigation locale."}
          </p>
          {' '}
          <div style={{display: "flex", gap: "24px", flexWrap: "wrap", alignItems: "flex-start"}}>
            <div style={{width: "232px", background: "#0E5049", borderRadius: "8px", padding: "16px 0", flexShrink: "0"}}>
              <div style={{display: "flex", alignItems: "center", gap: "10px", padding: "0 16px 16px", borderBottom: "1px solid rgba(255,255,255,.12)", marginBottom: "8px"}}>
                <div style={{width: "28px", height: "28px", background: "#fff", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", color: "#0E5049", fontWeight: "800", fontSize: "12px"}}>
                  GA
                </div>
                {' '}
                <div>
                  <div style={{color: "#fff", fontSize: "13px", fontWeight: "700"}}>
                    GED Archives
                  </div>
                  <div style={{color: "#9FBAB5", fontSize: "11px"}}>Service Archives</div>
                </div>
              </div>
              {' '}
              <div style={{display: "flex", flexDirection: "column"}}>
                <a href="#" style={{display: "flex", alignItems: "center", gap: "10px", padding: "9px 16px", color: "#CFE0DD", fontSize: "13px", fontWeight: "600", textDecoration: "none"}} className="ix29">
                  Tableau de bord
                </a>
                {' '}
                <a href="#" aria-current="page" style={{display: "flex", alignItems: "center", gap: "10px", padding: "9px 16px", color: "#fff", fontSize: "13px", fontWeight: "700", textDecoration: "none", background: "rgba(255,255,255,.1)", boxShadow: "inset 3px 0 0 #E2674C"}}>
                  Recherche
                </a>
                {' '}
                <a href="#" style={{display: "flex", alignItems: "center", gap: "10px", padding: "9px 16px", color: "#CFE0DD", fontSize: "13px", fontWeight: "600", textDecoration: "none"}} className="ix29">
                  Import
                </a>
                {' '}
                <a href="#" style={{display: "flex", alignItems: "center", gap: "10px", padding: "9px 16px", color: "#CFE0DD", fontSize: "13px", fontWeight: "600", textDecoration: "none"}} className="ix29">
                  Plan de classement
                </a>
                {' '}
                <a href="#" style={{display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 16px", color: "#CFE0DD", fontSize: "13px", fontWeight: "600", textDecoration: "none"}} className="ix29">
                  <span>Workflow</span>
                  <span style={{minWidth: "18px", height: "18px", padding: "0 5px", borderRadius: "9px", background: "#E2674C", color: "#fff", fontSize: "11px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center", fontVariantNumeric: "tabular-nums"}}>
                    7
                  </span>
                </a>
              </div>
            </div>
            {' '}
            <div style={{flex: "1", minWidth: "480px", display: "flex", flexDirection: "column", gap: "24px"}}>
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "20px"}}>
                <div style={{fontSize: "11px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B7E7B", marginBottom: "10px"}}>
                  {"Fil d'Ariane"}
                </div>
                {' '}
                <nav aria-label="Fil d'Ariane" style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px"}}>
                  <a href="#" style={{textDecoration: "none", color: "#4A4A4A"}} className="ix23">
                    Plan de classement
                  </a>
                  <span style={{color: "#8AA09C"}}>/</span>
                  {' '}
                  <a href="#" style={{textDecoration: "none", color: "#4A4A4A"}} className="ix23">
                    Finance
                  </a>
                  <span style={{color: "#8AA09C"}}>/</span>
                  {' '}
                  <a href="#" style={{textDecoration: "none", color: "#4A4A4A"}} className="ix23">
                    Factures fournisseurs
                  </a>
                  <span style={{color: "#8AA09C"}}>/</span>
                  {' '}
                  <span style={{fontWeight: "700", color: "#1C2B29"}}>Exercice 2026</span>
                </nav>
              </div>
              {' '}
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "20px"}}>
                <div style={{fontSize: "11px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B7E7B", marginBottom: "10px"}}>
                  Onglets
                </div>
                {' '}
                <div role="tablist" style={{display: "flex", gap: "4px", borderBottom: "1px solid #C9D4D2"}}>
                  <button role="tab" aria-selected="true" style={{padding: "10px 14px", border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: "700", color: "#0E5049", borderBottom: "2px solid #E2674C", marginBottom: "-1px", cursor: "pointer"}}>
                    Indexation
                  </button>
                  {' '}
                  <button role="tab" aria-selected="false" style={{padding: "10px 14px", border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", color: "#4A4A4A", borderBottom: "2px solid transparent", marginBottom: "-1px", cursor: "pointer"}} className="ix25">
                    {"Versions "}
                    <span style={{fontVariantNumeric: "tabular-nums", color: "#8AA09C"}}>3</span>
                  </button>
                  {' '}
                  <button role="tab" aria-selected="false" style={{padding: "10px 14px", border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", color: "#4A4A4A", borderBottom: "2px solid transparent", marginBottom: "-1px", cursor: "pointer"}} className="ix25">
                    Traçabilité
                  </button>
                  {' '}
                  <button role="tab" aria-selected="false" style={{padding: "10px 14px", border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", color: "#4A4A4A", borderBottom: "2px solid transparent", marginBottom: "-1px", cursor: "pointer"}} className="ix25">
                    Partage
                  </button>
                  {' '}
                  <button role="tab" aria-selected="false" style={{padding: "10px 14px", border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", color: "#4A4A4A", borderBottom: "2px solid transparent", marginBottom: "-1px", cursor: "pointer"}} className="ix25">
                    Documents liés
                  </button>
                </div>
              </div>
              {' '}
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "20px", display: "flex", gap: "40px", alignItems: "center"}}>
                <div>
                  <div style={{fontSize: "11px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B7E7B", marginBottom: "10px"}}>
                    Avatar
                  </div>
                  {' '}
                  <div style={{display: "flex", gap: "12px", alignItems: "center"}}>
                    <div style={{width: "24px", height: "24px", borderRadius: "50%", background: "#E7F0EE", color: "#0E5049", fontSize: "10px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center"}}>
                      KA
                    </div>
                    {' '}
                    <div style={{width: "32px", height: "32px", borderRadius: "50%", background: "#E7F0EE", color: "#0E5049", fontSize: "12px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center"}}>
                      KA
                    </div>
                    {' '}
                    <div style={{width: "40px", height: "40px", borderRadius: "50%", background: "#0E5049", color: "#fff", fontSize: "14px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center"}}>
                      KA
                    </div>
                  </div>
                </div>
                {' '}
                <div style={{display: "flex", alignItems: "center", gap: "10px"}}>
                  <div style={{width: "32px", height: "32px", borderRadius: "50%", background: "#E7F0EE", color: "#0E5049", fontSize: "12px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center"}}>
                    KA
                  </div>
                  {' '}
                  <div>
                    <div style={{fontSize: "13px", fontWeight: "700"}}>KOUAMÉ Adjoua</div>
                    <div style={{fontSize: "12px", color: "#4A4A4A"}}>
                      Archiviste · Service Archives
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {' '}
        <section style={{marginBottom: "56px"}}>
          <h2 style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700", color: "#0E5049", margin: "0 0 4px"}}>
            09 · Facettes de filtre
          </h2>
          {' '}
          <p style={{fontSize: "13px", color: "#4A4A4A", margin: "0 0 20px"}}>
            Panneau de 264 px, groupes repliables, compte par valeur en chiffres tabulaires. Les valeurs cochées remontent en tête de groupe.
          </p>
          {' '}
          <div style={{width: "264px", background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "16px"}}>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px"}}>
              <div style={{fontSize: "13px", fontWeight: "700"}}>Filtres</div>
              {' '}
              <button style={{border: "none", background: "transparent", fontFamily: "inherit", fontSize: "12px", fontWeight: "600", color: "#C4472B", cursor: "pointer", padding: "0"}} className="ix2">
                Tout effacer
              </button>
            </div>
            {' '}
            <div style={{borderTop: "1px solid #E3EAE8", padding: "12px 0"}}>
              <button style={{display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: "700", color: "#1C2B29", cursor: "pointer", padding: "0"}}>
                {"Catégorie "}
                <span style={{color: "#6B7E7B"}}>▾</span>
              </button>
              {' '}
              <div style={{display: "flex", flexDirection: "column", gap: "8px", marginTop: "10px"}}>
                <label style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", cursor: "pointer"}}>
                  <input type="checkbox" checked={true} readOnly={true} style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                  <span style={{flex: "1", fontWeight: "600"}}>Facture</span>
                  <span style={{fontSize: "12px", color: "#6B7E7B", fontVariantNumeric: "tabular-nums"}}>
                    182 034
                  </span>
                </label>
                {' '}
                <label style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", cursor: "pointer"}}>
                  <input type="checkbox" style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                  <span style={{flex: "1"}}>Contrat</span>
                  <span style={{fontSize: "12px", color: "#6B7E7B", fontVariantNumeric: "tabular-nums"}}>
                    45 210
                  </span>
                </label>
                {' '}
                <label style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", cursor: "pointer"}}>
                  <input type="checkbox" style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                  <span style={{flex: "1"}}>Courrier</span>
                  <span style={{fontSize: "12px", color: "#6B7E7B", fontVariantNumeric: "tabular-nums"}}>
                    96 778
                  </span>
                </label>
                {' '}
                <label style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", cursor: "pointer"}}>
                  <input type="checkbox" style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                  <span style={{flex: "1"}}>Procès-verbal</span>
                  <span style={{fontSize: "12px", color: "#6B7E7B", fontVariantNumeric: "tabular-nums"}}>
                    12 445
                  </span>
                </label>
                {' '}
                <button style={{border: "none", background: "transparent", fontFamily: "inherit", fontSize: "12px", fontWeight: "600", color: "#0E5049", cursor: "pointer", textAlign: "left", padding: "0"}} className="ix2">
                  Voir les 9 autres
                </button>
              </div>
            </div>
            {' '}
            <div style={{borderTop: "1px solid #E3EAE8", padding: "12px 0 0"}}>
              <button style={{display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: "700", color: "#1C2B29", cursor: "pointer", padding: "0"}}>
                {"Période "}
                <span style={{color: "#6B7E7B"}}>▸</span>
              </button>
            </div>
          </div>
        </section>
        {' '}
        <section style={{marginBottom: "56px"}}>
          <h2 style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700", color: "#0E5049", margin: "0 0 4px"}}>
            10 · Superpositions
          </h2>
          {' '}
          <p style={{fontSize: "13px", color: "#4A4A4A", margin: "0 0 20px"}}>
            Modale de confirmation obligatoire pour toute action destructrice, avec motif exigé pour la suppression définitive. Toasts en bas à droite, disparition après 6 s.
          </p>
          {' '}
          <div style={{display: "flex", gap: "24px", flexWrap: "wrap", alignItems: "flex-start"}}>
            <div style={{width: "440px", background: "#fff", borderRadius: "8px", boxShadow: "0 8px 24px rgba(28,43,41,.16)", border: "1px solid #E3EAE8"}}>
              <div style={{padding: "20px 24px 0"}}>
                <div style={{fontSize: "16px", fontWeight: "700", marginBottom: "8px"}}>
                  Placer 3 documents en corbeille ?
                </div>
                {' '}
                <p style={{fontSize: "13px", lineHeight: "19px", color: "#4A4A4A", margin: "0 0 16px"}}>
                  Les documents resteront restaurables pendant 30 jours, puis seront soumis à la procédure de suppression définitive. Cette action sera journalisée.
                </p>
              </div>
              {' '}
              <div style={{display: "flex", justifyContent: "flex-end", gap: "8px", padding: "16px 24px", borderTop: "1px solid #E3EAE8"}}>
                <button style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                  Annuler
                </button>
                {' '}
                <button style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#B23B2E", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix18">
                  Placer en corbeille
                </button>
              </div>
            </div>
            {' '}
            <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
              <div role="status" style={{display: "flex", alignItems: "center", gap: "10px", width: "360px", background: "#fff", border: "1px solid #E3EAE8", borderLeft: "3px solid #1E7A5A", borderRadius: "6px", boxShadow: "0 4px 12px rgba(28,43,41,.12)", padding: "12px 14px"}}>
                <div style={{fontSize: "13px", flex: "1"}}>
                  <strong style={{fontWeight: "700"}}>Version 4 déposée.</strong>
                  {" Le document a été soumis au circuit de validation."}
                </div>
                {' '}
                <button aria-label="Fermer la notification" style={{border: "none", background: "transparent", color: "#6B7E7B", cursor: "pointer", fontSize: "15px", padding: "0"}}>
                  ×
                </button>
              </div>
              {' '}
              <div role="alert" style={{display: "flex", alignItems: "center", gap: "10px", width: "360px", background: "#fff", border: "1px solid #E3EAE8", borderLeft: "3px solid #B23B2E", borderRadius: "6px", boxShadow: "0 4px 12px rgba(28,43,41,.12)", padding: "12px 14px"}}>
                <div style={{fontSize: "13px", flex: "1"}}>
                  <strong style={{fontWeight: "700"}}>{"Échec de l'import."}</strong>
                  {" Le fichier dépasse la taille maximale de 100 Mo."}
                </div>
                {' '}
                <button aria-label="Fermer la notification" style={{border: "none", background: "transparent", color: "#6B7E7B", cursor: "pointer", fontSize: "15px", padding: "0"}}>
                  ×
                </button>
              </div>
              {' '}
              <div role="status" style={{display: "flex", alignItems: "center", gap: "10px", width: "360px", background: "#fff", border: "1px solid #E3EAE8", borderLeft: "3px solid #E2674C", borderRadius: "6px", boxShadow: "0 4px 12px rgba(28,43,41,.12)", padding: "12px 14px"}}>
                <div style={{fontSize: "13px", flex: "1"}}>
                  <strong style={{fontWeight: "700"}}>Doublon détecté.</strong>
                  {" Une empreinte identique existe : FIN-2026-00408."}
                </div>
                {' '}
                <button style={{border: "none", background: "transparent", color: "#C4472B", fontFamily: "inherit", fontSize: "13px", fontWeight: "700", cursor: "pointer", padding: "0"}} className="ix2">
                  Voir
                </button>
              </div>
            </div>
          </div>
        </section>
        {' '}
        <section>
          <h2 style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700", color: "#0E5049", margin: "0 0 4px"}}>
            11 · États vide et chargement
          </h2>
          {' '}
          <p style={{fontSize: "13px", color: "#4A4A4A", margin: "0 0 20px"}}>
            {"L'état vide explique la cause et propose une action. Le chargement combine barres squelettes (listes) et anneau (actions ponctuelles). Jamais d'écran muet."}
          </p>
          {' '}
          <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px"}}>
            <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "48px 24px", textAlign: "center"}}>
              <div style={{width: "48px", height: "48px", borderRadius: "50%", background: "#E7F0EE", margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center"}}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="6" stroke="#0E5049" strokeWidth="2" />
                  <path d="M15.5 15.5L20 20" stroke="#0E5049" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              {' '}
              <div style={{fontSize: "15px", fontWeight: "700", marginBottom: "4px"}}>
                Aucun résultat
              </div>
              {' '}
              <div style={{fontSize: "13px", color: "#4A4A4A", maxWidth: "320px", margin: "0 auto 16px"}}>
                Aucun document ne correspond à « bordereau versement 2019 » avec les filtres actifs.
              </div>
              {' '}
              <button style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                Effacer les filtres
              </button>
            </div>
            {' '}
            <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "24px"}}>
              <div style={{display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px"}}>
                <div style={{width: "20px", height: "20px", border: "3px solid #E3EAE8", borderTopColor: "#0E5049", borderRadius: "50%", animation: "ds-spin .8s linear infinite"}} />
                {' '}
                <div style={{fontSize: "13px", fontWeight: "600", color: "#4A4A4A"}}>
                  Recherche en cours…
                </div>
              </div>
              {' '}
              <div style={{display: "flex", flexDirection: "column", gap: "14px"}}>
                <div style={{display: "flex", gap: "12px", alignItems: "center"}}>
                  <div style={{width: "110px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "ds-pulse 1.4s ease infinite"}} />
                  <div style={{flex: "1", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "ds-pulse 1.4s ease infinite"}} />
                  <div style={{width: "70px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "ds-pulse 1.4s ease infinite"}} />
                </div>
                {' '}
                <div style={{display: "flex", gap: "12px", alignItems: "center"}}>
                  <div style={{width: "110px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "ds-pulse 1.4s ease .15s infinite"}} />
                  <div style={{flex: "1", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "ds-pulse 1.4s ease .15s infinite"}} />
                  <div style={{width: "70px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "ds-pulse 1.4s ease .15s infinite"}} />
                </div>
                {' '}
                <div style={{display: "flex", gap: "12px", alignItems: "center"}}>
                  <div style={{width: "110px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "ds-pulse 1.4s ease .3s infinite"}} />
                  <div style={{flex: "1", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "ds-pulse 1.4s ease .3s infinite"}} />
                  <div style={{width: "70px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "ds-pulse 1.4s ease .3s infinite"}} />
                </div>
                {' '}
                <div style={{display: "flex", gap: "12px", alignItems: "center"}}>
                  <div style={{width: "110px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "ds-pulse 1.4s ease .45s infinite"}} />
                  <div style={{flex: "1", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "ds-pulse 1.4s ease .45s infinite"}} />
                  <div style={{width: "70px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "ds-pulse 1.4s ease .45s infinite"}} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
  );
}
