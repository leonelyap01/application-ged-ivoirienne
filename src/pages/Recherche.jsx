import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

class RechercheInner extends React.Component {

    state = { sortKey:'date', dir:-1, sel:{}, page:1, view:null, exportOpen:false, modal:false, toast:null, q:null,
      filtres: {'Catégorie': {'Facture': true}}, du:'01/01/2025', au:'30/06/2026',
      deplie:{}, avancee:false, fref:'', ftitre:'' };
    docs = [
      {ref:'FIN-2026-00412',titre:'Facture CIE n° 445210 — mars 2026',cat:'Facture',service:'Finance',date:'12/03/2026',conf:'Interne',statut:'Validé'},
      {ref:'FIN-2026-00458',titre:'Facture SODECI n° 88412 — avril 2026',cat:'Facture',service:'Finance',date:'08/04/2026',conf:'Interne',statut:'Validé'},
      {ref:'FIN-2026-00473',titre:'Facture Orange CI — flotte mobile T1 2026',cat:'Facture',service:'Finance',date:'15/04/2026',conf:'Interne',statut:'En attente'},
      {ref:'JUR-2026-00049',titre:"Facture d'honoraires — Cabinet N'DRI & Associés",cat:'Facture',service:'Juridique',date:'22/04/2026',conf:'Confidentiel',statut:'Validé'},
      {ref:'FIN-2026-00481',titre:'Facture SIB — fournitures de bureau, lot 2',cat:'Facture',service:'Finance',date:'03/05/2026',conf:'Public',statut:'Validé'},
      {ref:'FIN-2025-01187',titre:'Facture CIE n° 431087 — décembre 2025',cat:'Facture',service:'Finance',date:'11/12/2025',conf:'Interne',statut:'Échu'},
      {ref:'RH-2026-00214',titre:'Facture CNPS — régularisation des cotisations',cat:'Facture',service:'Ressources humaines',date:'19/05/2026',conf:'Confidentiel',statut:'En attente'},
      {ref:'FIN-2026-00502',titre:'Facture Ivoire Sécurité — gardiennage mai 2026',cat:'Facture',service:'Finance',date:'02/06/2026',conf:'Interne',statut:'Validé'},
      {ref:'DG-2026-00038',titre:'Facture Hôtel Tiama — séminaire de direction',cat:'Facture',service:'Direction Générale',date:'27/03/2026',conf:'Interne',statut:'Validé'},
      {ref:'FIN-2025-01102',titre:'Facture MTN CI — liaison internet novembre 2025',cat:'Facture',service:'Finance',date:'28/11/2025',conf:'Interne',statut:'Échu'},
      {ref:'JUR-2025-00088',titre:"Facture d'expertise — Affaire KONÉ BTP",cat:'Facture',service:'Juridique',date:'09/10/2025',conf:'Confidentiel',statut:'Gelé'},
      {ref:'FIN-2026-00516',titre:'Facture TOTAL CI — carburant flotte juin 2026',cat:'Facture',service:'Finance',date:'12/06/2026',conf:'Interne',statut:'En attente'},
      {ref:'JUR-2026-00052',titre:'Contrat de maintenance — parc informatique',cat:'Contrat',service:'Juridique',date:'18/04/2026',conf:'Interne',statut:'Validé'},
      {ref:'JUR-2026-00061',titre:'Avenant n° 2 — bail commercial Plateau',cat:'Contrat',service:'Juridique',date:'11/06/2026',conf:'Confidentiel',statut:'En attente'},
      {ref:'CO-2026-00121',titre:'Courrier ARTCI — notification de conformité',cat:'Courrier',service:'Direction Générale',date:'04/06/2026',conf:'Interne',statut:'Validé'},
      {ref:'DG-2026-00041',titre:"Procès-verbal du conseil d'administration du 28/05/2026",cat:'Procès-verbal',service:'Direction Générale',date:'28/05/2026',conf:'Confidentiel',statut:'Validé'},
      {ref:'DG-2026-00030',titre:'Procès-verbal de réception — travaux du siège',cat:'Procès-verbal',service:'Direction Générale',date:'15/02/2026',conf:'Interne',statut:'Validé'},
      {ref:'RH-2026-00231',titre:'Bulletin de paie — mai 2026, lot Ressources humaines',cat:'Bulletin de paie',service:'Ressources humaines',date:'31/05/2026',conf:'Confidentiel',statut:'Validé'},
      {ref:'FIN-2026-00515',titre:'Bon de commande n° 2026-0884 — mobilier',cat:'Bon de commande',service:'Finance',date:'10/06/2026',conf:'Interne',statut:'Validé'},
      {ref:'FIN-2026-00509',titre:'Relevé bancaire SGBCI — trimestre 2 2026',cat:'Relevé bancaire',service:'Finance',date:'01/06/2026',conf:'Confidentiel',statut:'Validé'}
    ];
    GROUPES = [
      {titre:'Catégorie', champ:'cat'},
      {titre:'Service émetteur', champ:'service'},
      {titre:'Confidentialité', champ:'conf'},
      {titre:'Statut', champ:'statut'}
    ];
    componentWillUnmount(){ clearTimeout(this._t); }
    showToast(msg){ clearTimeout(this._t); this.setState({toast:msg}); this._t = setTimeout(()=>this.setState({toast:null}), 6000); }
    // Recherche insensible à la casse et aux accents, comme un index plein texte.
    norm(v){ return String(v).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
    jour(d){ const p = String(d).split('/'); return p.length === 3 ? p[2] + p[1] + p[0] : ''; }
    basculerFiltre(groupe, valeur){
      const f = {...this.state.filtres};
      const g = {...(f[groupe] || {})};
      if (g[valeur]) delete g[valeur]; else g[valeur] = true;
      f[groupe] = g;
      this.setState({filtres: f, sel: {}, page: 1});
    }
    renderVals(){
      const NB = ' ';
      const etat = this.props.etat ?? 'résultats';
      if (this._etat !== etat) { this._etat = etat; this.state.q = null; this.state.sel = {}; }
      const {sortKey, dir, sel, exportOpen, modal, toast, filtres, du, au} = this.state;
      const view = this.state.view ?? (this.props.vue ?? 'liste');
      const defaults = {'résultats':'facture','chargement':'facture','vide':'bordereau versement 2019','erreur':'facture','résultat unique':"facture honoraires n'dri"};
      const query = this.state.q ?? defaults[etat] ?? 'facture';
      const statMap = {'Validé':['#E4F2EC','#17604A','#1E7A5A'],'En attente':['#FAF0DC','#8A5D0E','#C98A18'],'Échu':['#F9E9E6','#B23B2E','#B23B2E'],'Gelé':['#EAEEF4','#47546E','#5B6B8A']};
      const confMap = {'Public':['#4A4A4A','#C9D4D2'],'Interne':['#0E5049','#0E5049'],'Confidentiel':['#8A5D0E','#8A5D0E'],'Secret':['#B23B2E','#B23B2E']};
      const isLoading = etat === 'chargement', isError = etat === 'erreur';
      const unique = etat === 'résultat unique';

      // ---- filtrage plein texte + facettes + période --------------------------------
      const mots = this.norm(query).split(/\s+/).filter(Boolean);
      const correspond = d => {
        const foin = this.norm(`${d.titre} ${d.ref} ${d.service} ${d.cat} ${d.conf} ${d.statut}`);
        return mots.every(m => foin.includes(m));
      };
      const dansPeriode = d => {
        const j = this.jour(d.date), a = this.jour(du), b = this.jour(au);
        if (a && a.length === 8 && j < a) return false;
        if (b && b.length === 8 && j > b) return false;
        return true;
      };
      const passeGroupe = (d, g) => {
        const actifs = Object.keys(filtres[g.titre] || {});
        return actifs.length === 0 || actifs.includes(d[g.champ]);
      };
      const passeAvancee = d => {
        const r = this.norm(this.state.fref).trim(), t = this.norm(this.state.ftitre).trim();
        return (!r || this.norm(d.ref).includes(r)) && (!t || this.norm(d.titre).includes(t));
      };
      const socle = this.docs.filter(d => correspond(d) && dansPeriode(d) && passeAvancee(d));
      let base = socle.filter(d => this.GROUPES.every(g => passeGroupe(d, g)));
      if (unique) base = base.slice(0, 1);
      const isEmpty = etat === 'vide' || (!isLoading && !isError && base.length === 0);
      const isTable = !isLoading && !isError && !isEmpty;

      // Décompte par facette : calculé sans appliquer le filtre du groupe lui-même.
      const facettesDe = groupes => groupes.map(g => {
        const horsGroupe = socle.filter(d => this.GROUPES.filter(x => x !== g).every(x => passeGroupe(d, x)));
        const valeurs = [];
        for (const d of this.docs) if (!valeurs.includes(d[g.champ])) valeurs.push(d[g.champ]);
        const options = valeurs.map(v => ({
          label: v,
          count: horsGroupe.filter(d => d[g.champ] === v).length,
          checked: !!(filtres[g.titre] || {})[v],
          onToggle: () => this.basculerFiltre(g.titre, v) }))
          .filter(o => o.count > 0 || o.checked)
          .sort((a, b) => b.count - a.count);
        const deplie = !!this.state.deplie[g.titre];
        const visibles = deplie ? options : options.slice(0, 4);
        const reste = options.length - visibles.length;
        return { titre: g.titre, options: visibles,
          aPlus: deplie ? options.length > 4 : reste > 0,
          libelleVoirPlus: deplie ? 'Réduire' : `Voir les ${reste} autres`,
          onVoirPlus: () => this.setState({deplie: {...this.state.deplie, [g.titre]: !deplie}}) };
      });

      const keyOf = d => sortKey === 'date' ? this.jour(d.date) : String(d[sortKey]||'').toLowerCase();
      const trie = [...base].sort((a,b)=>{ const x=keyOf(a), y=keyOf(b); return x<y ? -dir : x>y ? dir : 0; });
      // Pagination : 12 résultats par page, comme le paramètre par défaut du référentiel.
      const parPage = 12;
      const nbPages = Math.max(1, Math.ceil(trie.length / parPage));
      const page = Math.min(this.state.page || 1, nbPages);
      const debut = (page - 1) * parPage;
      const sorted = trie.slice(debut, debut + parPage);
      const surligne = mots.find(m => m.length > 2) || '';
      const rows = sorted.map(d => {
        const s = statMap[d.statut], c = confMap[d.conf], checked = !!sel[d.ref];
        const i = surligne ? this.norm(d.titre).indexOf(surligne) : -1;
        return { ...d, checked,
          avant: i > 0 ? d.titre.slice(0, i) : '',
          marque: i >= 0 ? d.titre.slice(i, i + surligne.length) : '',
          reste: i >= 0 ? d.titre.slice(i + surligne.length) : d.titre,
          sBg:s[0], sFg:s[1], sDot:s[2], cFg:c[0], cBd:c[1],
          bg: checked ? '#E7F0EE' : '#fff', inset: checked ? 'inset 3px 0 0 #E2674C' : 'none',
          cardBd: checked ? '#0E5049' : '#E3EAE8',
          onToggle: () => { const m = {...this.state.sel}; if (m[d.ref]) delete m[d.ref]; else m[d.ref] = 1; this.setState({sel:m}); } };
      });
      const selCount = rows.filter(r=>r.checked).length;
      const labels = [['ref','Référence'],['titre','Titre'],['service','Service'],['date','Date'],['conf','Confidentialité'],['statut','Statut']];
      const cols = labels.map(([k,l]) => ({ k, l,
        color: k === sortKey ? '#0E5049' : '#4A4A4A',
        arrow: k === sortKey ? (dir === 1 ? '↑' : '↓') : '',
        onSort: () => this.setState({ sortKey:k, dir: k === this.state.sortKey ? -this.state.dir : (k === 'date' ? -1 : 1) }) }));

      // ---- pastilles des filtres actifs --------------------------------------------
      const chipObjs = [];
      for (const g of this.GROUPES) {
        for (const v of Object.keys(filtres[g.titre] || {})) {
          chipObjs.push({ label: `${g.titre} : ${v}`, onRemove: () => this.basculerFiltre(g.titre, v) });
        }
      }
      if (du || au) {
        chipObjs.push({ label: `Période : ${du || '…'} – ${au || '…'}`, onRemove: () => this.setState({du:'', au:'', sel:{}, page:1}) });
      }
      if (this.state.fref) chipObjs.push({ label: `Référence : ${this.state.fref}`, onRemove: () => this.setState({fref:''}) });
      if (this.state.ftitre) chipObjs.push({ label: `Titre : ${this.state.ftitre}`, onRemove: () => this.setState({ftitre:''}) });

      const n = base.length;
      const countText = isError ? '—' : isLoading ? '…'
        : `${n} résultat${n > 1 ? 's' : ''} (0,38${NB}s)`;

      return {
        query, onQuery: e => this.setState({q: e.target.value, sel:{}, page:1}),
        chipObjs,
        onClearChips: () => this.setState({filtres:{}, du:'', au:'', fref:'', ftitre:'', sel:{}, page:1}),
        facettesHaut: facettesDe(this.GROUPES.slice(0, 2)),
        facettesBas: facettesDe(this.GROUPES.slice(2)),
        du, au,
        onDu: e => this.setState({du: e.target.value, sel:{}, page:1}),
        onAu: e => this.setState({au: e.target.value, sel:{}, page:1}),
        avancee: this.state.avancee,
        onToggleAvancee: () => this.setState({avancee: !this.state.avancee}),
        fref: this.state.fref, ftitre: this.state.ftitre,
        onFref: e => this.setState({fref: e.target.value, sel:{}, page:1}),
        onFtitre: e => this.setState({ftitre: e.target.value, sel:{}, page:1}),
        isLoading, isError, isEmpty,
        showListe: isTable && view === 'liste', showVignettes: isTable && view === 'vignettes',
        rows, cols,
        allChecked: rows.length > 0 && rows.every(r=>r.checked),
        onToggleAll: () => { const all = rows.every(r=>r.checked); const m = {}; if (!all) rows.forEach(r=>m[r.ref]=1); this.setState({sel:m}); },
        hasSelection: selCount > 0,
        selText: `${selCount} document${selCount>1?'s':''} sélectionné${selCount>1?'s':''}`,
        onClearSel: () => this.setState({sel:{}}),
        onTelecharger: () => this.showToast(`Téléchargement de ${selCount} document${selCount>1?'s':''} préparé — une archive ZIP vous sera proposée.`),
        onExporterSel: () => this.showToast(`Export de la sélection lancé — ${selCount} ligne${selCount>1?'s':''}.`),
        onAskTrash: () => this.setState({modal:true}),
        modal, modalTitle: `Placer ${selCount} document${selCount>1?'s':''} en corbeille ?`,
        onCloseModal: () => this.setState({modal:false}),
        stop: e => e.stopPropagation(),
        onConfirmTrash: () => { const c = selCount; this.setState({modal:false, sel:{}}); this.showToast(`${c} document${c>1?'s':''} placé${c>1?'s':''} en corbeille — restaurable${c>1?'s':''} pendant 30 jours.`); },
        countText, countSuffix: isError || !query.trim() ? '' : `pour «${NB}${query}${NB}»`,
        sortVal: `${sortKey}|${dir}`,
        onSortSel: e => { const [k,d] = e.target.value.split('|'); this.setState({sortKey:k, dir:Number(d)}); },
        onViewListe: () => this.setState({view:'liste'}), onViewVign: () => this.setState({view:'vignettes'}),
        listeBtnBg: view==='liste' ? '#0E5049' : '#fff', listeBtnFg: view==='liste' ? '#fff' : '#4A4A4A',
        vignBtnBg: view==='vignettes' ? '#0E5049' : '#fff', vignBtnFg: view==='vignettes' ? '#fff' : '#4A4A4A',
        exportOpen, onToggleExport: () => this.setState({exportOpen: !exportOpen}),
        onExportXls: () => { this.setState({exportOpen:false}); this.showToast(`Export Excel lancé — ${n} ligne${n>1?'s':''}. Vous serez notifié à la fin du traitement.`); },
        onExportPdf: () => { this.setState({exportOpen:false}); this.showToast('Export PDF lancé — liste des résultats avec les colonnes affichées.'); },
        pageText: n === 0 ? '0 résultat' : `${debut + 1}–${debut + sorted.length} sur ${n}`,
        pages: Array.from({length: nbPages}, (_, i) => i + 1).map(p => ({
          num: p, courante: p === page,
          bg: p === page ? '#0E5049' : '#fff', fg: p === page ? '#fff' : '#1C2B29',
          bd: p === page ? 'none' : '1px solid #C9D4D2', poids: p === page ? '700' : '400',
          onClick: () => this.setState({page: p, sel:{}}) })),
        multiPage: nbPages > 1,
        precDisabled: page <= 1, suivDisabled: page >= nbPages,
        onPrec: () => this.setState({page: Math.max(1, page - 1), sel:{}}),
        onSuiv: () => this.setState({page: Math.min(nbPages, page + 1), sel:{}}),
        toast, onCloseToast: () => { clearTimeout(this._t); this.setState({toast:null}); }
      };
    }

  render() {
    const $ = this.renderVals();
    return (
      <>
        <div style={{flex: "1", display: "flex", flexDirection: "column", minWidth: "0"}}>
        <header style={{height: "64px", flexShrink: "0", background: "#fff", borderBottom: "1px solid #E3EAE8", display: "flex", alignItems: "center", gap: "16px", padding: "0 24px"}}>
          <div style={{position: "relative", flex: "1", maxWidth: "680px"}}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{position: "absolute", left: "12px", top: "12px"}}>
              <circle cx="7" cy="7" r="4.5" stroke="#6B7E7B" strokeWidth="1.5" />
              <path d="M10.5 10.5L14 14" stroke="#6B7E7B" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            {' '}
            <input type="search" aria-label="Rechercher un document" value={$.query} onChange={$.onQuery} placeholder="Rechercher parmi 487 512 documents (titre, référence, contenu…)" style={{width: "100%", boxSizing: "border-box", height: "40px", padding: "0 44px 0 36px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", color: "#1C2B29", background: "#fff"}} className="ix1" />
            {' '}
            <kbd style={{position: "absolute", right: "10px", top: "10px", height: "20px", padding: "0 6px", border: "1px solid #C9D4D2", borderRadius: "4px", fontFamily: "inherit", fontSize: "11px", color: "#6B7E7B", display: "inline-flex", alignItems: "center"}}>
              /
            </kbd>
          </div>
          {' '}
          <button onClick={$.onToggleAvancee} aria-expanded={$.avancee} style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: $.avancee ? "#E7F0EE" : "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer", whiteSpace: "nowrap"}} className="ix12">
            Recherche avancée
          </button>
          {' '}
          <div style={{flex: "1"}} />
          {' '}
          <button onClick={() => this.props.navigate('/import')} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#C4472B", color: "#fff", fontFamily: "inherit", fontSize: "13px", fontWeight: "700", cursor: "pointer", whiteSpace: "nowrap"}} className="ix6">
            Déposer un document
          </button>
        </header>
        {' '}
        <div style={{flex: "1", display: "flex", minHeight: "0"}}>
          <aside aria-label="Facettes de filtre" style={{width: "264px", flexShrink: "0", background: "#fff", borderRight: "1px solid #E3EAE8", overflowY: "auto", padding: "16px"}}>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px"}}>
              <div style={{fontSize: "13px", fontWeight: "700"}}>Filtres</div>
              {' '}
              <button onClick={$.onClearChips} style={{border: "none", background: "transparent", fontFamily: "inherit", fontSize: "12px", fontWeight: "600", color: "#C4472B", cursor: "pointer", padding: "0"}} className="ix2">
                Tout effacer
              </button>
            </div>
            {' '}
            {$.facettesHaut.map((g, gIdx) => (
              <div key={gIdx} style={{borderTop: "1px solid #E3EAE8", padding: "12px 0"}}>
                <div style={{fontSize: "13px", fontWeight: "700", marginBottom: "10px"}}>
                  {g.titre}
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "8px"}}>
                  {g.options.map((o, oIdx) => (
                    <label key={oIdx} style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", cursor: "pointer"}}>
                      <input type="checkbox" checked={o.checked} onChange={o.onToggle} style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                      <span style={{flex: "1", fontWeight: o.checked ? "600" : "400"}}>{o.label}</span>
                      <span style={{fontSize: "12px", color: "#6B7E7B", fontVariantNumeric: "tabular-nums"}}>
                        {o.count}
                      </span>
                    </label>
                  ))}
                  {g.aPlus ? (
                    <button onClick={g.onVoirPlus} style={{border: "none", background: "transparent", fontFamily: "inherit", fontSize: "12px", fontWeight: "600", color: "#0E5049", cursor: "pointer", textAlign: "left", padding: "0"}} className="ix2">
                      {g.libelleVoirPlus}
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
            {' '}
            <div style={{borderTop: "1px solid #E3EAE8", padding: "12px 0"}}>
              <div style={{fontSize: "13px", fontWeight: "700", marginBottom: "10px"}}>
                Période
              </div>
              {' '}
              <div style={{display: "flex", gap: "8px"}}>
                <div style={{flex: "1"}}>
                  <label htmlFor="f-du" style={{display: "block", fontSize: "12px", fontWeight: "600", color: "#4A4A4A", marginBottom: "4px"}}>
                    Du
                  </label>
                  <input id="f-du" type="text" value={$.du} onChange={$.onDu} placeholder="jj/mm/aaaa" style={{width: "100%", boxSizing: "border-box", height: "32px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", fontVariantNumeric: "tabular-nums"}} className="ix1" />
                </div>
                {' '}
                <div style={{flex: "1"}}>
                  <label htmlFor="f-au" style={{display: "block", fontSize: "12px", fontWeight: "600", color: "#4A4A4A", marginBottom: "4px"}}>
                    Au
                  </label>
                  <input id="f-au" type="text" value={$.au} onChange={$.onAu} placeholder="jj/mm/aaaa" style={{width: "100%", boxSizing: "border-box", height: "32px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", fontVariantNumeric: "tabular-nums"}} className="ix1" />
                </div>
              </div>
            </div>
            {' '}
            {$.facettesBas.map((g, gIdx) => (
              <div key={gIdx} style={{borderTop: "1px solid #E3EAE8", padding: "12px 0"}}>
                <div style={{fontSize: "13px", fontWeight: "700", marginBottom: "10px"}}>
                  {g.titre}
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "8px"}}>
                  {g.options.map((o, oIdx) => (
                    <label key={oIdx} style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", cursor: "pointer"}}>
                      <input type="checkbox" checked={o.checked} onChange={o.onToggle} style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                      <span style={{flex: "1", fontWeight: o.checked ? "600" : "400"}}>{o.label}</span>
                      <span style={{fontSize: "12px", color: "#6B7E7B", fontVariantNumeric: "tabular-nums"}}>
                        {o.count}
                      </span>
                    </label>
                  ))}
                  {g.aPlus ? (
                    <button onClick={g.onVoirPlus} style={{border: "none", background: "transparent", fontFamily: "inherit", fontSize: "12px", fontWeight: "600", color: "#0E5049", cursor: "pointer", textAlign: "left", padding: "0"}} className="ix2">
                      {g.libelleVoirPlus}
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
          </aside>

          {' '}
          <main className="gd-contenu" style={{flex: "1", minWidth: "0", overflowY: "auto", padding: "20px 24px 32px"}}>
            {$.avancee ? (
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "14px 16px", marginBottom: "12px"}}>
                <div style={{fontSize: "13px", fontWeight: "700", marginBottom: "10px"}}>
                  Recherche avancée
                </div>
                <div style={{display: "flex", gap: "12px", alignItems: "flex-end"}}>
                  <div style={{flex: "1"}}>
                    <label htmlFor="av-ref" style={{display: "block", fontSize: "12px", fontWeight: "600", color: "#4A4A4A", marginBottom: "4px"}}>
                      Référence
                    </label>
                    <input id="av-ref" type="text" value={$.fref} onChange={$.onFref} placeholder="ex. FIN-2026" style={{width: "100%", boxSizing: "border-box", height: "32px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29"}} className="ix1" />
                  </div>
                  <div style={{flex: "2"}}>
                    <label htmlFor="av-titre" style={{display: "block", fontSize: "12px", fontWeight: "600", color: "#4A4A4A", marginBottom: "4px"}}>
                      Le titre contient
                    </label>
                    <input id="av-titre" type="text" value={$.ftitre} onChange={$.onFtitre} placeholder="ex. carburant" style={{width: "100%", boxSizing: "border-box", height: "32px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29"}} className="ix1" />
                  </div>
                  <button onClick={$.onToggleAvancee} style={{height: "32px", padding: "0 12px", borderRadius: "6px", border: "1px solid #C9D4D2", background: "#fff", color: "#1C2B29", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                    Masquer
                  </button>
                </div>
                <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "8px"}}>
                  {"Les critères s'ajoutent à la recherche plein texte et apparaissent en pastilles au-dessus des résultats."}
                </div>
              </div>
            ) : null}
            <div style={{display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "12px"}}>
              {$.chipObjs.map((chip, chipIdx) => (
                <span key={chipIdx} style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "26px", padding: "0 4px 0 10px", borderRadius: "13px", background: "#E7F0EE", color: "#0E5049", fontSize: "13px", fontWeight: "600"}}>
                  {chip.label}
                  <button aria-label={`Retirer le filtre ${chip.label}`} onClick={chip.onRemove} style={{width: "18px", height: "18px", border: "none", borderRadius: "50%", background: "transparent", color: "#0E5049", cursor: "pointer", fontSize: "13px", lineHeight: "1", padding: "0"}} className="ix13">
                    ×
                  </button>
                </span>
              ))}
            </div>
            {' '}
            {$.hasSelection ? (
              <div style={{display: "flex", alignItems: "center", gap: "8px", background: "#E7F0EE", border: "1px solid #0E5049", borderRadius: "6px", padding: "8px 12px", marginBottom: "12px"}}>
                <div style={{fontSize: "13px", fontWeight: "700", color: "#0E5049", flex: "1", fontVariantNumeric: "tabular-nums"}}>
                  {$.selText}
                </div>
                {' '}
                <button onClick={$.onTelecharger} style={{height: "28px", padding: "0 12px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix11">
                  Télécharger
                </button>
                {' '}
                <button onClick={$.onExporterSel} style={{height: "28px", padding: "0 12px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix11">
                  Exporter
                </button>
                {' '}
                <button onClick={$.onAskTrash} style={{height: "28px", padding: "0 12px", borderRadius: "6px", border: "1px solid #B23B2E", background: "#fff", color: "#B23B2E", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix14">
                  Placer en corbeille
                </button>
                {' '}
                <button onClick={$.onClearSel} style={{height: "28px", padding: "0 10px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix15">
                  Annuler
                </button>
              </div>
            ) : null}
            {' '}
            <div style={{display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px"}}>
              <div style={{fontSize: "13px", color: "#4A4A4A", flex: "1", minWidth: "0"}} aria-live="polite">
                <strong style={{color: "#1C2B29", fontWeight: "700", fontVariantNumeric: "tabular-nums"}}>
                  {$.countText}
                </strong>
                {" "}{$.countSuffix}
              </div>
              {' '}
              <label htmlFor="tri" style={{fontSize: "13px", color: "#4A4A4A", whiteSpace: "nowrap"}}>
                Trier par
              </label>
              {' '}
              <select id="tri" value={$.sortVal} onChange={$.onSortSel} style={{height: "32px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29", background: "#fff"}} className="ix1">
                <option value="date|-1">{"Date (récent d'abord)"}</option>
                <option value="date|1">{"Date (ancien d'abord)"}</option>
                <option value="titre|1">Titre (A–Z)</option>
                <option value="ref|1">Référence</option>
                <option value="service|1">Service</option>
              </select>
              {' '}
              <div role="group" aria-label="Mode d'affichage" style={{display: "flex", border: "1px solid #C9D4D2", borderRadius: "6px", overflow: "hidden"}}>
                <button aria-label="Vue liste" onClick={$.onViewListe} style={{width: "34px", height: "32px", border: "none", background: $.listeBtnBg, color: $.listeBtnFg, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M1 3h12M1 7h12M1 11h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
                {' '}
                <button aria-label="Vue vignettes" onClick={$.onViewVign} style={{width: "34px", height: "32px", border: "none", borderLeft: "1px solid #C9D4D2", background: $.vignBtnBg, color: $.vignBtnFg, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <rect x="1" y="1" width="5" height="5" rx="1" fill="currentColor" />
                    <rect x="8" y="1" width="5" height="5" rx="1" fill="currentColor" />
                    <rect x="1" y="8" width="5" height="5" rx="1" fill="currentColor" />
                    <rect x="8" y="8" width="5" height="5" rx="1" fill="currentColor" />
                  </svg>
                </button>
              </div>
              {' '}
              <div style={{position: "relative"}}>
                <button onClick={$.onToggleExport} style={{height: "32px", padding: "0 12px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix12">
                  Exporter ▾
                </button>
                {' '}
                {$.exportOpen ? (
                  <div role="menu" style={{position: "absolute", right: "0", top: "38px", width: "220px", background: "#fff", border: "1px solid #C9D4D2", borderRadius: "8px", boxShadow: "0 8px 24px rgba(28,43,41,.16)", padding: "6px", zIndex: "10"}}>
                    <button role="menuitem" onClick={$.onExportXls} style={{display: "block", width: "100%", textAlign: "left", border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", color: "#1C2B29", padding: "9px 10px", borderRadius: "6px", cursor: "pointer"}} className="ix3">
                      Excel (.xlsx) — colonnes au choix
                    </button>
                    {' '}
                    <button role="menuitem" onClick={$.onExportPdf} style={{display: "block", width: "100%", textAlign: "left", border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", color: "#1C2B29", padding: "9px 10px", borderRadius: "6px", cursor: "pointer"}} className="ix3">
                      PDF — liste des résultats
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
            {' '}
            {$.isLoading ? (
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "24px"}}>
                <div style={{display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px"}}>
                  <div style={{width: "20px", height: "20px", border: "3px solid #E3EAE8", borderTopColor: "#0E5049", borderRadius: "50%", animation: "r-spin .8s linear infinite"}} />
                  {' '}
                  <div style={{fontSize: "13px", fontWeight: "600", color: "#4A4A4A"}}>
                    Recherche en cours dans 487 512 documents…
                  </div>
                </div>
                {' '}
                <div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
                  <div style={{display: "flex", gap: "12px", alignItems: "center"}}>
                    <div style={{width: "16px", height: "16px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease infinite"}} />
                    <div style={{width: "110px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease infinite"}} />
                    <div style={{flex: "1", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease infinite"}} />
                    <div style={{width: "90px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease infinite"}} />
                    <div style={{width: "70px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease infinite"}} />
                  </div>
                  {' '}
                  <div style={{display: "flex", gap: "12px", alignItems: "center"}}>
                    <div style={{width: "16px", height: "16px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .15s infinite"}} />
                    <div style={{width: "110px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .15s infinite"}} />
                    <div style={{flex: "1", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .15s infinite"}} />
                    <div style={{width: "90px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .15s infinite"}} />
                    <div style={{width: "70px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .15s infinite"}} />
                  </div>
                  {' '}
                  <div style={{display: "flex", gap: "12px", alignItems: "center"}}>
                    <div style={{width: "16px", height: "16px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .3s infinite"}} />
                    <div style={{width: "110px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .3s infinite"}} />
                    <div style={{flex: "1", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .3s infinite"}} />
                    <div style={{width: "90px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .3s infinite"}} />
                    <div style={{width: "70px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .3s infinite"}} />
                  </div>
                  {' '}
                  <div style={{display: "flex", gap: "12px", alignItems: "center"}}>
                    <div style={{width: "16px", height: "16px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .45s infinite"}} />
                    <div style={{width: "110px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .45s infinite"}} />
                    <div style={{flex: "1", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .45s infinite"}} />
                    <div style={{width: "90px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .45s infinite"}} />
                    <div style={{width: "70px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .45s infinite"}} />
                  </div>
                  {' '}
                  <div style={{display: "flex", gap: "12px", alignItems: "center"}}>
                    <div style={{width: "16px", height: "16px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .6s infinite"}} />
                    <div style={{width: "110px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .6s infinite"}} />
                    <div style={{flex: "1", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .6s infinite"}} />
                    <div style={{width: "90px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .6s infinite"}} />
                    <div style={{width: "70px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .6s infinite"}} />
                  </div>
                  {' '}
                  <div style={{display: "flex", gap: "12px", alignItems: "center"}}>
                    <div style={{width: "16px", height: "16px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .75s infinite"}} />
                    <div style={{width: "110px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .75s infinite"}} />
                    <div style={{flex: "1", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .75s infinite"}} />
                    <div style={{width: "90px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .75s infinite"}} />
                    <div style={{width: "70px", height: "12px", background: "#E3EAE8", borderRadius: "4px", animation: "r-pulse 1.4s ease .75s infinite"}} />
                  </div>
                </div>
              </div>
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
                  Le service de recherche ne répond pas
                </div>
                {' '}
                <div style={{fontSize: "13px", color: "#4A4A4A", maxWidth: "420px", margin: "0 auto 16px"}}>
                  {"La requête n'a pas abouti (délai dépassé). Vos filtres sont conservés. Si le problème persiste, contactez la DSI au poste 2140."}
                </div>
                {' '}
                <div style={{display: "flex", gap: "8px", justifyContent: "center"}}>
                  <button style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix5">
                    Réessayer
                  </button>
                  {' '}
                  <button style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                    {"Signaler l'incident"}
                  </button>
                </div>
              </div>
            ) : null}
            {' '}
            {$.isEmpty ? (
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "56px 24px", textAlign: "center"}}>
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
                <div style={{fontSize: "13px", color: "#4A4A4A", maxWidth: "420px", margin: "0 auto 8px"}}>
                  {"Aucun document ne correspond à « "}{$.query}{" » avec les filtres actifs."}
                </div>
                {' '}
                <ul style={{fontSize: "13px", color: "#4A4A4A", textAlign: "left", maxWidth: "340px", margin: "0 auto 20px", paddingLeft: "18px", lineHeight: "22px"}}>
                  <li>{"Vérifiez l'orthographe ou élargissez la période."}</li>
                  <li>Retirez un ou plusieurs filtres.</li>
                  <li>Essayez la référence exacte (ex. FIN-2026-00412).</li>
                </ul>
                {' '}
                <button onClick={$.onClearChips} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                  Effacer les filtres
                </button>
              </div>
            ) : null}
            {' '}
            {$.showListe ? (
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", overflow: "visible"}}>
                <table style={{width: "100%", borderCollapse: "collapse", fontSize: "13px", tableLayout: "fixed"}}>
                  <colgroup>
                    <col style={{width: "40px"}} />
                    <col style={{width: "132px"}} />
                    <col />
                    <col style={{width: "150px"}} />
                    <col style={{width: "104px"}} />
                    <col style={{width: "126px"}} />
                    <col style={{width: "112px"}} />
                  </colgroup>
                  <thead>
                    <tr style={{borderBottom: "1px solid #C9D4D2"}}>
                      <th style={{padding: "0 12px", height: "40px"}}>
                        <input type="checkbox" aria-label="Tout sélectionner" checked={$.allChecked} onChange={$.onToggleAll} style={{width: "15px", height: "15px", accentColor: "#0E5049", cursor: "pointer"}} />
                      </th>
                      {$.cols.map((col, colIdx) => (
                        <th key={colIdx} style={{textAlign: "left", padding: "0", height: "40px"}}>
                          <button onClick={col.onSort} style={{display: "flex", alignItems: "center", gap: "4px", width: "100%", height: "40px", padding: "0 12px", border: "none", background: "transparent", fontFamily: "inherit", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: col.color, cursor: "pointer", whiteSpace: "nowrap", overflow: "hidden"}} className="ix16">
                            {col.l}
                            <span aria-hidden="true">{col.arrow}</span>
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {$.rows.map((row, rowIdx) => (
                      <tr key={rowIdx} style={{borderBottom: "1px solid #E3EAE8", background: row.bg, boxShadow: row.inset}} className="ix11">
                        <td style={{padding: "0 12px", height: "44px"}}>
                          <input type="checkbox" aria-label={`Sélectionner ${row.ref}`} checked={row.checked} onChange={row.onToggle} style={{width: "15px", height: "15px", accentColor: "#0E5049", cursor: "pointer"}} />
                        </td>
                        <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums", fontWeight: "600", whiteSpace: "nowrap"}}>
                          {row.ref}
                        </td>
                        <td style={{padding: "0 12px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                          <Link to="/fiche-document" style={{textDecoration: "none", fontWeight: "600"}} className="ix2">
                            {row.avant}
                            {row.marque ? (
                              <mark style={{background: "#FAF0DC", color: "inherit", padding: "0 1px", borderRadius: "2px"}}>
                                {row.marque}
                              </mark>
                            ) : null}
                            {row.reste}
                          </Link>
                        </td>
                        <td style={{padding: "0 12px", color: "#4A4A4A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                          {row.service}
                        </td>
                        <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap"}}>
                          {row.date}
                        </td>
                        <td style={{padding: "0 12px"}}>
                          <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 8px", borderRadius: "4px", border: `1px solid ${row.cBd}`, color: row.cFg, fontSize: "12px", fontWeight: "600", whiteSpace: "nowrap"}}>
                            {row.conf}
                          </span>
                        </td>
                        <td style={{padding: "0 12px"}}>
                          <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: row.sBg, color: row.sFg, fontSize: "12px", fontWeight: "600", whiteSpace: "nowrap"}}>
                            <span style={{width: "6px", height: "6px", borderRadius: "50%", background: row.sDot, flexShrink: "0"}} />
                            {row.statut}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {' '}
                <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", borderTop: "1px solid #C9D4D2"}}>
                  <div style={{fontSize: "13px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                    {$.pageText}
                  </div>
                  {' '}
                  {$.multiPage ? (
                  <div style={{display: "flex", gap: "4px", alignItems: "center"}}>
                    <button onClick={$.onPrec} disabled={$.precDisabled} style={{height: "28px", padding: "0 10px", border: `1px solid ${$.precDisabled ? '#E3EAE8' : '#C9D4D2'}`, borderRadius: "6px", background: "#fff", color: $.precDisabled ? "#8AA09C" : "#1C2B29", fontFamily: "inherit", fontSize: "13px", cursor: $.precDisabled ? "not-allowed" : "pointer"}}>
                      ‹ Précédent
                    </button>
                    {' '}
                    {$.pages.map((p, pIdx) => (
                      <button key={pIdx} onClick={p.onClick} aria-current={p.courante ? 'page' : undefined} style={{width: "28px", height: "28px", border: p.bd, borderRadius: "6px", background: p.bg, color: p.fg, fontFamily: "inherit", fontSize: "13px", fontWeight: p.poids, cursor: "pointer", fontVariantNumeric: "tabular-nums"}} className={p.courante ? undefined : "ix3"}>
                        {p.num}
                      </button>
                    ))}
                    {' '}
                    <button onClick={$.onSuiv} disabled={$.suivDisabled} style={{height: "28px", padding: "0 10px", border: `1px solid ${$.suivDisabled ? '#E3EAE8' : '#C9D4D2'}`, borderRadius: "6px", background: "#fff", color: $.suivDisabled ? "#8AA09C" : "#1C2B29", fontFamily: "inherit", fontSize: "13px", cursor: $.suivDisabled ? "not-allowed" : "pointer"}} className={$.suivDisabled ? undefined : "ix3"}>
                      Suivant ›
                    </button>
                  </div>
                  ) : null}
                </div>
              </div>
            ) : null}
            {' '}
            {$.showVignettes ? (
              <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(216px,1fr))", gap: "16px"}}>
                {$.rows.map((row, rowIdx) => (
                  <div key={rowIdx} style={{background: "#fff", border: `1px solid ${row.cardBd}`, borderRadius: "8px", overflow: "hidden", cursor: "pointer"}} className="ix17">
                    <div style={{position: "relative", height: "110px", background: "repeating-linear-gradient(45deg,#F1F5F4,#F1F5F4 6px,#E9EFEE 6px,#E9EFEE 12px)", display: "flex", alignItems: "center", justifyContent: "center"}}>
                      <span style={{fontFamily: "monospace", fontSize: "11px", color: "#6B7E7B"}}>
                        aperçu PDF
                      </span>
                      {' '}
                      <input type="checkbox" aria-label={`Sélectionner ${row.ref}`} checked={row.checked} onChange={row.onToggle} style={{position: "absolute", top: "8px", left: "8px", width: "15px", height: "15px", accentColor: "#0E5049", cursor: "pointer"}} />
                      {' '}
                      <span style={{position: "absolute", top: "8px", right: "8px", height: "18px", padding: "0 6px", borderRadius: "4px", background: "#0E5049", color: "#fff", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center"}}>
                        PDF
                      </span>
                    </div>
                    {' '}
                    <div style={{padding: "12px"}}>
                      <div style={{fontSize: "13px", fontWeight: "600", lineHeight: "18px", height: "36px", overflow: "hidden"}}>
                        {row.titre}
                      </div>
                      {' '}
                      <div style={{fontSize: "12px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums", margin: "6px 0 10px"}}>
                        {row.ref}{" · "}{row.date}
                      </div>
                      {' '}
                      <div style={{display: "flex", gap: "6px", flexWrap: "wrap"}}>
                        <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "20px", padding: "0 7px", borderRadius: "4px", background: row.sBg, color: row.sFg, fontSize: "11px", fontWeight: "600"}}>
                          <span style={{width: "5px", height: "5px", borderRadius: "50%", background: row.sDot}} />
                          {row.statut}
                        </span>
                        {' '}
                        <span style={{display: "inline-flex", alignItems: "center", height: "20px", padding: "0 7px", borderRadius: "4px", border: `1px solid ${row.cBd}`, color: row.cFg, fontSize: "11px", fontWeight: "600"}}>
                          {row.conf}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </main>
        </div>
      </div>
        {$.modal ? (
        <div onClick={$.onCloseModal} style={{position: "fixed", inset: "0", background: "rgba(28,43,41,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: "40"}}>
          <div role="dialog" aria-modal="true" aria-label="Confirmation de mise en corbeille" onClick={$.stop} style={{width: "440px", background: "#fff", borderRadius: "8px", boxShadow: "0 8px 24px rgba(28,43,41,.24)"}}>
            <div style={{padding: "20px 24px 0"}}>
              <div style={{fontSize: "16px", fontWeight: "700", marginBottom: "8px"}}>
                {$.modalTitle}
              </div>
              {' '}
              <p style={{fontSize: "13px", lineHeight: "19px", color: "#4A4A4A", margin: "0 0 16px"}}>
                Les documents resteront restaurables pendant 30 jours, puis seront soumis à la procédure de suppression définitive. Cette action sera journalisée.
              </p>
            </div>
            {' '}
            <div style={{display: "flex", justifyContent: "flex-end", gap: "8px", padding: "16px 24px", borderTop: "1px solid #E3EAE8"}}>
              <button onClick={$.onCloseModal} style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                Annuler
              </button>
              {' '}
              <button onClick={$.onConfirmTrash} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#B23B2E", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix18">
                Placer en corbeille
              </button>
            </div>
          </div>
        </div>
      ) : null}
        {$.toast ? (
        <div role="status" style={{position: "fixed", right: "20px", bottom: "20px", zIndex: "50", display: "flex", alignItems: "center", gap: "10px", width: "360px", background: "#fff", border: "1px solid #E3EAE8", borderLeft: "3px solid #1E7A5A", borderRadius: "6px", boxShadow: "0 4px 12px rgba(28,43,41,.16)", padding: "12px 14px"}}>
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

export default function Recherche(props) {
  const navigate = useNavigate()
  return <RechercheInner navigate={navigate} {...props} />
}
