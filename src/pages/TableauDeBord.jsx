import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

class TableauDeBordInner extends React.Component {

    renderVals(){
      const etat = this.props.etat ?? 'normal';
      const vals = [2410,2680,2190,3050,2870,3320,3140,2960,3480,3260,3255,3842];
      const mois = ['Juil','Août','Sept','Oct','Nov','Déc','Jan','Fév','Mar','Avr','Mai','Juin'];
      const max = 4000;
      const bars = vals.map((v,i) => ({ val: v.toLocaleString('fr-FR').replace(/\u00A0/g,'\u202F'), mois: mois[i],
        h: Math.round(v/max*160) + 'px', color: i === vals.length-1 ? '#0E5049' : '#7FA9A3',
        title: `${mois[i]} : ${v} documents` }));
      const services = [
        {nom:'Finance', n:'214 806', pct:'100%'},
        {nom:'Ressources humaines', n:'96 118', pct:'45%'},
        {nom:'Juridique', n:'88 442', pct:'41%'},
        {nom:'Direction Générale', n:'52 037', pct:'24%'},
        {nom:'Autres services', n:'36 109', pct:'17%'}
      ].map(s => ({...s, n: s.n.replace(/ /g,'\u202F')}));
      const S = {'Validé':['#E4F2EC','#17604A','#1E7A5A'],'En attente':['#FAF0DC','#8A5D0E','#C98A18'],'Brouillon':['#EDF1F0','#4A4A4A','#8AA09C']};
      const depots = [
        {ref:'FIN-2026-00516',titre:'Facture TOTAL CI — carburant flotte juin 2026',par:'TRAORÉ Ibrahim',heure:'08:04',statut:'En attente'},
        {ref:'RH-2026-00229',titre:'Attestation de travail — DIABATÉ Fatoumata',par:'KOUAMÉ Adjoua',heure:'07:52',statut:'Validé'},
        {ref:'JUR-2026-00061',titre:'Avenant n° 2 — bail commercial Plateau',par:'YAO Serge Patrick',heure:'07:41',statut:'En attente'},
        {ref:'DG-2026-00044',titre:'Compte rendu du comité de direction du 10/06/2026',par:'BAMBA Aminata',heure:'07:20',statut:'Brouillon'},
        {ref:'FIN-2026-00515',titre:'Bon de commande n° 2026-0884 — mobilier',par:'TRAORÉ Ibrahim',heure:'06:58',statut:'Validé'},
        {ref:'RH-2026-00228',titre:'Contrat de stage — GBAGBO Marie-Josée',par:'KOUAMÉ Adjoua',heure:'06:44',statut:'Validé'}
      ].map(d => { const s = S[d.statut]; return {...d, sBg:s[0], sFg:s[1], sDot:s[2]}; });
      return { isLoading: etat === 'chargement', isError: etat === 'erreur', isEmpty: etat === 'fonds vide',
        isReady: etat === 'normal', bars, services, depots };
    }
  
  render() {
    const $ = this.renderVals();
    return (
      <div style={{flex: "1", display: "flex", flexDirection: "column", minWidth: "0"}}>
        <header style={{height: "64px", flexShrink: "0", background: "#fff", borderBottom: "1px solid #E3EAE8", display: "flex", alignItems: "center", gap: "16px", padding: "0 24px"}}>
          <div style={{position: "relative", flex: "1", maxWidth: "560px"}}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{position: "absolute", left: "12px", top: "12px"}}>
              <circle cx="7" cy="7" r="4.5" stroke="#6B7E7B" strokeWidth="1.5" />
              <path d="M10.5 10.5L14 14" stroke="#6B7E7B" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            {' '}
            <input type="search" aria-label="Rechercher un document" placeholder="Rechercher parmi 487 512 documents…" style={{width: "100%", boxSizing: "border-box", height: "40px", padding: "0 12px 0 36px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", color: "#1C2B29", background: "#fff"}} className="ix1" />
          </div>
          {' '}
          <div style={{flex: "1"}} />
          {' '}
          <button onClick={() => this.props.navigate('/import')} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#C4472B", color: "#fff", fontFamily: "inherit", fontSize: "13px", fontWeight: "700", cursor: "pointer", whiteSpace: "nowrap"}} className="ix6">
            Déposer un document
          </button>
        </header>
        {' '}
        <main className="gd-contenu" style={{flex: "1", overflowY: "auto", padding: "24px"}}>
          <div style={{display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", marginBottom: "20px"}}>
            <div>
              <h1 style={{fontSize: "28px", lineHeight: "36px", fontWeight: "800", margin: "0 0 2px"}}>
                Bonjour Adjoua
              </h1>
              {' '}
              <div style={{fontSize: "13px", color: "#4A4A4A"}}>
                Vendredi 12 juin 2026 · dernière synchronisation à 08:12
              </div>
            </div>
            {' '}
            <div style={{display: "flex", gap: "8px", alignItems: "center"}}>
              <label htmlFor="periode" style={{fontSize: "13px", color: "#4A4A4A"}}>
                Période
              </label>
              {' '}
              <select id="periode" style={{height: "36px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#1C2B29"}} className="ix1">
                <option>12 derniers mois</option>
                <option>Exercice 2026</option>
                <option>30 derniers jours</option>
              </select>
              {' '}
              <button style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                Exporter
              </button>
            </div>
          </div>
          {' '}
          {$.isLoading ? (
            <>
            <div style={{display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px", marginBottom: "16px"}}>
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "16px"}}>
                <div style={{width: "60%", height: "11px", background: "#E3EAE8", borderRadius: "4px", animation: "d-pulse 1.4s ease infinite"}} />
                <div style={{width: "75%", height: "26px", background: "#E3EAE8", borderRadius: "4px", margin: "14px 0 10px", animation: "d-pulse 1.4s ease infinite"}} />
                <div style={{width: "45%", height: "11px", background: "#E3EAE8", borderRadius: "4px", animation: "d-pulse 1.4s ease infinite"}} />
              </div>
              {' '}
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "16px"}}>
                <div style={{width: "60%", height: "11px", background: "#E3EAE8", borderRadius: "4px", animation: "d-pulse 1.4s ease .15s infinite"}} />
                <div style={{width: "75%", height: "26px", background: "#E3EAE8", borderRadius: "4px", margin: "14px 0 10px", animation: "d-pulse 1.4s ease .15s infinite"}} />
                <div style={{width: "45%", height: "11px", background: "#E3EAE8", borderRadius: "4px", animation: "d-pulse 1.4s ease .15s infinite"}} />
              </div>
              {' '}
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "16px"}}>
                <div style={{width: "60%", height: "11px", background: "#E3EAE8", borderRadius: "4px", animation: "d-pulse 1.4s ease .3s infinite"}} />
                <div style={{width: "75%", height: "26px", background: "#E3EAE8", borderRadius: "4px", margin: "14px 0 10px", animation: "d-pulse 1.4s ease .3s infinite"}} />
                <div style={{width: "45%", height: "11px", background: "#E3EAE8", borderRadius: "4px", animation: "d-pulse 1.4s ease .3s infinite"}} />
              </div>
              {' '}
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "16px"}}>
                <div style={{width: "60%", height: "11px", background: "#E3EAE8", borderRadius: "4px", animation: "d-pulse 1.4s ease .45s infinite"}} />
                <div style={{width: "75%", height: "26px", background: "#E3EAE8", borderRadius: "4px", margin: "14px 0 10px", animation: "d-pulse 1.4s ease .45s infinite"}} />
                <div style={{width: "45%", height: "11px", background: "#E3EAE8", borderRadius: "4px", animation: "d-pulse 1.4s ease .45s infinite"}} />
              </div>
            </div>
            {' '}
            <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "24px", display: "flex", alignItems: "center", gap: "10px", height: "260px", justifyContent: "center"}}>
              <div style={{width: "20px", height: "20px", border: "3px solid #E3EAE8", borderTopColor: "#0E5049", borderRadius: "50%", animation: "d-spin .8s linear infinite"}} />
              {' '}
              <div style={{fontSize: "13px", fontWeight: "600", color: "#4A4A4A"}}>
                Calcul des indicateurs…
              </div>
            </div>
            </>
          ) : null}
          {' '}
          {$.isError ? (
            <div role="alert" style={{background: "#fff", border: "1px solid #E3EAE8", borderLeft: "3px solid #B23B2E", borderRadius: "8px", padding: "32px", textAlign: "center"}}>
              <div style={{width: "48px", height: "48px", borderRadius: "50%", background: "#F9E9E6", margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center"}}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 8v5" stroke="#B23B2E" strokeWidth="2.4" strokeLinecap="round" />
                  <circle cx="12" cy="16.6" r="1.4" fill="#B23B2E" />
                  <circle cx="12" cy="12" r="9" stroke="#B23B2E" strokeWidth="2" />
                </svg>
              </div>
              {' '}
              <div style={{fontSize: "15px", fontWeight: "700", marginBottom: "4px"}}>
                Indicateurs indisponibles
              </div>
              {' '}
              <div style={{fontSize: "13px", color: "#4A4A4A", maxWidth: "440px", margin: "0 auto 16px"}}>
                {"Le calcul statistique n'a pas abouti. Les documents restent consultables depuis la recherche. Dernier calcul valide : hier à 23:00."}
              </div>
              {' '}
              <div style={{display: "flex", gap: "8px", justifyContent: "center"}}>
                <button style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix5">
                  Relancer le calcul
                </button>
                {' '}
                <Link to="/recherche" style={{height: "36px", padding: "0 12px", borderRadius: "6px", display: "inline-flex", alignItems: "center", color: "#0E5049", fontSize: "14px", fontWeight: "600", textDecoration: "none"}} className="ix3">
                  Aller à la recherche
                </Link>
              </div>
            </div>
          ) : null}
          {' '}
          {$.isEmpty ? (
            <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "64px 24px", textAlign: "center"}}>
              <div style={{width: "48px", height: "48px", borderRadius: "50%", background: "#E7F0EE", margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center"}}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 16V5m0 0l-4 4m4-4l4 4" stroke="#0E5049" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4 19h16" stroke="#0E5049" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              {' '}
              <div style={{fontSize: "15px", fontWeight: "700", marginBottom: "4px"}}>
                Aucun document dans le fonds
              </div>
              {' '}
              <div style={{fontSize: "13px", color: "#4A4A4A", maxWidth: "400px", margin: "0 auto 20px"}}>
                Les indicateurs apparaîtront dès le premier dépôt. Commencez par importer un lot ou définir le plan de classement.
              </div>
              {' '}
              <div style={{display: "flex", gap: "8px", justifyContent: "center"}}>
                <button onClick={() => this.props.navigate('/import')} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#C4472B", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "700", cursor: "pointer"}} className="ix7">
                  Déposer un document
                </button>
                {' '}
                <button onClick={() => this.props.navigate('/plan-de-classement')} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                  Définir le plan de classement
                </button>
              </div>
            </div>
          ) : null}
          {' '}
          {$.isReady ? (
            <>
            <div style={{display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px", marginBottom: "16px"}}>
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "16px"}}>
                <div style={{fontSize: "12px", fontWeight: "700", letterSpacing: ".04em", textTransform: "uppercase", color: "#4A4A4A", marginBottom: "10px"}}>
                  Volume total
                </div>
                {' '}
                <div style={{fontSize: "30px", lineHeight: "34px", fontWeight: "800", fontVariantNumeric: "tabular-nums"}}>
                  487 512
                </div>
                {' '}
                <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px", fontVariantNumeric: "tabular-nums"}}>
                  {"1,42 To utilisés sur 2 To · "}
                  <span style={{color: "#1E7A5A", fontWeight: "600"}}>+2,1 % ce mois</span>
                </div>
                {' '}
                <div style={{height: "4px", background: "#E3EAE8", borderRadius: "2px", marginTop: "10px"}}>
                  <div style={{width: "71%", height: "4px", background: "#0E5049", borderRadius: "2px"}} />
                </div>
              </div>
              {' '}
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "16px"}}>
                <div style={{fontSize: "12px", fontWeight: "700", letterSpacing: ".04em", textTransform: "uppercase", color: "#4A4A4A", marginBottom: "10px"}}>
                  Documents du mois
                </div>
                {' '}
                <div style={{fontSize: "30px", lineHeight: "34px", fontWeight: "800", fontVariantNumeric: "tabular-nums"}}>
                  3 842
                </div>
                {' '}
                <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px", fontVariantNumeric: "tabular-nums"}}>
                  {"Juin 2026 · "}
                  <span style={{color: "#1E7A5A", fontWeight: "600"}}>+18 % vs mai</span>
                </div>
                {' '}
                <div style={{display: "flex", alignItems: "flex-end", gap: "3px", height: "24px", marginTop: "10px"}}>
                  <div style={{flex: "1", height: "40%", background: "#C9D4D2", borderRadius: "1px"}} />
                  <div style={{flex: "1", height: "55%", background: "#C9D4D2", borderRadius: "1px"}} />
                  <div style={{flex: "1", height: "48%", background: "#C9D4D2", borderRadius: "1px"}} />
                  <div style={{flex: "1", height: "70%", background: "#C9D4D2", borderRadius: "1px"}} />
                  <div style={{flex: "1", height: "62%", background: "#C9D4D2", borderRadius: "1px"}} />
                  <div style={{flex: "1", height: "85%", background: "#C9D4D2", borderRadius: "1px"}} />
                  <div style={{flex: "1", height: "100%", background: "#0E5049", borderRadius: "1px"}} />
                </div>
              </div>
              {' '}
              <Link to="/workflow" style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "16px", textDecoration: "none", color: "inherit", display: "block"}} className="ix8">
                <div style={{display: "flex", alignItems: "center", gap: "6px", marginBottom: "10px"}}>
                  <span style={{width: "6px", height: "6px", borderRadius: "50%", background: "#C98A18"}} />
                  <div style={{fontSize: "12px", fontWeight: "700", letterSpacing: ".04em", textTransform: "uppercase", color: "#4A4A4A"}}>
                    En attente de validation
                  </div>
                </div>
                {' '}
                <div style={{fontSize: "30px", lineHeight: "34px", fontWeight: "800", fontVariantNumeric: "tabular-nums", color: "#8A5D0E"}}>
                  127
                </div>
                {' '}
                <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>
                  {"dont "}
                  <strong style={{fontWeight: "700"}}>7 qui vous sont affectés</strong>
                </div>
                {' '}
                <div style={{fontSize: "12px", fontWeight: "700", color: "#0E5049", marginTop: "10px"}}>
                  Ouvrir ma liste de travail →
                </div>
              </Link>
              {' '}
              <Link to="/cycle-de-vie" style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "16px", textDecoration: "none", color: "inherit", display: "block"}} className="ix9">
                <div style={{display: "flex", alignItems: "center", gap: "6px", marginBottom: "10px"}}>
                  <span style={{width: "6px", height: "6px", borderRadius: "50%", background: "#B23B2E"}} />
                  <div style={{fontSize: "12px", fontWeight: "700", letterSpacing: ".04em", textTransform: "uppercase", color: "#4A4A4A"}}>
                    Échéances proches
                  </div>
                </div>
                {' '}
                <div style={{fontSize: "30px", lineHeight: "34px", fontWeight: "800", fontVariantNumeric: "tabular-nums", color: "#B23B2E"}}>
                  312
                </div>
                {' '}
                <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>
                  DUA échue sous 90 jours · 48 sous 30 jours
                </div>
                {' '}
                <div style={{fontSize: "12px", fontWeight: "700", color: "#0E5049", marginTop: "10px"}}>
                  Préparer un bordereau →
                </div>
              </Link>
            </div>
            {' '}
            <div style={{display: "grid", gridTemplateColumns: "1fr 340px", gap: "16px", marginBottom: "16px", alignItems: "start"}}>
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "20px"}}>
                <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "4px"}}>
                  <div>
                    <h2 style={{fontSize: "15px", fontWeight: "700", margin: "0"}}>
                      Évolution des dépôts
                    </h2>
                    {' '}
                    <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "2px"}}>
                      Documents archivés par mois · 12 derniers mois
                    </div>
                  </div>
                  {' '}
                  <div style={{display: "flex", gap: "14px", fontSize: "12px", color: "#4A4A4A", alignItems: "center"}}>
                    <span style={{display: "flex", alignItems: "center", gap: "6px"}}>
                      <span style={{width: "10px", height: "10px", borderRadius: "2px", background: "#0E5049"}} />
                      Dépôts
                    </span>
                    {' '}
                    <span style={{display: "flex", alignItems: "center", gap: "6px"}}>
                      <span style={{width: "10px", height: "2px", background: "#E2674C"}} />
                      Moyenne mobile
                    </span>
                  </div>
                </div>
                {' '}
                <div style={{display: "flex", alignItems: "flex-end", gap: "10px", height: "200px", marginTop: "20px", position: "relative"}}>
                  <div style={{position: "absolute", inset: "0", display: "flex", flexDirection: "column", justifyContent: "space-between", pointerEvents: "none"}}>
                    <div style={{borderTop: "1px solid #E3EAE8"}} />
                    <div style={{borderTop: "1px solid #E3EAE8"}} />
                    <div style={{borderTop: "1px solid #E3EAE8"}} />
                    <div style={{borderTop: "1px solid #E3EAE8"}} />
                  </div>
                  {' '}
                  {$.bars.map((b, bIdx) => (
                    <div key={bIdx} title={b.title} style={{flex: "1", display: "flex", flexDirection: "column", justifyContent: "flex-end", height: "100%", position: "relative", cursor: "default"}}>
                      <div style={{fontSize: "11px", fontWeight: "600", color: "#4A4A4A", textAlign: "center", marginBottom: "4px", fontVariantNumeric: "tabular-nums"}}>
                        {b.val}
                      </div>
                      {' '}
                      <div style={{height: b.h, background: b.color, borderRadius: "3px 3px 0 0"}} />
                    </div>
                  ))}
                </div>
                {' '}
                <div style={{display: "flex", gap: "10px", marginTop: "8px", borderTop: "1px solid #C9D4D2", paddingTop: "8px"}}>
                  {$.bars.map((b, bIdx) => (
                    <div key={bIdx} style={{flex: "1", textAlign: "center", fontSize: "11px", color: "#4A4A4A"}}>
                      {b.mois}
                    </div>
                  ))}
                </div>
              </div>
              {' '}
              <div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
                <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "20px"}}>
                  <h2 style={{fontSize: "15px", fontWeight: "700", margin: "0 0 14px"}}>
                    Répartition par service
                  </h2>
                  {' '}
                  <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
                    {$.services.map((s, sIdx) => (
                      <div key={sIdx}>
                        <div style={{display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "5px"}}>
                          <span style={{fontWeight: "600"}}>{s.nom}</span>
                          <span style={{color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>{s.n}</span>
                        </div>
                        {' '}
                        <div style={{height: "6px", background: "#E3EAE8", borderRadius: "3px"}}>
                          <div style={{width: s.pct, height: "6px", background: "#0E5049", borderRadius: "3px"}} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {' '}
                <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "20px"}}>
                  <h2 style={{fontSize: "15px", fontWeight: "700", margin: "0 0 12px"}}>
                    Raccourcis
                  </h2>
                  {' '}
                  <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px"}}>
                    <Link to="/import" style={{display: "flex", flexDirection: "column", gap: "6px", padding: "12px", border: "1px solid #E3EAE8", borderRadius: "6px", textDecoration: "none", color: "#1C2B29", fontSize: "13px", fontWeight: "600"}} className="ix10">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 10V2m0 0L5 5m3-3l3 3" stroke="#0E5049" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M2 13h12" stroke="#0E5049" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                      Import en lot
                    </Link>
                    {' '}
                    <Link to="/cycle-de-vie" style={{display: "flex", flexDirection: "column", gap: "6px", padding: "12px", border: "1px solid #E3EAE8", borderRadius: "6px", textDecoration: "none", color: "#1C2B29", fontSize: "13px", fontWeight: "600"}} className="ix10">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect x="2.5" y="2" width="11" height="12" rx="1.5" stroke="#0E5049" strokeWidth="1.4" />
                        <path d="M5.5 6h5M5.5 9h3" stroke="#0E5049" strokeWidth="1.4" strokeLinecap="round" />
                      </svg>
                      {"Bordereau d'élimination"}
                    </Link>
                    {' '}
                    <Link to="/recherche" style={{display: "flex", flexDirection: "column", gap: "6px", padding: "12px", border: "1px solid #E3EAE8", borderRadius: "6px", textDecoration: "none", color: "#1C2B29", fontSize: "13px", fontWeight: "600"}} className="ix10">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="7" cy="7" r="4.5" stroke="#0E5049" strokeWidth="1.5" />
                        <path d="M10.5 10.5L14 14" stroke="#0E5049" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                      Mes recherches
                    </Link>
                    {' '}
                    <Link to="/plan-de-classement" style={{display: "flex", flexDirection: "column", gap: "6px", padding: "12px", border: "1px solid #E3EAE8", borderRadius: "6px", textDecoration: "none", color: "#1C2B29", fontSize: "13px", fontWeight: "600"}} className="ix10">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect x="2" y="4" width="12" height="9" rx="1.5" stroke="#0E5049" strokeWidth="1.4" />
                        <path d="M5 4V2.5h6V4" stroke="#0E5049" strokeWidth="1.4" />
                      </svg>
                      Boîtes en prêt
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            {' '}
            <div style={{display: "grid", gridTemplateColumns: "1fr 340px", gap: "16px", alignItems: "start"}}>
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", overflow: "hidden"}}>
                <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: "1px solid #E3EAE8"}}>
                  <h2 style={{fontSize: "15px", fontWeight: "700", margin: "0"}}>
                    Derniers dépôts
                  </h2>
                  {' '}
                  <Link to="/recherche" style={{fontSize: "13px", fontWeight: "600", textDecoration: "none"}}>
                    Tout voir
                  </Link>
                </div>
                {' '}
                <table style={{width: "100%", borderCollapse: "collapse", fontSize: "13px", tableLayout: "fixed"}}>
                  <colgroup>
                    <col style={{width: "132px"}} />
                    <col />
                    <col style={{width: "150px"}} />
                    <col style={{width: "104px"}} />
                    <col style={{width: "112px"}} />
                  </colgroup>
                  <thead>
                    <tr style={{borderBottom: "1px solid #C9D4D2"}}>
                      <th style={{textAlign: "left", padding: "0 12px", height: "36px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Référence
                      </th>
                      <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Titre
                      </th>
                      <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Déposé par
                      </th>
                      <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Heure
                      </th>
                      <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Statut
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {$.depots.map((d, dIdx) => (
                      <tr key={dIdx} style={{borderBottom: "1px solid #E3EAE8"}} className="ix11">
                        <td style={{padding: "0 12px", height: "44px", fontVariantNumeric: "tabular-nums", fontWeight: "600", whiteSpace: "nowrap"}}>
                          {d.ref}
                        </td>
                        <td style={{padding: "0 12px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                          <Link to="/fiche-document" style={{textDecoration: "none", fontWeight: "600"}} className="ix2">
                            {d.titre}
                          </Link>
                        </td>
                        <td style={{padding: "0 12px", color: "#4A4A4A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                          {d.par}
                        </td>
                        <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums", color: "#4A4A4A"}}>
                          {d.heure}
                        </td>
                        <td style={{padding: "0 12px"}}>
                          <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: d.sBg, color: d.sFg, fontSize: "12px", fontWeight: "600", whiteSpace: "nowrap"}}>
                            <span style={{width: "6px", height: "6px", borderRadius: "50%", background: d.sDot, flexShrink: "0"}} />
                            {d.statut}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {' '}
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "20px"}}>
                <h2 style={{fontSize: "15px", fontWeight: "700", margin: "0 0 12px"}}>
                  Alertes
                </h2>
                {' '}
                <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                  <div style={{borderLeft: "3px solid #B23B2E", background: "#FAFBFB", borderRadius: "0 6px 6px 0", padding: "10px 12px"}}>
                    <div style={{fontSize: "13px", fontWeight: "700", marginBottom: "2px"}}>
                      48 documents échus sous 30 jours
                    </div>
                    {' '}
                    <div style={{fontSize: "12px", color: "#4A4A4A"}}>
                      {"Fonds Finance — factures fournisseurs 2016. "}
                      <Link to="/workflow" style={{fontWeight: "600"}}>Traiter</Link>
                    </div>
                  </div>
                  {' '}
                  <div style={{borderLeft: "3px solid #E2674C", background: "#FAFBFB", borderRadius: "0 6px 6px 0", padding: "10px 12px"}}>
                    <div style={{fontSize: "13px", fontWeight: "700", marginBottom: "2px"}}>
                      {"3 doublons détectés à l'import"}
                    </div>
                    {' '}
                    <div style={{fontSize: "12px", color: "#4A4A4A"}}>
                      {"Lot déposé ce matin par TRAORÉ Ibrahim. "}
                      <Link to="/workflow" style={{fontWeight: "600"}}>Examiner</Link>
                    </div>
                  </div>
                  {' '}
                  <div style={{borderLeft: "3px solid #C98A18", background: "#FAFBFB", borderRadius: "0 6px 6px 0", padding: "10px 12px"}}>
                    <div style={{fontSize: "13px", fontWeight: "700", marginBottom: "2px"}}>
                      12 documents sans mots-clés
                    </div>
                    {' '}
                    <div style={{fontSize: "12px", color: "#4A4A4A"}}>
                      {"Indexation incomplète depuis plus de 7 jours. "}
                      <Link to="/workflow" style={{fontWeight: "600"}}>Compléter</Link>
                    </div>
                  </div>
                  {' '}
                  <div style={{borderLeft: "3px solid #5B6B8A", background: "#FAFBFB", borderRadius: "0 6px 6px 0", padding: "10px 12px"}}>
                    <div style={{fontSize: "13px", fontWeight: "700", marginBottom: "2px"}}>
                      2 boîtes en prêt en retard
                    </div>
                    {' '}
                    <div style={{fontSize: "12px", color: "#4A4A4A"}}>
                      {"Retour prévu le 05/06/2026 — Service Juridique. "}
                      <Link to="/workflow" style={{fontWeight: "600"}}>Relancer</Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </>
          ) : null}
        </main>
      </div>
    );
  }
}

export default function TableauDeBord(props) {
  const navigate = useNavigate()
  return <TableauDeBordInner navigate={navigate} {...props} />
}
