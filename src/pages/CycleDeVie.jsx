import React from 'react'
import { Link } from 'react-router-dom'

class CycleDeVieInner extends React.Component {

    state = { tab:null, sel:{}, modal:false, toast:null, toastBd:'#1E7A5A' };
    componentWillUnmount(){ clearTimeout(this._t); }
    show(msg, bd){ clearTimeout(this._t); this.setState({toast:msg, toastBd: bd || '#1E7A5A'});
      this._t = setTimeout(()=>this.setState({toast:null}), 6000); }
    renderVals(){
      const tab = this.state.tab ?? (this.props.etape ?? 'Échéances');
      const meta = [['Échéances','312'],['Bordereau en préparation','6'],['Validation responsable','2']];
      const tabs = meta.map(([label,n]) => ({ label, n, selected: label === tab,
        weight: label === tab ? 700 : 600, color: label === tab ? '#0E5049' : '#4A4A4A',
        bar: label === tab ? '#E2674C' : 'transparent',
        pillBg: label === tab ? '#E7F0EE' : '#EDF1F0', pillFg: label === tab ? '#0E5049' : '#4A4A4A',
        onClick: () => this.setState({tab: label}) }));
      const S = {'Actif':['#E4F2EC','#17604A','#1E7A5A'],'Échu':['#F9E9E6','#B23B2E','#B23B2E'],'Gelé':['#EAEEF4','#47546E','#5B6B8A']};
      const src = [
        {ref:'FIN-2016-00412',titre:'Facture CIE n° 221087 — janvier 2016',service:'Finance',dua:'10 ans',echeance:'12/01/2026',sort:'Élimination',statut:'Échu'},
        {ref:'FIN-2016-00455',titre:'Facture SODECI n° 41102 — février 2016',service:'Finance',dua:'10 ans',echeance:'08/02/2026',sort:'Élimination',statut:'Échu'},
        {ref:'FIN-2016-00498',titre:'Bon de commande n° 2016-0231 — mobilier',service:'Finance',dua:'10 ans',echeance:'22/03/2026',sort:'Élimination',statut:'Échu'},
        {ref:'DG-2016-00072',titre:'Note de frais — mission Yamoussoukro',service:'Direction Générale',dua:'10 ans',echeance:'14/04/2026',sort:'Élimination',statut:'Échu'},
        {ref:'FIN-2016-00530',titre:'Facture Orange CI — abonnements T2 2016',service:'Finance',dua:'10 ans',echeance:'30/06/2026',sort:'Élimination',statut:'Actif'},
        {ref:'FIN-2016-00544',titre:'Relevé bancaire SGBCI — juillet 2016',service:'Finance',dua:'10 ans',echeance:'31/07/2026',sort:'Élimination',statut:'Actif'},
        {ref:'JUR-2015-00088',titre:"Facture d'expertise — Affaire KONÉ BTP",service:'Juridique',dua:'10 ans',echeance:'09/10/2025',sort:'Élimination',statut:'Gelé'},
        {ref:'RH-2016-00119',titre:'Contrat de travail — agent saisonnier 2016',service:'Ressources humaines',dua:'50 ans',echeance:'15/08/2066',sort:'Conservation définitive',statut:'Actif'},
        {ref:'JUR-2016-00034',titre:'Protocole transactionnel — litige fournisseur',service:'Juridique',dua:'30 ans',echeance:'02/09/2046',sort:'Conservation définitive',statut:'Gelé'}
      ];
      const sel = this.state.sel;
      const docs = src.map(d => { const s = S[d.statut]; const gele = d.statut === 'Gelé';
        const checked = !gele && !!sel[d.ref]; const proche = d.echeance.endsWith('2026') && d.statut === 'Échu';
        return {...d, sBg:s[0], sFg:s[1], sDot:s[2], gele, checked,
          cursor: gele ? 'not-allowed' : 'pointer',
          bg: checked ? '#E7F0EE' : '#fff', inset: checked ? 'inset 3px 0 0 #E2674C' : 'none',
          echPoids: proche ? 700 : 500, echFg: proche ? '#B23B2E' : '#1C2B29',
          onToggle: () => { const n = {...this.state.sel}; if (n[d.ref]) delete n[d.ref]; else n[d.ref] = 1; this.setState({sel:n}); } }; });
      const selCount = docs.filter(d => d.checked).length;
      const eligibles = docs.filter(d => !d.gele);
      const bordereau = [
        {ref:'FIN-2016-00412',titre:'Facture CIE n° 221087 — janvier 2016',service:'Finance',echeance:'12/01/2026',emplacement:'Salle A · Boîte F-208'},
        {ref:'FIN-2016-00455',titre:'Facture SODECI n° 41102 — février 2016',service:'Finance',echeance:'08/02/2026',emplacement:'Salle A · Boîte F-208'},
        {ref:'FIN-2016-00498',titre:'Bon de commande n° 2016-0231 — mobilier',service:'Finance',echeance:'22/03/2026',emplacement:'Salle A · Boîte F-211'},
        {ref:'DG-2016-00072',titre:'Note de frais — mission Yamoussoukro',service:'Direction Générale',echeance:'14/04/2026',emplacement:'Salle B · Boîte DG-041'},
        {ref:'FIN-2016-00530',titre:'Facture Orange CI — abonnements T2 2016',service:'Finance',echeance:'30/06/2026',emplacement:'Salle A · Boîte F-214'},
        {ref:'FIN-2016-00544',titre:'Relevé bancaire SGBCI — juillet 2016',service:'Finance',echeance:'31/07/2026',emplacement:'Salle A · Boîte F-214'}
      ];
      const controles = [
        {glyphe:'✓', dot:'#1E7A5A', titre:'Aucun document sous gel', detail:'Les 6 documents ont été vérifiés le 12/06/2026.'},
        {glyphe:'✓', dot:'#1E7A5A', titre:'Toutes les DUA sont échues', detail:'Dernière échéance : 31/07/2026, sous réserve de validation après cette date.'},
        {glyphe:'✓', dot:'#1E7A5A', titre:'Empreintes vérifiées', detail:'Contrôle d\u2019intégrité SHA-256 conforme sur les 6 fichiers.'},
        {glyphe:'!', dot:'#C98A18', titre:'1 document en emplacement physique partagé', detail:'Boîte F-214 : le retrait physique devra être coordonné avec le magasinier.'}
      ];
      const circuit = [
        {etape:'Bordereau établi', detail:'KOUAMÉ Adjoua · 12/06/2026 09:12', dot:'#1E7A5A', trait:'#1E7A5A', fg:'#1C2B29', hauteur:'20px'},
        {etape:'Contrôles préalables exécutés', detail:'Automatique · 12/06/2026 09:14', dot:'#1E7A5A', trait:'#1E7A5A', fg:'#1C2B29', hauteur:'20px'},
        {etape:'Transmis au responsable archives', detail:'KOUAMÉ Adjoua · 12/06/2026 09:26', dot:'#1E7A5A', trait:'#C9D4D2', fg:'#1C2B29', hauteur:'20px'},
        {etape:'Décision du responsable archives', detail:'En attente · YAO Serge Patrick', dot:'#C98A18', trait:'transparent', fg:'#8A5D0E', hauteur:'0px'}
      ];
      return { tabs, isEcheances: tab === 'Échéances', isBordereau: tab === 'Bordereau en préparation',
        isValidation: tab === 'Validation responsable',
        docs, bordereau, controles, circuit,
        allChecked: eligibles.length > 0 && eligibles.every(d => d.checked),
        onToggleAll: () => { const all = eligibles.every(d => d.checked); const n = {};
          if (!all) eligibles.forEach(d => n[d.ref] = 1); this.setState({sel:n}); },
        selCount, aucuneSel: selCount === 0,
        selInfo: selCount === 0 ? 'Aucun document sélectionné' : `${selCount} document${selCount>1?'s':''} sélectionné${selCount>1?'s':''}`,
        genBg: selCount ? '#C4472B' : '#E3EAE8', genFg: selCount ? '#fff' : '#8AA09C',
        genCursor: selCount ? 'pointer' : 'not-allowed',
        onGenerer: () => { if (selCount) { this.setState({tab:'Bordereau en préparation'});
          this.show(`Bordereau BE-2026-014 généré à partir de ${selCount} document${selCount>1?'s':''}.`); } },
        onTransmettre: () => { this.setState({tab:'Validation responsable'});
          this.show('Bordereau transmis à YAO Serge Patrick pour validation.'); },
        motifRequis: '(obligatoire en cas de rejet)',
        onValider: () => this.setState({modal:true}),
        onRejeter: () => this.show('Bordereau rejeté — motif transmis à KOUAMÉ Adjoua.', '#B23B2E'),
        onComplement: () => this.show('Complément demandé — le bordereau retourne à l\u2019archiviste.', '#E2674C'),
        modal: this.state.modal, onCloseModal: () => this.setState({modal:false}),
        stop: e => e.stopPropagation(),
        onConfirmElim: () => { this.setState({modal:false});
          this.show('Élimination validée — 6 fichiers détruits, bordereau BE-2026-014 conservé.'); },
        toast: this.state.toast, toastBd: this.state.toastBd,
        onCloseToast: () => { clearTimeout(this._t); this.setState({toast:null}); } };
    }
  
  render() {
    const $ = this.renderVals();
    return (
      <>
        <div style={{flex: "1", display: "flex", flexDirection: "column", minWidth: "0"}}>
        <header style={{flexShrink: "0", background: "#fff", borderBottom: "1px solid #C9D4D2", padding: "16px 24px 0"}}>
          <h1 style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700", margin: "0 0 12px"}}>
            Cycle de vie documentaire
          </h1>
          {' '}
          <div role="tablist" aria-label="Étapes du cycle de vie" style={{display: "flex", gap: "4px"}}>
            {$.tabs.map((t, tIdx) => (
              <button key={tIdx} role="tab" aria-selected={t.selected} onClick={t.onClick} style={{display: "flex", alignItems: "center", gap: "8px", padding: "10px 14px", border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: t.weight, color: t.color, borderBottom: `2px solid ${t.bar}`, marginBottom: "-1px", cursor: "pointer", whiteSpace: "nowrap"}} className="ix25">
                {t.label}
                <span style={{minWidth: "18px", height: "18px", padding: "0 6px", borderRadius: "9px", background: t.pillBg, color: t.pillFg, fontSize: "11px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center", fontVariantNumeric: "tabular-nums"}}>
                  {t.n}
                </span>
              </button>
            ))}
          </div>
        </header>
        {' '}
        <div className="gd-contenu" style={{flex: "1", overflowY: "auto", padding: "20px 24px 32px"}}>
          {$.isEcheances ? (
            <>
            <div style={{display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px", marginBottom: "16px"}}>
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "14px 16px"}}>
                <div style={{fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A", marginBottom: "8px"}}>
                  Échues sous 30 jours
                </div>
                <div style={{fontSize: "26px", fontWeight: "800", fontVariantNumeric: "tabular-nums", color: "#B23B2E"}}>
                  48
                </div>
              </div>
              {' '}
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "14px 16px"}}>
                <div style={{fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A", marginBottom: "8px"}}>
                  Échues sous 90 jours
                </div>
                <div style={{fontSize: "26px", fontWeight: "800", fontVariantNumeric: "tabular-nums"}}>
                  312
                </div>
              </div>
              {' '}
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "14px 16px"}}>
                <div style={{fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A", marginBottom: "8px"}}>
                  Sous gel
                </div>
                <div style={{fontSize: "26px", fontWeight: "800", fontVariantNumeric: "tabular-nums", color: "#47546E"}}>
                  443
                </div>
              </div>
              {' '}
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "14px 16px"}}>
                <div style={{fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A", marginBottom: "8px"}}>
                  Conservation définitive
                </div>
                <div style={{fontSize: "26px", fontWeight: "800", fontVariantNumeric: "tabular-nums"}}>
                  96 118
                </div>
              </div>
            </div>
            {' '}
            <div style={{display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px"}}>
              <select aria-label="Filtrer par échéance" style={{height: "34px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#1C2B29"}} className="ix1">
                <option>Échéance sous 90 jours</option>
                <option>Échéance sous 30 jours</option>
                <option>Déjà échus</option>
              </select>
              {' '}
              <select aria-label="Filtrer par service" style={{height: "34px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#1C2B29"}} className="ix1">
                <option>Tous les services</option>
                <option>Finance</option>
                <option>Ressources humaines</option>
                <option>Juridique</option>
                <option>Direction Générale</option>
              </select>
              {' '}
              <select aria-label="Filtrer par sort final" style={{height: "34px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#1C2B29"}} className="ix1">
                <option>Tous les sorts finaux</option>
                <option>Élimination</option>
                <option>Conservation définitive</option>
                <option>Versement</option>
              </select>
              {' '}
              <div style={{flex: "1"}} />
              {' '}
              <div style={{fontSize: "13px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                {$.selInfo}
              </div>
              {' '}
              <button onClick={$.onGenerer} disabled={$.aucuneSel} style={{height: "34px", padding: "0 14px", borderRadius: "6px", border: "none", background: $.genBg, color: $.genFg, fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: $.genCursor}}>
                {"Générer un bordereau d'élimination"}
              </button>
            </div>
            {' '}
            <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", overflow: "hidden"}}>
              <table style={{width: "100%", borderCollapse: "collapse", fontSize: "13px", tableLayout: "fixed"}}>
                <colgroup>
                  <col style={{width: "40px"}} />
                  <col style={{width: "132px"}} />
                  <col />
                  <col style={{width: "130px"}} />
                  <col style={{width: "104px"}} />
                  <col style={{width: "104px"}} />
                  <col style={{width: "150px"}} />
                  <col style={{width: "112px"}} />
                </colgroup>
                <thead>
                  <tr style={{borderBottom: "1px solid #C9D4D2"}}>
                    <th style={{padding: "0 12px", height: "40px"}}>
                      <input type="checkbox" aria-label="Tout sélectionner" checked={$.allChecked} onChange={$.onToggleAll} style={{width: "15px", height: "15px", accentColor: "#0E5049", cursor: "pointer"}} />
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Référence
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Titre
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Service
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      DUA
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#0E5049"}}>
                      Échéance ↑
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Sort final
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Statut
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {$.docs.map((d, dIdx) => (
                    <tr key={dIdx} style={{borderBottom: "1px solid #E3EAE8", background: d.bg, boxShadow: d.inset}} className="ix11">
                      <td style={{padding: "0 12px", height: "44px"}}>
                        <input type="checkbox" aria-label={`Sélectionner ${d.ref}`} checked={d.checked} disabled={d.gele} onChange={d.onToggle} style={{width: "15px", height: "15px", accentColor: "#0E5049", cursor: d.cursor}} />
                      </td>
                      <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums", fontWeight: "600", whiteSpace: "nowrap"}}>
                        {d.ref}
                      </td>
                      <td style={{padding: "0 12px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                        <Link to="/fiche-document" style={{textDecoration: "none", fontWeight: "600"}} className="ix2">
                          {d.titre}
                        </Link>
                      </td>
                      <td style={{padding: "0 12px", color: "#4A4A4A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                        {d.service}
                      </td>
                      <td style={{padding: "0 12px", color: "#4A4A4A"}}>{d.dua}</td>
                      <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums", fontWeight: d.echPoids, color: d.echFg}}>
                        {d.echeance}
                      </td>
                      <td style={{padding: "0 12px", color: "#4A4A4A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                        {d.sort}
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
              {' '}
              <div style={{padding: "12px 16px", borderTop: "1px solid #C9D4D2", display: "flex", alignItems: "center", gap: "12px"}}>
                <div style={{fontSize: "12px", color: "#4A4A4A", flex: "1"}}>
                  Les documents sous gel ne peuvent être ni modifiés ni éliminés, quelle que soit leur échéance : leur case est inactive.
                </div>
                {' '}
                <div style={{fontSize: "13px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                  1–9 sur 312
                </div>
              </div>
            </div>
            </>
          ) : null}
          {' '}
          {$.isBordereau ? (
            <div style={{display: "grid", gridTemplateColumns: "1fr 340px", gap: "16px", alignItems: "start"}}>
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", overflow: "hidden"}}>
                <div style={{padding: "16px 20px", borderBottom: "1px solid #E3EAE8", display: "flex", alignItems: "flex-start", gap: "16px"}}>
                  <div style={{flex: "1"}}>
                    <div style={{display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px"}}>
                      <h2 style={{fontSize: "16px", fontWeight: "700", margin: "0"}}>
                        {"Bordereau d'élimination BE-2026-014"}
                      </h2>
                      {' '}
                      <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#FAF0DC", color: "#8A5D0E", fontSize: "12px", fontWeight: "600"}}>
                        <span style={{width: "6px", height: "6px", borderRadius: "50%", background: "#C98A18"}} />
                        En attente de validation
                      </span>
                    </div>
                    {' '}
                    <div style={{fontSize: "13px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                      Établi le 12/06/2026 par KOUAMÉ Adjoua · 6 documents · 148,2 Mo · DUA échues au 30/06/2026
                    </div>
                  </div>
                  {' '}
                  <div style={{display: "flex", gap: "8px", flexShrink: "0"}}>
                    <button style={{height: "34px", padding: "0 12px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                      Exporter en PDF
                    </button>
                    {' '}
                    <button style={{height: "34px", padding: "0 12px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                      Imprimer
                    </button>
                  </div>
                </div>
                {' '}
                <table style={{width: "100%", borderCollapse: "collapse", fontSize: "13px", tableLayout: "fixed"}}>
                  <colgroup>
                    <col style={{width: "132px"}} />
                    <col />
                    <col style={{width: "130px"}} />
                    <col style={{width: "104px"}} />
                    <col style={{width: "110px"}} />
                    <col style={{width: "44px"}} />
                  </colgroup>
                  <thead>
                    <tr style={{borderBottom: "1px solid #C9D4D2"}}>
                      <th style={{textAlign: "left", padding: "0 12px", height: "38px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Référence
                      </th>
                      <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Titre
                      </th>
                      <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Service
                      </th>
                      <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Échéance
                      </th>
                      <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Emplacement
                      </th>
                      <th style={{padding: "0 12px"}} />
                    </tr>
                  </thead>
                  <tbody>
                    {$.bordereau.map((b, bIdx) => (
                      <tr key={bIdx} style={{borderBottom: "1px solid #E3EAE8"}} className="ix11">
                        <td style={{padding: "0 12px", height: "42px", fontVariantNumeric: "tabular-nums", fontWeight: "600"}}>
                          {b.ref}
                        </td>
                        <td style={{padding: "0 12px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                          {b.titre}
                        </td>
                        <td style={{padding: "0 12px", color: "#4A4A4A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                          {b.service}
                        </td>
                        <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums"}}>
                          {b.echeance}
                        </td>
                        <td style={{padding: "0 12px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                          {b.emplacement}
                        </td>
                        <td style={{padding: "0 12px", textAlign: "right"}}>
                          <button aria-label={`Retirer ${b.ref} du bordereau`} style={{width: "24px", height: "24px", border: "none", borderRadius: "6px", background: "transparent", color: "#6B7E7B", cursor: "pointer", fontSize: "14px"}} className="ix22">
                            ×
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {' '}
                <div style={{padding: "14px 20px", borderTop: "1px solid #C9D4D2", background: "#FAFBFB"}}>
                  <label htmlFor="bd-motif" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                    {"Note d'accompagnement"}
                  </label>
                  {' '}
                  <textarea id="bd-motif" rows="2" style={{width: "100%", boxSizing: "border-box", padding: "8px 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29", resize: "vertical"}} className="ix1">
                    Factures fournisseurs 2016 dont la DUA de 10 ans est échue. Aucun contentieux en cours sur la période.
                  </textarea>
                  {' '}
                  <div style={{display: "flex", gap: "8px", marginTop: "12px"}}>
                    <button onClick={$.onTransmettre} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix5">
                      Transmettre au responsable archives
                    </button>
                    {' '}
                    <button style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                      Enregistrer en brouillon
                    </button>
                  </div>
                </div>
              </div>
              {' '}
              <div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
                <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "16px 20px"}}>
                  <h2 style={{fontSize: "15px", fontWeight: "700", margin: "0 0 12px"}}>
                    Contrôles préalables
                  </h2>
                  {' '}
                  <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                    {$.controles.map((c, cIdx) => (
                      <div key={cIdx} style={{display: "flex", gap: "10px", alignItems: "flex-start"}}>
                        <span style={{width: "16px", height: "16px", borderRadius: "50%", background: c.dot, flexShrink: "0", marginTop: "2px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "10px", fontWeight: "800"}}>
                          {c.glyphe}
                        </span>
                        {' '}
                        <div style={{flex: "1"}}>
                          <div style={{fontSize: "13px", fontWeight: "600"}}>{c.titre}</div>
                          <div style={{fontSize: "12px", color: "#4A4A4A", lineHeight: "17px"}}>
                            {c.detail}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {' '}
                <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "16px 20px"}}>
                  <h2 style={{fontSize: "15px", fontWeight: "700", margin: "0 0 4px"}}>
                    Rappel réglementaire
                  </h2>
                  {' '}
                  <p style={{fontSize: "12px", color: "#4A4A4A", lineHeight: "18px", margin: "0"}}>
                    {"Aucune élimination n'est exécutée sans bordereau validé par le responsable archives. Le bordereau et la trace de l'élimination sont conservés après suppression des fichiers."}
                  </p>
                </div>
              </div>
            </div>
          ) : null}
          {' '}
          {$.isValidation ? (
            <div style={{display: "grid", gridTemplateColumns: "1fr 340px", gap: "16px", alignItems: "start"}}>
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", overflow: "hidden"}}>
                <div style={{padding: "16px 20px", borderBottom: "1px solid #E3EAE8"}}>
                  <div style={{display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px"}}>
                    <h2 style={{fontSize: "16px", fontWeight: "700", margin: "0"}}>
                      Validation du bordereau BE-2026-014
                    </h2>
                    {' '}
                    <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#FAF0DC", color: "#8A5D0E", fontSize: "12px", fontWeight: "600"}}>
                      <span style={{width: "6px", height: "6px", borderRadius: "50%", background: "#C98A18"}} />
                      Décision attendue
                    </span>
                  </div>
                  {' '}
                  <div style={{fontSize: "13px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                    Transmis le 12/06/2026 à 09:26 par KOUAMÉ Adjoua · à valider avant le 26/06/2026
                  </div>
                </div>
                {' '}
                <div style={{padding: "16px 20px", display: "grid", gridTemplateColumns: "180px 1fr", gap: "10px 16px", fontSize: "13px", borderBottom: "1px solid #E3EAE8"}}>
                  <div style={{color: "#4A4A4A", fontWeight: "600"}}>Documents concernés</div>
                  <div style={{fontVariantNumeric: "tabular-nums", fontWeight: "600"}}>
                    6 documents · 148,2 Mo
                  </div>
                  {' '}
                  <div style={{color: "#4A4A4A", fontWeight: "600"}}>Services</div>
                  <div>Finance (5), Direction Générale (1)</div>
                  {' '}
                  <div style={{color: "#4A4A4A", fontWeight: "600"}}>Sort final appliqué</div>
                  <div>Élimination — destruction sécurisée</div>
                  {' '}
                  <div style={{color: "#4A4A4A", fontWeight: "600"}}>Échéances</div>
                  <div style={{fontVariantNumeric: "tabular-nums"}}>
                    du 12/01/2026 au 30/06/2026
                  </div>
                  {' '}
                  <div style={{color: "#4A4A4A", fontWeight: "600"}}>
                    {"Note d'accompagnement"}
                  </div>
                  <div style={{lineHeight: "19px"}}>
                    Factures fournisseurs 2016 dont la DUA de 10 ans est échue. Aucun contentieux en cours sur la période.
                  </div>
                </div>
                {' '}
                <div style={{padding: "16px 20px"}}>
                  <label htmlFor="vl-motif" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                    {"Observation "}{$.motifRequis}
                  </label>
                  {' '}
                  <textarea id="vl-motif" rows="3" placeholder="Motif obligatoire en cas de rejet ou de demande de complément." style={{width: "100%", boxSizing: "border-box", padding: "8px 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29", resize: "vertical"}} className="ix1" />
                  {' '}
                  <div style={{display: "flex", gap: "8px", marginTop: "14px", alignItems: "center"}}>
                    <button onClick={$.onValider} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix5">
                      {"Valider l'élimination"}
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
                    <div style={{flex: "1"}} />
                    {' '}
                    <div style={{fontSize: "12px", color: "#4A4A4A"}}>
                      {"Décision journalisée et notifiée à l'archiviste"}
                    </div>
                  </div>
                </div>
              </div>
              {' '}
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "16px 20px"}}>
                <h2 style={{fontSize: "15px", fontWeight: "700", margin: "0 0 12px"}}>
                  Circuit
                </h2>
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
            </div>
          ) : null}
        </div>
      </div>
        {$.modal ? (
        <div onClick={$.onCloseModal} style={{position: "fixed", inset: "0", background: "rgba(28,43,41,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: "40"}}>
          <div role="dialog" aria-modal="true" aria-label="Confirmation d'élimination" onClick={$.stop} style={{width: "480px", background: "#fff", borderRadius: "8px", boxShadow: "0 8px 24px rgba(28,43,41,.24)"}}>
            <div style={{padding: "20px 24px 0"}}>
              <div style={{fontSize: "16px", fontWeight: "700", marginBottom: "8px"}}>
                {"Valider l'élimination de 6 documents ?"}
              </div>
              {' '}
              <p style={{fontSize: "13px", lineHeight: "19px", color: "#4A4A4A", margin: "0 0 14px"}}>
                {"Les fichiers seront détruits de façon sécurisée et définitive. Le bordereau BE-2026-014 et la trace de l'élimination seront conservés. Cette opération est irréversible."}
              </p>
              {' '}
              <label style={{display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "13px", lineHeight: "19px", cursor: "pointer", background: "#F9E9E6", border: "1px solid #B23B2E", borderRadius: "6px", padding: "10px 12px"}}>
                <input type="checkbox" style={{width: "15px", height: "15px", accentColor: "#B23B2E", marginTop: "2px"}} />
                {"Je confirme avoir vérifié qu'aucun document du bordereau n'est sous gel ni concerné par un contentieux en cours."}
              </label>
            </div>
            {' '}
            <div style={{display: "flex", justifyContent: "flex-end", gap: "8px", padding: "16px 24px", borderTop: "1px solid #E3EAE8", marginTop: "16px"}}>
              <button onClick={$.onCloseModal} style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                Annuler
              </button>
              {' '}
              <button onClick={$.onConfirmElim} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#B23B2E", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix18">
                Valider et éliminer
              </button>
            </div>
          </div>
        </div>
      ) : null}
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

export default function CycleDeVie(props) {
  return <CycleDeVieInner {...props} />
}
