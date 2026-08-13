import React from 'react'
import { Link } from 'react-router-dom'

class WorkflowInner extends React.Component {

    state = { sel:0, filtre:'À traiter', motif:'', erreurMotif:false, traitees:{}, toast:null, toastBd:'#1E7A5A' };
    componentWillUnmount(){ clearTimeout(this._t); }
    show(msg, bd){ clearTimeout(this._t); this.setState({toast:msg, toastBd: bd || '#1E7A5A'});
      this._t = setTimeout(()=>this.setState({toast:null}), 6000); }
    renderVals(){
      const E = {'Validation':['#FAF0DC','#8A5D0E','#C98A18'],"Contrôle d'indexation":['#FAF0DC','#8A5D0E','#C98A18'],'Archivage définitif':['#E7F0EE','#0E5049','#0E5049']};
      const C = {'Public':['#4A4A4A','#C9D4D2'],'Interne':['#0E5049','#0E5049'],'Confidentiel':['#8A5D0E','#8A5D0E'],'Secret':['#B23B2E','#B23B2E']};
      const src = [
        {ref:'FIN-2026-00516', titre:'Facture TOTAL CI — carburant flotte juin 2026', service:'Finance', par:'TRAORÉ Ibrahim',
         date:'10/06/2026', etape:'Validation', conf:'Interne', categorie:'Facture', dua:'10 ans',
         motscles:'carburant, exercice 2026', jours:2, anomalie:''},
        {ref:'JUR-2026-00061', titre:"Avenant n° 2 — bail commercial Plateau", service:'Juridique', par:'YAO Serge Patrick',
         date:'09/06/2026', etape:'Validation', conf:'Confidentiel', categorie:'Contrat', dua:'30 ans',
         motscles:'bail, avenant', jours:3, anomalie:"La date du document (09/06/2026) est postérieure à la date de signature indiquée en page 2."},
        {ref:'RH-2026-00229', titre:'Attestation de travail — DIABATÉ Fatoumata', service:'Ressources humaines', par:'KOUAMÉ Adjoua',
         date:'08/06/2026', etape:"Contrôle d'indexation", conf:'Confidentiel', categorie:'Courrier', dua:'5 ans',
         motscles:'—', jours:5, anomalie:'Aucun mot-clé renseigné : indexation incomplète.'},
        {ref:'DG-2026-00044', titre:'Compte rendu du comité de direction du 10/06/2026', service:'Direction Générale', par:'BAMBA Aminata',
         date:'10/06/2026', etape:'Validation', conf:'Confidentiel', categorie:'Procès-verbal', dua:'30 ans',
         motscles:'comité de direction, 2026', jours:6, anomalie:''},
        {ref:'FIN-2026-00515', titre:'Bon de commande n° 2026-0884 — mobilier', service:'Finance', par:'TRAORÉ Ibrahim',
         date:'07/06/2026', etape:'Validation', conf:'Interne', categorie:'Bon de commande', dua:'10 ans',
         motscles:'mobilier, fournisseur SIB', jours:8, anomalie:''},
        {ref:'JUR-2026-00058', titre:'Mise en demeure — fournisseur DELTA BTP', service:'Juridique', par:'YAO Serge Patrick',
         date:'05/06/2026', etape:'Validation', conf:'Confidentiel', categorie:'Courrier', dua:'10 ans',
         motscles:'contentieux, mise en demeure', jours:-1, anomalie:''},
        {ref:'RH-2026-00228', titre:'Contrat de stage — GBAGBO Marie-Josée', service:'Ressources humaines', par:'KOUAMÉ Adjoua',
         date:'04/06/2026', etape:'Archivage définitif', conf:'Confidentiel', categorie:'Contrat', dua:'50 ans',
         motscles:'stage, 2026', jours:9, anomalie:''}
      ];
      const traitees = this.state.traitees;
      const restants = src.filter(d => !traitees[d.ref]);
      const vide = restants.length === 0;
      const selIdx = Math.min(this.state.sel, Math.max(0, restants.length - 1));
      const courantSrc = restants[selIdx];
      const taches = restants.map((d, i) => { const e = E[d.etape]; const retard = d.jours < 0;
        return {...d, eBg:e[0], eFg:e[1], eDot:e[2],
          delai: retard ? 'En retard' : (d.jours <= 3 ? `J−${d.jours}` : `${d.jours} j`),
          delaiFg: retard ? '#B23B2E' : (d.jours <= 3 ? '#8A5D0E' : '#4A4A4A'),
          bg: i === selIdx ? '#E7F0EE' : '#fff',
          inset: i === selIdx ? 'inset 3px 0 0 #E2674C' : 'none',
          onClick: () => this.setState({sel:i, motif:'', erreurMotif:false}) }; });
      const courant = courantSrc ? { ...courantSrc,
        cFg: C[courantSrc.conf][0], cBd: C[courantSrc.conf][1],
        delaiLong: courantSrc.jours < 0 ? 'échéance dépassée depuis 1 jour' : `à traiter sous ${courantSrc.jours} jour${courantSrc.jours>1?'s':''}` } : {};
      const circuit = [
        {etape:'Dépôt', detail:`${courantSrc ? courantSrc.par : ''} · ${courantSrc ? courantSrc.date : ''}`, dot:'#1E7A5A', trait:'#1E7A5A', fg:'#1C2B29', hauteur:'20px'},
        {etape:"Contrôle d'indexation", detail:'KOUAMÉ Adjoua · 11/06/2026 08:20', dot:'#1E7A5A', trait:'#1E7A5A', fg:'#1C2B29', hauteur:'20px'},
        {etape:'Validation', detail:'En attente · BAMBA Aminata (vous)', dot:'#C98A18', trait:'#C9D4D2', fg:'#8A5D0E', hauteur:'20px'},
        {etape:'Archivage définitif', detail:'Automatique après validation', dot:'#C9D4D2', trait:'transparent', fg:'#4A4A4A', hauteur:'0px'}
      ];
      const historique = [
        {action:'Affecté au groupe Valideurs', qui:'Automatique', quand:'11/06/2026 08:21', motif:''},
        {action:"Contrôle d'indexation validé", qui:'KOUAMÉ Adjoua', quand:'11/06/2026 08:20', motif:''},
        {action:'Complément fourni', qui:'TRAORÉ Ibrahim', quand:'10/06/2026 16:40', motif:'Ajout du bon de livraison en page 4.'},
        {action:'Complément demandé', qui:'KOUAMÉ Adjoua', quand:'10/06/2026 14:05', motif:'Le bon de livraison associé manque au document.'},
        {action:'Document déposé', qui:'TRAORÉ Ibrahim', quand:'10/06/2026 08:04', motif:''}
      ];
      const filtres = ['À traiter','Déléguées','Traitées'].map(label => { const actif = label === this.state.filtre;
        return { label, bd: actif ? '#0E5049' : '#C9D4D2', bg: actif ? '#0E5049' : '#fff', fg: actif ? '#fff' : '#1C2B29',
          onClick: () => this.setState({filtre: label}) }; });
      const traiter = (msg, bd, exigeMotif) => {
        if (!courantSrc) return;
        if (exigeMotif && !this.state.motif.trim()) { this.setState({erreurMotif:true}); return; }
        const n = {...traitees}; n[courantSrc.ref] = 1;
        this.setState({traitees:n, sel:0, motif:'', erreurMotif:false});
        this.show(msg.replace('{ref}', courantSrc.ref), bd);
      };
      return { taches, filtres, courant, circuit, historique,
        compteur: vide ? '0 tâche' : `${restants.length} tâche${restants.length>1?'s':''}`,
        badgeNav: String(restants.length),
        listeVide: vide, aucuneTache: vide, ficheVisible: !vide,
        motif: this.state.motif, motifManquant: this.state.erreurMotif,
        motifBd: this.state.erreurMotif ? '#B23B2E' : '#C9D4D2',
        motifMention: '(obligatoire en cas de rejet ou de demande de complément)',
        onMotif: e => this.setState({motif: e.target.value, erreurMotif:false}),
        onValider: () => traiter('{ref} validé — archivage définitif en cours.', '#1E7A5A', false),
        onRejeter: () => traiter('{ref} rejeté — motif transmis au déposant.', '#B23B2E', true),
        onComplement: () => traiter('Complément demandé sur {ref} — la tâche retourne au déposant.', '#E2674C', true),
        onReaffecter: () => traiter('{ref} réaffecté à YAO Serge Patrick.', '#5B6B8A', false),
        toast: this.state.toast, toastBd: this.state.toastBd,
        onCloseToast: () => { clearTimeout(this._t); this.setState({toast:null}); } };
    }
  
  render() {
    const $ = this.renderVals();
    return (
      <>
        <div style={{flex: "1", display: "flex", minWidth: "0"}}>
        <section aria-label="Liste de travail" style={{width: "400px", flexShrink: "0", background: "#fff", borderRight: "1px solid #E3EAE8", display: "flex", flexDirection: "column"}}>
          <div style={{padding: "16px 16px 12px", borderBottom: "1px solid #E3EAE8"}}>
            <div style={{display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "12px"}}>
              <h1 style={{fontSize: "18px", fontWeight: "700", margin: "0", flex: "1"}}>
                Ma liste de travail
              </h1>
              {' '}
              <span style={{fontSize: "13px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                {$.compteur}
              </span>
            </div>
            {' '}
            <div style={{display: "flex", gap: "4px"}}>
              {$.filtres.map((f, fIdx) => (
                <button key={fIdx} onClick={f.onClick} style={{height: "28px", padding: "0 10px", border: `1px solid ${f.bd}`, borderRadius: "6px", background: f.bg, color: f.fg, fontFamily: "inherit", fontSize: "12px", fontWeight: "600", cursor: "pointer", whiteSpace: "nowrap"}}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          {' '}
          <div className="gd-contenu" style={{flex: "1", overflowY: "auto"}}>
            {$.listeVide ? (
              <div style={{padding: "56px 24px", textAlign: "center"}}>
                <div style={{width: "48px", height: "48px", borderRadius: "50%", background: "#E4F2EC", margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M6 12.5l4 4 8-8" stroke="#1E7A5A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                {' '}
                <div style={{fontSize: "15px", fontWeight: "700", marginBottom: "4px"}}>
                  Liste de travail vide
                </div>
                {' '}
                <div style={{fontSize: "13px", color: "#4A4A4A"}}>
                  Aucune tâche ne vous est affectée. Les nouvelles affectations apparaîtront ici et vous serez notifiée.
                </div>
              </div>
            ) : null}
            {' '}
            {$.taches.map((t, tIdx) => (
              <div key={tIdx} onClick={t.onClick} style={{padding: "12px 16px", borderBottom: "1px solid #E3EAE8", cursor: "pointer", background: t.bg, boxShadow: t.inset}} className="ix11">
                <div style={{display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px"}}>
                  <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "20px", padding: "0 7px", borderRadius: "4px", background: t.eBg, color: t.eFg, fontSize: "11px", fontWeight: "700", whiteSpace: "nowrap"}}>
                    <span style={{width: "5px", height: "5px", borderRadius: "50%", background: t.eDot}} />
                    {t.etape}
                  </span>
                  {' '}
                  <div style={{flex: "1"}} />
                  {' '}
                  <div style={{fontSize: "12px", color: t.delaiFg, fontWeight: "600", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap"}}>
                    {t.delai}
                  </div>
                </div>
                {' '}
                <div style={{fontSize: "13px", fontWeight: "600", lineHeight: "18px", marginBottom: "4px"}}>
                  {t.titre}
                </div>
                {' '}
                <div style={{fontSize: "12px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                  {t.ref}{" · "}{t.service}{" · déposé par "}{t.par}
                </div>
              </div>
            ))}
          </div>
        </section>
        {' '}
        <div style={{flex: "1", minWidth: "0", display: "flex", flexDirection: "column"}}>
          {$.ficheVisible ? (
            <>
            <header style={{flexShrink: "0", background: "#fff", borderBottom: "1px solid #E3EAE8", padding: "16px 24px"}}>
              <div style={{display: "flex", alignItems: "flex-start", gap: "16px"}}>
                <div style={{flex: "1", minWidth: "0"}}>
                  <div style={{display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "6px"}}>
                    <h2 style={{fontSize: "20px", lineHeight: "26px", fontWeight: "700", margin: "0"}}>
                      {$.courant.titre}
                    </h2>
                    {' '}
                    <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#FAF0DC", color: "#8A5D0E", fontSize: "12px", fontWeight: "600"}}>
                      <span style={{width: "6px", height: "6px", borderRadius: "50%", background: "#C98A18"}} />
                      {$.courant.etape}
                    </span>
                    {' '}
                    <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 8px", borderRadius: "4px", border: `1px solid ${$.courant.cBd}`, color: $.courant.cFg, fontSize: "12px", fontWeight: "600"}}>
                      {$.courant.conf}
                    </span>
                  </div>
                  {' '}
                  <div style={{fontSize: "13px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                    {$.courant.ref}{" · "}{$.courant.service}{" · déposé le "}{$.courant.date}{" par "}{$.courant.par}{" · "}{$.courant.delaiLong}
                  </div>
                </div>
                {' '}
                <Link to="/fiche-document" style={{height: "36px", padding: "0 14px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontSize: "13px", fontWeight: "600", textDecoration: "none", display: "inline-flex", alignItems: "center", flexShrink: "0"}} className="ix3">
                  Ouvrir la fiche complète
                </Link>
              </div>
            </header>
            {' '}
            <div className="gd-contenu" style={{flex: "1", overflowY: "auto", padding: "20px 24px 32px"}}>
              <div style={{display: "grid", gridTemplateColumns: "1fr 360px", gap: "16px", alignItems: "start"}}>
                <div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
                  <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", overflow: "hidden"}}>
                    <div style={{padding: "14px 20px", borderBottom: "1px solid #E3EAE8"}}>
                      <h3 style={{fontSize: "15px", fontWeight: "700", margin: "0"}}>
                        {"Contrôle d'indexation"}
                      </h3>
                    </div>
                    {' '}
                    <div style={{padding: "16px 20px", display: "grid", gridTemplateColumns: "170px 1fr", gap: "10px 16px", fontSize: "13px"}}>
                      <div style={{color: "#4A4A4A", fontWeight: "600"}}>Titre</div>
                      <div style={{fontWeight: "600"}}>{$.courant.titre}</div>
                      {' '}
                      <div style={{color: "#4A4A4A", fontWeight: "600"}}>Référence</div>
                      <div style={{fontVariantNumeric: "tabular-nums", fontWeight: "600"}}>
                        {$.courant.ref}
                      </div>
                      {' '}
                      <div style={{color: "#4A4A4A", fontWeight: "600"}}>Date du document</div>
                      <div style={{fontVariantNumeric: "tabular-nums"}}>{$.courant.date}</div>
                      {' '}
                      <div style={{color: "#4A4A4A", fontWeight: "600"}}>Service émetteur</div>
                      <div>{$.courant.service}</div>
                      {' '}
                      <div style={{color: "#4A4A4A", fontWeight: "600"}}>Catégorie</div>
                      <div>{$.courant.categorie}</div>
                      {' '}
                      <div style={{color: "#4A4A4A", fontWeight: "600"}}>Durée de conservation</div>
                      <div>{$.courant.dua}</div>
                      {' '}
                      <div style={{color: "#4A4A4A", fontWeight: "600"}}>Mots-clés</div>
                      <div>{$.courant.motscles}</div>
                    </div>
                    {' '}
                    {$.courant.anomalie ? (
                      <div style={{margin: "0 20px 16px", background: "#FAF0DC", border: "1px solid #C98A18", borderRadius: "6px", padding: "10px 12px", fontSize: "13px", lineHeight: "19px"}}>
                        <strong style={{fontWeight: "700"}}>{"Point d'attention :"}</strong>
                        {" "}{$.courant.anomalie}
                      </div>
                    ) : null}
                  </div>
                  {' '}
                  <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "16px 20px"}}>
                    <h3 style={{fontSize: "15px", fontWeight: "700", margin: "0 0 10px"}}>
                      Décision
                    </h3>
                    {' '}
                    <label htmlFor="wf-motif" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                      {"Motif "}{$.motifMention}
                    </label>
                    {' '}
                    <textarea id="wf-motif" rows="3" value={$.motif} onChange={$.onMotif} placeholder="Précisez le motif du rejet ou la nature du complément attendu." style={{width: "100%", boxSizing: "border-box", padding: "8px 12px", border: `1px solid ${$.motifBd}`, borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29", resize: "vertical"}} className="ix1" />
                    {' '}
                    {$.motifManquant ? (
                      <div role="alert" style={{fontSize: "12px", color: "#B23B2E", fontWeight: "600", marginTop: "6px"}}>
                        Le motif est obligatoire pour cette action.
                      </div>
                    ) : null}
                    {' '}
                    <div style={{display: "flex", gap: "8px", marginTop: "14px", flexWrap: "wrap", alignItems: "center"}}>
                      <button onClick={$.onValider} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix4">
                        Valider
                      </button>
                      {' '}
                      <button onClick={$.onRejeter} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "1px solid #B23B2E", background: "#fff", color: "#B23B2E", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix14">
                        Rejeter avec motif
                      </button>
                      {' '}
                      <button onClick={$.onComplement} style={{height: "36px", padding: "0 14px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                        Demander un complément
                      </button>
                      {' '}
                      <button onClick={$.onReaffecter} style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                        Réaffecter
                      </button>
                    </div>
                  </div>
                </div>
                {' '}
                <div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
                  <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "16px 20px"}}>
                    <h3 style={{fontSize: "15px", fontWeight: "700", margin: "0 0 12px"}}>
                      Circuit de validation
                    </h3>
                    {' '}
                    <div style={{display: "flex", flexDirection: "column"}}>
                      {$.circuit.map((e, eIdx) => (
                        <div key={eIdx} style={{display: "grid", gridTemplateColumns: "20px 1fr", gap: "12px"}}>
                          <div style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
                            <span style={{width: "12px", height: "12px", borderRadius: "50%", background: e.dot, marginTop: "4px", flexShrink: "0"}} />
                            {' '}
                            <span style={{width: "2px", flex: "1", background: e.trait, minHeight: e.hauteur}} />
                          </div>
                          {' '}
                          <div style={{paddingBottom: "14px"}}>
                            <div style={{fontSize: "13px", fontWeight: "700", color: e.fg}}>{e.etape}</div>
                            {' '}
                            <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "2px", fontVariantNumeric: "tabular-nums"}}>
                              {e.detail}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {' '}
                  <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "16px 20px"}}>
                    <h3 style={{fontSize: "15px", fontWeight: "700", margin: "0 0 10px"}}>
                      Historique du circuit
                    </h3>
                    {' '}
                    <div style={{display: "flex", flexDirection: "column"}}>
                      {$.historique.map((h, hIdx) => (
                        <div key={hIdx} style={{padding: "9px 0", borderBottom: "1px solid #E3EAE8", fontSize: "13px"}}>
                          <div style={{fontWeight: "600"}}>{h.action}</div>
                          {' '}
                          <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "2px", fontVariantNumeric: "tabular-nums"}}>
                            {h.qui}{" · "}{h.quand}
                          </div>
                          {' '}
                          {h.motif ? (
                            <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "4px", paddingLeft: "10px", borderLeft: "2px solid #C9D4D2", lineHeight: "17px"}}>
                              {h.motif}
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>
                    {' '}
                    <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "10px"}}>
                      Relance automatique au bout de 7 jours sans décision.
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </>
          ) : null}
          {' '}
          {$.aucuneTache ? (
            <div style={{flex: "1", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px"}}>
              <div style={{textAlign: "center", maxWidth: "380px"}}>
                <div style={{width: "48px", height: "48px", borderRadius: "50%", background: "#E4F2EC", margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M6 12.5l4 4 8-8" stroke="#1E7A5A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                {' '}
                <div style={{fontSize: "16px", fontWeight: "700", marginBottom: "4px"}}>
                  Tout est traité
                </div>
                {' '}
                <div style={{fontSize: "13px", color: "#4A4A4A", lineHeight: "20px"}}>
                  {"Aucune tâche en attente dans votre liste de travail. Vous serez notifiée par courriel dès qu'un document vous sera affecté."}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
        {$.toast ? (
        <div role="status" style={{position: "fixed", right: "20px", bottom: "20px", zIndex: "50", display: "flex", alignItems: "center", gap: "10px", width: "380px", background: "#fff", border: "1px solid #E3EAE8", borderLeft: `3px solid ${$.toastBd}`, borderRadius: "6px", boxShadow: "0 4px 12px rgba(28,43,41,.16)", padding: "12px 14px"}}>
          <div style={{fontSize: "13px", flex: "1"}}>{$.toast}</div>
          {' '}
          <button aria-label="Fermer la notification" onClick={$.onCloseToast} style={{border: "none", background: "transparent", color: "#6B7E7B", cursor: "pointer", fontSize: "15px", padding: "0"}}>
            ×
          </button>
        </div>
      ) : null}
      </>
    );
  }
}

export default function Workflow(props) {
  return <WorkflowInner {...props} />
}
