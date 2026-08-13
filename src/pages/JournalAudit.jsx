import React from 'react'

class JournalAuditInner extends React.Component {

    state = { user:'Tous les utilisateurs', type:"Tous les types d'action", echecs:false, rapide:null, toast:null };
    componentWillUnmount(){ clearTimeout(this._t); }
    show(msg){ clearTimeout(this._t); this.setState({toast:msg}); this._t = setTimeout(()=>this.setState({toast:null}), 6000); }
    renderVals(){
      const NB = '\u202F';
      const R = {'Succès':['#E4F2EC','#17604A','#1E7A5A'],'Refusé':['#F9E9E6','#B23B2E','#B23B2E'],'Échec':['#FAF0DC','#8A5D0E','#C98A18']};
      const src = [
        {quand:'12/06 09:41:02', qui:'KOUAMÉ Adjoua', action:'Consultation', objet:'JUR-2026-00049', ip:'10.4.12.87', resultat:'Succès'},
        {quand:'12/06 09:38:44', qui:'DIALLO Souleymane', action:'Tentative de connexion', objet:'s.diallo', ip:'10.4.13.02', resultat:'Échec'},
        {quand:'12/06 09:38:12', qui:'DIALLO Souleymane', action:'Tentative de connexion', objet:'s.diallo', ip:'10.4.13.02', resultat:'Échec'},
        {quand:'12/06 09:36:55', qui:'BAMBA Aminata', action:'Validation de document', objet:'FIN-2026-00515', ip:'10.4.12.41', resultat:'Succès'},
        {quand:'12/06 09:31:20', qui:'TRAORÉ Ibrahim', action:'Import de document', objet:'FIN-2026-00516', ip:'10.4.12.19', resultat:'Succès'},
        {quand:'12/06 09:26:03', qui:'KOUAMÉ Adjoua', action:'Génération de bordereau', objet:'BE-2026-014', ip:'10.4.12.87', resultat:'Succès'},
        {quand:'12/06 09:18:47', qui:'DIABATÉ Fatoumata', action:'Accès à un document', objet:'DG-2026-00044', ip:'10.4.14.55', resultat:'Refusé'},
        {quand:'12/06 09:12:31', qui:'KOUAMÉ Adjoua', action:'Recherche', objet:'« facture CIE 2026 »', ip:'10.4.12.87', resultat:'Succès'},
        {quand:'12/06 09:04:18', qui:'YAO Serge Patrick', action:"Modification d'indexation", objet:'JUR-2026-00061', ip:'10.4.12.19', resultat:'Succès'},
        {quand:'12/06 08:57:02', qui:'TRAORÉ Ibrahim', action:'Téléchargement', objet:'FIN-2026-00502', ip:'10.4.12.19', resultat:'Succès'},
        {quand:'12/06 08:49:39', qui:"N'GUESSAN Koffi Rodrigue", action:'Modification de droits', objet:'Rôle Valideur', ip:'10.4.10.03', resultat:'Succès'},
        {quand:'12/06 08:44:11', qui:'BAMBA Aminata', action:'Dépôt de version', objet:'DG-2026-00044 v2', ip:'10.4.12.41', resultat:'Succès'},
        {quand:'12/06 08:36:25', qui:'DIABATÉ Fatoumata', action:'Téléchargement', objet:'RH-2026-00229', ip:'10.4.14.55', resultat:'Refusé'},
        {quand:'12/06 08:30:07', qui:'KOUAMÉ Adjoua', action:'Partage externe créé', objet:'JUR-2026-00049', ip:'10.4.12.87', resultat:'Succès'},
        {quand:'12/06 08:21:52', qui:'TRAORÉ Ibrahim', action:'Mise en corbeille', objet:'FIN-2026-00499', ip:'10.4.12.19', resultat:'Succès'},
        {quand:'12/06 08:14:36', qui:'YAO Serge Patrick', action:'Restauration depuis corbeille', objet:'JUR-2026-00052', ip:'10.4.12.19', resultat:'Succès'},
        {quand:'12/06 08:08:44', qui:'KOUAMÉ Adjoua', action:'Connexion', objet:'a.kouame', ip:'10.4.12.87', resultat:'Succès'},
        {quand:'12/06 08:02:15', qui:"N'GUESSAN Koffi Rodrigue", action:'Connexion', objet:'k.nguessan', ip:'10.4.10.03', resultat:'Succès'},
        {quand:'11/06 17:52:09', qui:'BAMBA Aminata', action:'Déconnexion', objet:'a.bamba', ip:'10.4.12.41', resultat:'Succès'},
        {quand:'11/06 17:20:33', qui:'BAMBA Aminata', action:'Téléchargement', objet:'JUR-2026-00049', ip:'10.4.12.41', resultat:'Succès'}
      ];
      const {user, type, echecs, rapide} = this.state;
      let rows = src;
      if (user !== 'Tous les utilisateurs') rows = rows.filter(e => e.qui === user);
      if (type !== "Tous les types d'action") rows = rows.filter(e => e.action.startsWith(type.replace(/s$/,'')) || e.action === type);
      if (echecs) rows = rows.filter(e => e.resultat !== 'Succès');
      if (rapide === 'Accès refusés') rows = rows.filter(e => e.resultat === 'Refusé');
      if (rapide === 'Échecs de connexion') rows = rows.filter(e => e.action === 'Tentative de connexion');
      if (rapide === 'Actions destructrices') rows = rows.filter(e => /corbeille|Suppression|élimination/i.test(e.action));
      if (rapide === 'Modifications de droits') rows = rows.filter(e => /droits/i.test(e.action));
      const entrees = rows.map(e => { const r = R[e.resultat];
        return {...e, rBg:r[0], rFg:r[1], rDot:r[2], bg: e.resultat === 'Refusé' ? '#FDF6F5' : '#fff'}; });
      const filtre = user !== 'Tous les utilisateurs' || type !== "Tous les types d'action" || echecs || rapide;
      const total = filtre ? String(entrees.length) : `184${NB}226`;
      const utilisateurs = ['Tous les utilisateurs','KOUAMÉ Adjoua','TRAORÉ Ibrahim','BAMBA Aminata','YAO Serge Patrick','DIABATÉ Fatoumata','DIALLO Souleymane',"N'GUESSAN Koffi Rodrigue"];
      const types = ["Tous les types d'action",'Connexion','Déconnexion','Tentative de connexion','Consultation','Téléchargement','Import de document',"Modification d'indexation",'Dépôt de version','Validation de document','Partage externe créé','Mise en corbeille','Modification de droits'];
      const rapides = ['Accès refusés','Échecs de connexion','Actions destructrices','Modifications de droits'].map(label => {
        const actif = rapide === label;
        return { label, bd: actif ? '#0E5049' : '#C9D4D2', bg: actif ? '#0E5049' : '#fff', fg: actif ? '#fff' : '#1C2B29',
          onClick: () => this.setState({rapide: actif ? null : label}) }; });
      return { entrees, utilisateurs, types, rapides, total,
        aucun: entrees.length === 0, auMoinsUn: entrees.length > 0,
        fUser: user, fType: type, echecsSeuls: echecs,
        onUser: e => this.setState({user: e.target.value}),
        onType: e => this.setState({type: e.target.value}),
        onEchecs: e => this.setState({echecs: e.target.checked}),
        onReset: () => this.setState({user:'Tous les utilisateurs', type:"Tous les types d'action", echecs:false, rapide:null}),
        plage: filtre ? `1–${entrees.length} sur ${entrees.length}` : `1–20 sur 184${NB}226`,
        derniere: filtre ? '1' : `3${NB}685`,
        onExportCsv: () => this.show(`Export CSV lancé — ${total} entrées horodatées.`),
        onExportPdf: () => this.show("Rapport d'audit PDF en préparation — vous serez notifié à la fin du traitement."),
        toast: this.state.toast, onCloseToast: () => { clearTimeout(this._t); this.setState({toast:null}); } };
    }
  
  render() {
    const $ = this.renderVals();
    return (
      <>
        <div style={{flex: "1", display: "flex", flexDirection: "column", minWidth: "0"}}>
        <header style={{flexShrink: "0", background: "#fff", borderBottom: "1px solid #E3EAE8", padding: "16px 24px"}}>
          <div style={{display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "16px"}}>
            <div>
              <h1 style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700", margin: "0 0 2px"}}>
                {"Journal d'audit"}
              </h1>
              {' '}
              <div style={{fontSize: "13px", color: "#4A4A4A"}}>
                {"Journal en écriture seule : aucune entrée ne peut être modifiée ni supprimée depuis l'application. Conservation 24 mois."}
              </div>
            </div>
            {' '}
            <div style={{display: "flex", gap: "8px", flexShrink: "0"}}>
              <button onClick={$.onExportCsv} style={{height: "36px", padding: "0 14px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                Exporter en CSV
              </button>
              {' '}
              <button onClick={$.onExportPdf} style={{height: "36px", padding: "0 14px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                {"Rapport d'audit PDF"}
              </button>
            </div>
          </div>
        </header>
        {' '}
        <div className="gd-contenu" style={{flex: "1", overflowY: "auto", padding: "20px 24px 32px"}}>
          <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "14px 16px", marginBottom: "14px"}}>
            <div style={{display: "grid", gridTemplateColumns: "1fr 150px 150px 190px 170px auto", gap: "12px", alignItems: "end"}}>
              <div>
                <label htmlFor="au-q" style={{display: "block", fontSize: "12px", fontWeight: "600", color: "#4A4A4A", marginBottom: "5px"}}>
                  Recherche libre
                </label>
                {' '}
                <input id="au-q" placeholder="Référence, objet, adresse IP…" style={{width: "100%", boxSizing: "border-box", height: "34px", padding: "0 10px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29"}} className="ix1" />
              </div>
              {' '}
              <div>
                <label htmlFor="au-du" style={{display: "block", fontSize: "12px", fontWeight: "600", color: "#4A4A4A", marginBottom: "5px"}}>
                  Du
                </label>
                {' '}
                <input id="au-du" defaultValue="01/06/2026" style={{width: "100%", boxSizing: "border-box", height: "34px", padding: "0 10px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", fontVariantNumeric: "tabular-nums", color: "#1C2B29"}} className="ix1" />
              </div>
              {' '}
              <div>
                <label htmlFor="au-au" style={{display: "block", fontSize: "12px", fontWeight: "600", color: "#4A4A4A", marginBottom: "5px"}}>
                  Au
                </label>
                {' '}
                <input id="au-au" defaultValue="12/06/2026" style={{width: "100%", boxSizing: "border-box", height: "34px", padding: "0 10px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", fontVariantNumeric: "tabular-nums", color: "#1C2B29"}} className="ix1" />
              </div>
              {' '}
              <div>
                <label htmlFor="au-user" style={{display: "block", fontSize: "12px", fontWeight: "600", color: "#4A4A4A", marginBottom: "5px"}}>
                  Utilisateur
                </label>
                {' '}
                <select id="au-user" value={$.fUser} onChange={$.onUser} style={{width: "100%", boxSizing: "border-box", height: "34px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#1C2B29"}} className="ix1">
                  {$.utilisateurs.map((u, uIdx) => (
                    <option key={uIdx} value={u}>{u}</option>
                  ))}
                </select>
              </div>
              {' '}
              <div>
                <label htmlFor="au-type" style={{display: "block", fontSize: "12px", fontWeight: "600", color: "#4A4A4A", marginBottom: "5px"}}>
                  {"Type d'action"}
                </label>
                {' '}
                <select id="au-type" value={$.fType} onChange={$.onType} style={{width: "100%", boxSizing: "border-box", height: "34px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#1C2B29"}} className="ix1">
                  {$.types.map((t, tIdx) => (
                    <option key={tIdx} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              {' '}
              <button onClick={$.onReset} style={{height: "34px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer", whiteSpace: "nowrap"}} className="ix3">
                Réinitialiser
              </button>
            </div>
            {' '}
            <div style={{display: "flex", gap: "8px", marginTop: "12px", flexWrap: "wrap", alignItems: "center"}}>
              <span style={{fontSize: "12px", color: "#4A4A4A", fontWeight: "600"}}>
                Filtres rapides
              </span>
              {' '}
              {$.rapides.map((r, rIdx) => (
                <button key={rIdx} onClick={r.onClick} style={{height: "26px", padding: "0 10px", border: `1px solid ${r.bd}`, borderRadius: "13px", background: r.bg, color: r.fg, fontFamily: "inherit", fontSize: "12px", fontWeight: "600", cursor: "pointer", whiteSpace: "nowrap"}}>
                  {r.label}
                </button>
              ))}
            </div>
          </div>
          {' '}
          <div style={{display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px"}}>
            <div style={{fontSize: "13px", color: "#4A4A4A", flex: "1"}} aria-live="polite">
              <strong style={{color: "#1C2B29", fontWeight: "700", fontVariantNumeric: "tabular-nums"}}>
                {$.total}
              </strong>
              {" entrées · période du 01/06/2026 au 12/06/2026"}
            </div>
            {' '}
            <label style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#4A4A4A", cursor: "pointer"}}>
              <input type="checkbox" checked={$.echecsSeuls} onChange={$.onEchecs} style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
              Échecs et refus uniquement
            </label>
            {' '}
            <select aria-label="Entrées par page" style={{height: "32px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#1C2B29"}} className="ix1">
              <option>50 par page</option>
              <option>100 par page</option>
              <option>200 par page</option>
            </select>
          </div>
          {' '}
          <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", overflow: "hidden"}}>
            {$.aucun ? (
              <div style={{padding: "56px 24px", textAlign: "center"}}>
                <div style={{width: "48px", height: "48px", borderRadius: "50%", background: "#E7F0EE", margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <circle cx="11" cy="11" r="6" stroke="#0E5049" strokeWidth="2" />
                    <path d="M15.5 15.5L20 20" stroke="#0E5049" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                {' '}
                <div style={{fontSize: "15px", fontWeight: "700", marginBottom: "4px"}}>
                  Aucune entrée
                </div>
                {' '}
                <div style={{fontSize: "13px", color: "#4A4A4A", maxWidth: "400px", margin: "0 auto 16px"}}>
                  Aucune action ne correspond à ces critères sur la période sélectionnée. Élargissez la période ou retirez un filtre.
                </div>
                {' '}
                <button onClick={$.onReset} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                  Réinitialiser les filtres
                </button>
              </div>
            ) : null}
            {' '}
            {$.auMoinsUn ? (
              <>
              <table style={{width: "100%", borderCollapse: "collapse", fontSize: "13px", tableLayout: "fixed"}}>
                <colgroup>
                  <col style={{width: "136px"}} />
                  <col style={{width: "172px"}} />
                  <col style={{width: "190px"}} />
                  <col />
                  <col style={{width: "110px"}} />
                  <col style={{width: "100px"}} />
                </colgroup>
                <thead>
                  <tr style={{borderBottom: "1px solid #C9D4D2", background: "#FAFBFB"}}>
                    <th style={{textAlign: "left", padding: "0 12px", height: "38px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#0E5049"}}>
                      Horodatage ↓
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Utilisateur
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Action
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Objet concerné
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Adresse
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Résultat
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {$.entrees.map((e, eIdx) => (
                    <tr key={eIdx} style={{borderBottom: "1px solid #E3EAE8", background: e.bg}} className="ix11">
                      <td style={{padding: "0 12px", height: "38px", fontVariantNumeric: "tabular-nums", color: "#4A4A4A", whiteSpace: "nowrap"}}>
                        {e.quand}
                      </td>
                      <td style={{padding: "0 12px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                        <span style={{fontWeight: "600"}}>{e.qui}</span>
                      </td>
                      <td style={{padding: "0 12px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                        {e.action}
                      </td>
                      <td style={{padding: "0 12px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontVariantNumeric: "tabular-nums", color: "#4A4A4A"}}>
                        {e.objet}
                      </td>
                      <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums", color: "#4A4A4A"}}>
                        {e.ip}
                      </td>
                      <td style={{padding: "0 12px"}}>
                        <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "20px", padding: "0 7px", borderRadius: "4px", background: e.rBg, color: e.rFg, fontSize: "11px", fontWeight: "700", whiteSpace: "nowrap"}}>
                          <span style={{width: "5px", height: "5px", borderRadius: "50%", background: e.rDot}} />
                          {e.resultat}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {' '}
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", borderTop: "1px solid #C9D4D2"}}>
                <div style={{fontSize: "13px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                  {$.plage}
                </div>
                {' '}
                <div style={{display: "flex", gap: "4px", alignItems: "center"}}>
                  <button disabled={true} style={{height: "28px", padding: "0 10px", border: "1px solid #E3EAE8", borderRadius: "6px", background: "#fff", color: "#8AA09C", fontFamily: "inherit", fontSize: "13px", cursor: "not-allowed"}}>
                    ‹ Précédent
                  </button>
                  {' '}
                  <button aria-current="page" style={{width: "28px", height: "28px", border: "none", borderRadius: "6px", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "13px", fontWeight: "700", cursor: "pointer", fontVariantNumeric: "tabular-nums"}}>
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
                  <button style={{height: "28px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#1C2B29", fontFamily: "inherit", fontSize: "13px", cursor: "pointer", fontVariantNumeric: "tabular-nums"}}>
                    {$.derniere}
                  </button>
                  {' '}
                  <button style={{height: "28px", padding: "0 10px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#1C2B29", fontFamily: "inherit", fontSize: "13px", cursor: "pointer"}} className="ix3">
                    Suivant ›
                  </button>
                </div>
              </div>
              </>
            ) : null}
          </div>
        </div>
      </div>
        {$.toast ? (
        <div role="status" style={{position: "fixed", right: "20px", bottom: "20px", zIndex: "50", display: "flex", alignItems: "center", gap: "10px", width: "380px", background: "#fff", border: "1px solid #E3EAE8", borderLeft: "3px solid #1E7A5A", borderRadius: "6px", boxShadow: "0 4px 12px rgba(28,43,41,.16)", padding: "12px 14px"}}>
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

export default function JournalAudit(props) {
  return <JournalAuditInner {...props} />
}
