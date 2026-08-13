import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

class PlanDeClassementInner extends React.Component {

    state = { sel:'Exercice 2026', droits:null, modal:false, toast:null,
      filtre:'', tri:'Date de dépôt', selection:{}, ajoutes:[], modalDossier:null, heritageSurcharge:false };
    componentWillUnmount(){ clearTimeout(this._t); }
    renderVals(){
      const NB = ' ';
      const nf = s => String(s).replace(/ /g, NB);
      const sel = this.state.sel;
      const droitsOuvert = this.state.droits ?? ((this.props.droits ?? 'affichés') === 'affichés');
      const showToast = msg => { clearTimeout(this._t); this.setState({toast:msg}); this._t = setTimeout(()=>this.setState({toast:null}), 6000); };

      const nodes = [
        {nom:'Finance', d:0, n:'214 806', open:true},
        {nom:'Factures fournisseurs', d:1, n:'148 730', open:true},
        {nom:'Exercice 2024', d:2, n:'44 902'},
        {nom:'Exercice 2025', d:2, n:'52 118'},
        {nom:'Exercice 2026', d:2, n:'12 480', open:true},
        {nom:'Trimestre 1', d:3, n:'3 214'},
        {nom:'Trimestre 2', d:3, n:'2 908'},
        {nom:'Régularisations', d:3, n:'184', restreint:true},
        {nom:'Bons de commande', d:1, n:'38 214'},
        {nom:'Relevés bancaires', d:1, n:'9 402', restreint:true},
        {nom:'Ressources humaines', d:0, n:'96 118'},
        {nom:'Juridique', d:0, n:'88 442', open:true},
        {nom:'Contrats et baux', d:1, n:'31 208'},
        {nom:'Honoraires et prestations', d:1, n:'6 940', restreint:true},
        {nom:'Contentieux', d:1, n:'2 117', restreint:true},
        {nom:'Direction Générale', d:0, n:'52 037', restreint:true}
      ];
      // Les dossiers créés sont insérés à la fin du sous-arbre de leur parent.
      for (const a of this.state.ajoutes) {
        if (!a.parent) { nodes.push({nom:a.nom, d:0, n:a.n, nouveau:true}); continue; }
        const ip = nodes.findIndex(x => x.nom === a.parent);
        if (ip < 0) { nodes.push({nom:a.nom, d:0, n:a.n, nouveau:true}); continue; }
        let fin = ip + 1;
        while (fin < nodes.length && nodes[fin].d > nodes[ip].d) fin++;
        nodes.splice(fin, 0, {nom:a.nom, d: nodes[ip].d + 1, n:a.n, nouveau:true});
      }

      // ---- helpers d'arborescence -------------------------------------------------
      const idxDe = nom => nodes.findIndex(x => x.nom === nom);
      const enfantsDe = nom => {
        const i = idxDe(nom);
        if (i < 0) return [];
        const out = [];
        for (let k = i + 1; k < nodes.length; k++) {
          if (nodes[k].d <= nodes[i].d) break;
          if (nodes[k].d === nodes[i].d + 1) out.push(nodes[k]);
        }
        return out;
      };
      const ancetresDe = nom => {
        const i = idxDe(nom);
        const out = [];
        if (i < 0) return out;
        let niveau = nodes[i].d;
        for (let k = i - 1; k >= 0 && niveau > 0; k--) {
          if (nodes[k].d === niveau - 1) { out.unshift(nodes[k]); niveau--; }
        }
        return out;
      };
      const racineDe = nom => { const a = ancetresDe(nom); return a.length ? a[0].nom : nom; };

      const filtre = (this.state.filtre || '').trim().toLowerCase();
      const visible = x => !filtre
        || x.nom.toLowerCase().includes(filtre)
        || enfantsDe(x.nom).some(e => e.nom.toLowerCase().includes(filtre))
        || ancetresDe(x.nom).some(a => a.nom.toLowerCase().includes(filtre));

      const tree = nodes.filter(visible).map(x => {
        const actif = x.nom === sel;
        const aEnfants = enfantsDe(x.nom).length > 0;
        return { ...x, n: nf(x.n),
          pad: (8 + x.d * 16) + 'px',
          chevron: aEnfants ? (x.open ? '▾' : '▸') : '',
          bg: actif ? '#E7F0EE' : 'transparent',
          inset: actif ? 'inset 3px 0 0 #E2674C' : 'none',
          weight: actif ? 700 : (x.d === 0 ? 600 : 500),
          fg: actif ? '#0E5049' : '#1C2B29',
          iconFill: actif ? '#CFE0DD' : '#EDF1F0',
          iconStroke: actif ? '#0E5049' : '#8AA09C',
          restreint: !!x.restreint,
          onClick: () => this.setState({sel: x.nom, selection:{}}) };
      });

      const courant = nodes.find(x => x.nom === sel) || nodes[0];
      const ancetres = ancetresDe(sel).map(a => ({ nom: a.nom, onClick: () => this.setState({sel: a.nom, selection:{}}) }));
      const racine = racineDe(sel);

      // Règles de conservation par service émetteur (référentiel Administration).
      const REGLES = {
        'Finance': {dua: '10 ans', sort: 'élimination'},
        'Ressources humaines': {dua: '50 ans', sort: 'conservation définitive'},
        'Juridique': {dua: '30 ans', sort: 'conservation définitive'},
        'Direction Générale': {dua: '30 ans', sort: 'conservation définitive'},
      };
      const regle = REGLES[racine] || REGLES['Finance'];

      const droits = [
        {qui:'Service Finance (groupe · 34 membres)', droit:'Lecture, dépôt', origine:'Hérité', conf:'Interne'},
        {qui:'Service Archives (groupe · 6 membres)', droit:'Lecture, dépôt, indexation', origine:'Hérité', conf:'Confidentiel'},
        {qui:'BAMBA Aminata', droit:'Validation', origine:'Direct', conf:'Confidentiel'},
        {qui:'Auditeurs externes (groupe · 3 membres)', droit:'Lecture', origine:'Direct', conf:'Interne'}
      ].map(d => { const origine = this.state.heritageSurcharge ? 'Direct' : d.origine;
        return {...d, origine, oBg: origine === 'Hérité' ? '#EAEEF4' : '#E7F0EE', oFg: origine === 'Hérité' ? '#47546E' : '#0E5049'}; });

      const FOLDER = 'M1.5 4.5A1.5 1.5 0 0 1 3 3h2.5L7 4.8h6A1.5 1.5 0 0 1 14.5 6.3V12A1.5 1.5 0 0 1 13 13.5H3A1.5 1.5 0 0 1 1.5 12V4.5Z';
      const FILE = 'M3.5 2.5A1 1 0 0 1 4.5 1.5h4L12.5 5.5V13a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V2.5Z';
      const S = {'Validé':['#E4F2EC','#17604A','#1E7A5A'],'En attente':['#FAF0DC','#8A5D0E','#C98A18'],'Échu':['#F9E9E6','#B23B2E','#B23B2E'],'Gelé':['#EAEEF4','#47546E','#5B6B8A'],'—':['#EDF1F0','#4A4A4A','#8AA09C']};
      const C = {'Public':['#4A4A4A','#C9D4D2'],'Interne':['#0E5049','#0E5049'],'Confidentiel':['#8A5D0E','#8A5D0E'],'Secret':['#B23B2E','#B23B2E']};

      // Documents rangés dans les dossiers feuilles, comme dans un plan de classement réel.
      const DOCS = {
        'Exercice 2026': [
          {nom:'Facture TOTAL CI — carburant flotte juin 2026', meta:'FIN-2026-00516', par:'TRAORÉ Ibrahim', date:'12/06/2026', conf:'Interne', statut:'En attente'},
          {nom:'Bon de règlement n° 2026-0412', meta:'FIN-2026-00490', par:'KOUAMÉ Adjoua', date:'05/06/2026', conf:'Interne', statut:'Validé'},
          {nom:'Facture Ivoire Sécurité — gardiennage mai 2026', meta:'FIN-2026-00502', par:'TRAORÉ Ibrahim', date:'02/06/2026', conf:'Interne', statut:'Validé'},
          {nom:'Facture SIB — fournitures de bureau, lot 2', meta:'FIN-2026-00481', par:'KOUAMÉ Adjoua', date:'03/05/2026', conf:'Public', statut:'Validé'},
          {nom:'Facture Orange CI — flotte mobile T1 2026', meta:'FIN-2026-00473', par:'YAO Serge Patrick', date:'15/04/2026', conf:'Interne', statut:'En attente'},
          {nom:'Facture SODECI n° 88412 — avril 2026', meta:'FIN-2026-00458', par:'TRAORÉ Ibrahim', date:'08/04/2026', conf:'Interne', statut:'Validé'}
        ],
        'Trimestre 1': [
          {nom:'Facture CIE n° 445210 — mars 2026', meta:'FIN-2026-00412', par:'TRAORÉ Ibrahim', date:'12/03/2026', conf:'Interne', statut:'Validé'},
          {nom:'Facture Hôtel Tiama — séminaire de direction', meta:'DG-2026-00038', par:'BAMBA Aminata', date:'27/03/2026', conf:'Interne', statut:'Validé'}
        ],
        'Trimestre 2': [
          {nom:'Facture SODECI n° 88412 — avril 2026', meta:'FIN-2026-00458', par:'TRAORÉ Ibrahim', date:'08/04/2026', conf:'Interne', statut:'Validé'},
          {nom:'Facture Orange CI — flotte mobile T1 2026', meta:'FIN-2026-00473', par:'YAO Serge Patrick', date:'15/04/2026', conf:'Interne', statut:'En attente'}
        ],
        'Régularisations': [
          {nom:'Facture CNPS — régularisation des cotisations', meta:'RH-2026-00214', par:'KOUAMÉ Adjoua', date:'19/05/2026', conf:'Confidentiel', statut:'En attente'}
        ],
        'Exercice 2025': [
          {nom:'Facture CIE n° 431087 — décembre 2025', meta:'FIN-2025-01187', par:'TRAORÉ Ibrahim', date:'11/12/2025', conf:'Interne', statut:'Échu'},
          {nom:'Facture MTN CI — liaison internet novembre 2025', meta:'FIN-2025-01102', par:'KOUAMÉ Adjoua', date:'28/11/2025', conf:'Interne', statut:'Échu'}
        ],
        'Exercice 2024': [
          {nom:'Facture CIE n° 398220 — octobre 2024', meta:'FIN-2024-00944', par:'TRAORÉ Ibrahim', date:'09/10/2024', conf:'Interne', statut:'Échu'}
        ],
        'Bons de commande': [
          {nom:'Bon de commande n° 2026-0884 — mobilier', meta:'FIN-2026-00515', par:'TRAORÉ Ibrahim', date:'10/06/2026', conf:'Interne', statut:'Validé'},
          {nom:'Bon de commande n° 2026-0871 — fournitures', meta:'FIN-2026-00498', par:'KOUAMÉ Adjoua', date:'21/05/2026', conf:'Interne', statut:'Validé'}
        ],
        'Relevés bancaires': [
          {nom:'Relevé SGBCI — trimestre 2 2026', meta:'FIN-2026-00509', par:'TRAORÉ Ibrahim', date:'01/06/2026', conf:'Confidentiel', statut:'Validé'}
        ],
        'Contrats et baux': [
          {nom:'Avenant n° 2 — bail commercial Plateau', meta:'JUR-2026-00061', par:'YAO Serge Patrick', date:'11/06/2026', conf:'Confidentiel', statut:'En attente'},
          {nom:'Contrat de maintenance — parc informatique', meta:'JUR-2026-00052', par:'YAO Serge Patrick', date:'18/04/2026', conf:'Interne', statut:'Validé'}
        ],
        'Honoraires et prestations': [
          {nom:"Facture d'honoraires — Cabinet N'DRI & Associés", meta:'JUR-2026-00049', par:'YAO Serge Patrick', date:'22/04/2026', conf:'Confidentiel', statut:'Validé'}
        ],
        'Contentieux': [
          {nom:"Facture d'expertise — Affaire KONÉ BTP", meta:'JUR-2025-00088', par:'YAO Serge Patrick', date:'09/10/2025', conf:'Confidentiel', statut:'Gelé'}
        ],
        'Ressources humaines': [
          {nom:'Attestation de travail — DIABATÉ Fatoumata', meta:'RH-2026-00229', par:'KOUAMÉ Adjoua', date:'12/06/2026', conf:'Confidentiel', statut:'Validé'},
          {nom:'Contrat de stage — GBAGBO Marie-Josée', meta:'RH-2026-00228', par:'KOUAMÉ Adjoua', date:'11/06/2026', conf:'Confidentiel', statut:'Validé'}
        ],
        'Direction Générale': [
          {nom:'Compte rendu du comité de direction du 10/06/2026', meta:'DG-2026-00044', par:'BAMBA Aminata', date:'10/06/2026', conf:'Confidentiel', statut:'En attente'}
        ],
      };

      const sousDossiers = enfantsDe(sel).map(e => ({
        type:'d', nom:e.nom, meta:`${nf(e.n)} documents`, par:'—',
        date: '12/06/2026', conf: e.restreint ? 'Confidentiel' : 'Interne', statut:'—',
        onOuvrir: () => this.setState({sel: e.nom, selection:{}}) }));
      const documents = (DOCS[sel] || []).map(x => ({...x, type:'f'}));

      const tri = this.state.tri || 'Date de dépôt';
      const cle = x => tri === 'Nom' ? x.nom.toLowerCase()
        : tri === 'Confidentialité' ? x.conf
        : x.date.split('/').reverse().join('');
      const ordonne = l => [...l].sort((a, b) => {
        const x = cle(a), y = cle(b);
        if (x === y) return 0;
        return tri === 'Date de dépôt' ? (x < y ? 1 : -1) : (x < y ? -1 : 1);
      });

      const brut = [...ordonne(sousDossiers), ...ordonne(documents)];
      const selection = this.state.selection || {};
      const contenu = brut.map(c => { const s = S[c.statut], cc = C[c.conf]; return {...c,
        iconPath: c.type === 'd' ? FOLDER : FILE,
        iconFill: c.type === 'd' ? '#EDF1F0' : '#FFFFFF',
        iconStroke: '#8AA09C',
        estDossier: c.type === 'd',
        href: c.type === 'd' ? '/plan-de-classement' : '/fiche-document',
        checked: !!selection[c.nom],
        onToggle: () => { const n = {...selection}; n[c.nom] = !n[c.nom]; this.setState({selection:n}); },
        onClickNom: e => { if (c.type === 'd') { e.preventDefault(); c.onOuvrir(); } },
        sBg:s[0], sFg:s[1], sDot:s[2], cFg:cc[0], cBd:cc[1] }; });

      const nbSel = contenu.filter(c => c.checked).length;
      const nbDossiers = sousDossiers.length;
      const nbDocs = documents.length;

      return {
        tree, droits, contenu, droitsOuvert,
        filtre: this.state.filtre || '',
        onFiltre: e => this.setState({filtre: e.target.value}),
        // en-tête piloté par le dossier sélectionné
        ancetres, titre: sel,
        resume: `${nf(courant.n)} documents · ${nbDossiers} sous-dossier${nbDossiers > 1 ? 's' : ''} · dernier dépôt le 12/06/2026 · DUA ${regle.dua}, sort final : ${regle.sort}`,
        heriteDe: ancetres.length ? ancetres[ancetres.length - 1].nom : 'la racine du plan',
        heritageSurcharge: this.state.heritageSurcharge,
        onSurcharger: () => { this.setState({heritageSurcharge: !this.state.heritageSurcharge});
          showToast(this.state.heritageSurcharge
            ? `Héritage rétabli sur « ${sel} » — les droits du dossier parent s'appliquent de nouveau.`
            : `Héritage surchargé sur « ${sel} » — les droits deviennent propres à ce dossier.`); },
        compteur: `${contenu.length} élément${contenu.length > 1 ? 's' : ''} · ${nbDossiers} sous-dossier${nbDossiers > 1 ? 's' : ''} et ${nbDocs} document${nbDocs > 1 ? 's' : ''}`,
        pagination: `1–${contenu.length} sur ${nf(courant.n)}`,
        tri, onTri: e => this.setState({tri: e.target.value}),
        toutCoche: contenu.length > 0 && nbSel === contenu.length,
        onToutCocher: () => { const tout = nbSel === contenu.length;
          const n = {}; if (!tout) contenu.forEach(c => { n[c.nom] = true; });
          this.setState({selection:n}); },
        nbSel, aSelection: nbSel > 0,
        libelleSelection: `${nbSel} élément${nbSel > 1 ? 's' : ''} sélectionné${nbSel > 1 ? 's' : ''}`,
        onDeposerIci: () => this.props.navigate('/import'),
        // création de dossiers
        onOpenDossier: racineOuSous => this.setState({modalDossier: racineOuSous}),
        modalDossier: this.state.modalDossier,
        parentNouveau: this.state.modalDossier === 'racine' ? 'la racine du plan' : sel,
        onCreerDossier: e => { e.preventDefault();
          const nom = (new FormData(e.target).get('nom') || '').toString().trim();
          if (!nom) return;
          if (nodes.some(x => x.nom === nom)) {
            showToast(`Un dossier « ${nom} » existe déjà dans le plan de classement.`);
            return;
          }
          const racineNouveau = this.state.modalDossier === 'racine';
          const parent = racineNouveau ? null : courant;
          const nouveau = { nom, d: racineNouveau ? 0 : courant.d + 1, n: '0', nouveau: true, parent: parent ? parent.nom : null };
          this.setState({ajoutes: [...this.state.ajoutes, nouveau], modalDossier: null, sel: nom, selection:{}});
          showToast(racineNouveau
            ? `Dossier racine « ${nom} » créé.`
            : `Sous-dossier « ${nom} » créé dans « ${courant.nom} » — droits hérités du parent.`); },
        onCloseDossier: () => this.setState({modalDossier: null}),
        onToggleDroits: () => this.setState({droits: !droitsOuvert}),
        droitsBg: droitsOuvert ? '#0E5049' : '#fff', droitsFg: droitsOuvert ? '#fff' : '#0E5049',
        modal: this.state.modal, onAskArchive: () => this.setState({modal:true}),
        onCloseModal: () => this.setState({modal:false}), stop: e => e.stopPropagation(),
        onConfirmArchive: () => { this.setState({modal:false}); showToast(`Dossier « ${sel} » archivé — passage en lecture seule.`); },
        toast: this.state.toast, onCloseToast: () => { clearTimeout(this._t); this.setState({toast:null}); } };
    }

  render() {
    const $ = this.renderVals();
    return (
      <>
        <div style={{flex: "1", display: "flex", minWidth: "0"}}>
        <section aria-label="Arborescence" style={{width: "320px", flexShrink: "0", background: "#fff", borderRight: "1px solid #E3EAE8", display: "flex", flexDirection: "column"}}>
          <div style={{padding: "14px 16px 12px", borderBottom: "1px solid #E3EAE8"}}>
            <div style={{display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px"}}>
              <h2 style={{fontSize: "15px", fontWeight: "700", margin: "0", flex: "1"}}>
                Plan de classement
              </h2>
              {' '}
              <button aria-label="Créer un dossier" onClick={() => $.onOpenDossier('racine')} style={{width: "28px", height: "28px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#0E5049", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center"}} className="ix19">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M8 4v8M4 8h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            {' '}
            <input aria-label="Filtrer l'arborescence" placeholder="Filtrer les dossiers…" value={$.filtre} onChange={$.onFiltre} style={{width: "100%", boxSizing: "border-box", height: "32px", padding: "0 10px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29"}} className="ix1" />
          </div>
          {' '}
          <div className="gd-contenu" style={{flex: "1", overflowY: "auto", padding: "8px 8px 16px"}}>
            {$.tree.map((n, nIdx) => (
              <div key={nIdx} onClick={n.onClick} style={{display: "flex", alignItems: "center", gap: "6px", padding: `6px 8px 6px ${n.pad}`, borderRadius: "6px", cursor: "pointer", background: n.bg, boxShadow: n.inset}} className="ix11">
                <span style={{width: "14px", flexShrink: "0", color: "#6B7E7B", fontSize: "11px", textAlign: "center"}}>
                  {n.chevron}
                </span>
                {' '}
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" style={{flexShrink: "0"}}>
                  <path d="M1.5 4.5A1.5 1.5 0 0 1 3 3h2.5L7 4.8h6A1.5 1.5 0 0 1 14.5 6.3V12A1.5 1.5 0 0 1 13 13.5H3A1.5 1.5 0 0 1 1.5 12V4.5Z" fill={n.iconFill} stroke={n.iconStroke} strokeWidth="1.2" />
                </svg>
                {' '}
                <span style={{flex: "1", fontSize: "13px", fontWeight: n.weight, color: n.fg, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                  {n.nom}
                </span>
                {' '}
                {n.restreint ? (
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style={{flexShrink: "0"}}>
                    <rect x="2" y="5" width="8" height="6" rx="1" fill="#8A5D0E" />
                    <path d="M4 5V3.5a2 2 0 0 1 4 0V5" stroke="#8A5D0E" strokeWidth="1.4" />
                  </svg>
                ) : null}
                {' '}
                <span style={{fontSize: "12px", color: "#6B7E7B", fontVariantNumeric: "tabular-nums", flexShrink: "0"}}>
                  {n.n}
                </span>
              </div>
            ))}
          </div>
          {' '}
          <div style={{borderTop: "1px solid #E3EAE8", padding: "10px 16px", fontSize: "12px", color: "#4A4A4A", display: "flex", alignItems: "center", gap: "6px"}}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
              <rect x="2" y="5" width="8" height="6" rx="1" fill="#8A5D0E" />
              <path d="M4 5V3.5a2 2 0 0 1 4 0V5" stroke="#8A5D0E" strokeWidth="1.4" />
            </svg>
            {" Dossier à accès restreint (liste nominative)"}
          </div>
        </section>
        {' '}
        <div style={{flex: "1", minWidth: "0", display: "flex", flexDirection: "column"}}>
          <header style={{flexShrink: "0", background: "#fff", borderBottom: "1px solid #E3EAE8", padding: "14px 24px"}}>
            <nav aria-label="Fil d'Ariane" style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", marginBottom: "10px"}}>
              <span style={{color: "#4A4A4A"}}>Plan de classement</span>
              <span style={{color: "#8AA09C"}}>/</span>
              {' '}
              {$.ancetres.map((a, aIdx) => (
                <React.Fragment key={aIdx}>
                  <button type="button" onClick={a.onClick} style={{border: "none", background: "transparent", padding: "0", font: "inherit", color: "#4A4A4A", cursor: "pointer"}} className="ix23">
                    {a.nom}
                  </button>
                  <span style={{color: "#8AA09C"}}>/</span>
                  {' '}
                </React.Fragment>
              ))}
              <span style={{fontWeight: "700"}}>{$.titre}</span>
            </nav>
            {' '}
            <div style={{display: "flex", alignItems: "flex-end", gap: "16px"}}>
              <div style={{flex: "1", minWidth: "0"}}>
                <h1 style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700", margin: "0 0 4px"}}>
                  {$.titre}
                </h1>
                {' '}
                <div style={{fontSize: "13px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                  {$.resume}
                </div>
              </div>
              {' '}
              <div style={{display: "flex", gap: "8px", flexShrink: "0"}}>
                <button onClick={$.onDeposerIci} style={{height: "36px", padding: "0 14px", borderRadius: "6px", border: "none", background: "#C4472B", color: "#fff", fontFamily: "inherit", fontSize: "13px", fontWeight: "700", cursor: "pointer"}} className="ix7">
                  Déposer ici
                </button>
                {' '}
                <button onClick={() => $.onOpenDossier('sous')} style={{height: "36px", padding: "0 14px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                  Nouveau sous-dossier
                </button>
                {' '}
                <button onClick={$.onToggleDroits} style={{height: "36px", padding: "0 14px", borderRadius: "6px", border: "1px solid #0E5049", background: $.droitsBg, color: $.droitsFg, fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}}>
                  Droits
                </button>
                {' '}
                <button onClick={$.onAskArchive} style={{height: "36px", padding: "0 14px", borderRadius: "6px", border: "1px solid #C9D4D2", background: "#fff", color: "#B23B2E", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix27">
                  Archiver le dossier
                </button>
              </div>
            </div>
          </header>
          {' '}
          <div className="gd-contenu" style={{flex: "1", overflowY: "auto", padding: "20px 24px 32px"}}>
            {$.droitsOuvert ? (
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "16px 20px", marginBottom: "16px"}}>
                <div style={{display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px"}}>
                  <h2 style={{fontSize: "15px", fontWeight: "700", margin: "0", flex: "1"}}>
                    {"Droits d'accès"}
                  </h2>
                  {' '}
                  <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#EAEEF4", color: "#47546E", fontSize: "12px", fontWeight: "600"}}>
                    {$.heritageSurcharge ? 'Droits propres à ce dossier' : `Hérités de « ${$.heriteDe} »`}
                  </span>
                  {' '}
                  <button onClick={$.onSurcharger} style={{height: "28px", padding: "0 12px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                    {$.heritageSurcharge ? "Rétablir l'héritage" : "Surcharger l'héritage"}
                  </button>
                </div>
                {' '}
                <table style={{width: "100%", borderCollapse: "collapse", fontSize: "13px"}}>
                  <thead>
                    <tr style={{borderBottom: "1px solid #C9D4D2"}}>
                      <th style={{textAlign: "left", padding: "0 12px 8px 0", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Bénéficiaire
                      </th>
                      <th style={{textAlign: "left", padding: "0 12px 8px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Droit
                      </th>
                      <th style={{textAlign: "left", padding: "0 12px 8px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Origine
                      </th>
                      <th style={{textAlign: "left", padding: "0 0 8px 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Confidentialité max.
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {$.droits.map((d, dIdx) => (
                      <tr key={dIdx} style={{borderBottom: "1px solid #E3EAE8"}}>
                        <td style={{padding: "10px 12px 10px 0", fontWeight: "600"}}>{d.qui}</td>
                        <td style={{padding: "10px 12px"}}>{d.droit}</td>
                        <td style={{padding: "10px 12px"}}>
                          <span style={{display: "inline-flex", alignItems: "center", height: "20px", padding: "0 7px", borderRadius: "4px", background: d.oBg, color: d.oFg, fontSize: "11px", fontWeight: "700"}}>
                            {d.origine}
                          </span>
                        </td>
                        <td style={{padding: "10px 0 10px 12px", color: "#4A4A4A"}}>{d.conf}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            {' '}
            <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", overflow: "hidden"}}>
              <div style={{display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", borderBottom: "1px solid #C9D4D2"}}>
                <div style={{fontSize: "13px", color: "#4A4A4A", flex: "1", fontVariantNumeric: "tabular-nums"}}>
                  {$.compteur}
                </div>
                {' '}
                <label htmlFor="pc-tri" style={{fontSize: "13px", color: "#4A4A4A"}}>
                  Trier par
                </label>
                {' '}
                <select id="pc-tri" value={$.tri} onChange={$.onTri} style={{height: "32px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#1C2B29"}} className="ix1">
                  <option>Date de dépôt</option>
                  <option>Nom</option>
                  <option>Confidentialité</option>
                </select>
              </div>
              {' '}
              <table style={{width: "100%", borderCollapse: "collapse", fontSize: "13px", tableLayout: "fixed"}}>
                <colgroup>
                  <col style={{width: "40px"}} />
                  <col />
                  <col style={{width: "150px"}} />
                  <col style={{width: "104px"}} />
                  <col style={{width: "132px"}} />
                  <col style={{width: "112px"}} />
                </colgroup>
                <thead>
                  <tr style={{borderBottom: "1px solid #C9D4D2"}}>
                    <th style={{padding: "0 12px", height: "38px"}}>
                      <input type="checkbox" aria-label="Tout sélectionner" checked={$.toutCoche} onChange={$.onToutCocher} style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Nom
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Déposé par
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Date
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Confidentialité
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Statut
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {$.contenu.length === 0 ? (
                    <tr>
                      <td colSpan={6} style={{padding: "40px 16px", textAlign: "center", color: "#4A4A4A", fontSize: "13px"}}>
                        Ce dossier ne contient encore ni sous-dossier ni document.
                      </td>
                    </tr>
                  ) : null}
                  {$.contenu.map((c, cIdx) => (
                    <tr key={cIdx} style={{borderBottom: "1px solid #E3EAE8"}} className="ix11">
                      <td style={{padding: "0 12px", height: "44px"}}>
                        <input type="checkbox" aria-label={`Sélectionner ${c.nom}`} checked={c.checked} onChange={c.onToggle} style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                      </td>
                      <td style={{padding: "0 12px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                        <span style={{display: "flex", alignItems: "center", gap: "8px", minWidth: "0"}}>
                          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" style={{flexShrink: "0"}}>
                            <path d={c.iconPath} fill={c.iconFill} stroke={c.iconStroke} strokeWidth="1.2" />
                          </svg>
                          {' '}
                          {c.estDossier ? (
                            <button type="button" onClick={c.onOuvrir} style={{border: "none", background: "transparent", padding: "0", font: "inherit", fontWeight: "600", color: "#0E5049", cursor: "pointer", textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}} className="ix2">
                              {c.nom}
                            </button>
                          ) : (
                            <Link to={c.href} style={{textDecoration: "none", fontWeight: "600", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}} className="ix2">
                              {c.nom}
                            </Link>
                          )}
                          {' '}
                          <span style={{fontSize: "12px", color: "#6B7E7B", fontVariantNumeric: "tabular-nums", flexShrink: "0"}}>
                            {c.meta}
                          </span>
                        </span>
                      </td>
                      <td style={{padding: "0 12px", color: "#4A4A4A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                        {c.par}
                      </td>
                      <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums"}}>
                        {c.date}
                      </td>
                      <td style={{padding: "0 12px"}}>
                        <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 8px", borderRadius: "4px", border: `1px solid ${c.cBd}`, color: c.cFg, fontSize: "12px", fontWeight: "600", whiteSpace: "nowrap"}}>
                          {c.conf}
                        </span>
                      </td>
                      <td style={{padding: "0 12px"}}>
                        <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: c.sBg, color: c.sFg, fontSize: "12px", fontWeight: "600", whiteSpace: "nowrap"}}>
                          <span style={{width: "6px", height: "6px", borderRadius: "50%", background: c.sDot, flexShrink: "0"}} />
                          {c.statut}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {' '}
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", borderTop: "1px solid #C9D4D2"}}>
                <div style={{fontSize: "13px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                  {$.pagination}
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
                    500
                  </button>
                  {' '}
                  <button style={{height: "28px", padding: "0 10px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#1C2B29", fontFamily: "inherit", fontSize: "13px", cursor: "pointer"}} className="ix3">
                    Suivant ›
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
        {$.modalDossier ? (
        <div onClick={$.onCloseDossier} style={{position: "fixed", inset: "0", background: "rgba(28,43,41,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: "40"}}>
          <div role="dialog" aria-modal="true" aria-label="Créer un dossier" onClick={$.stop} style={{width: "440px", background: "#fff", borderRadius: "8px", boxShadow: "0 8px 24px rgba(28,43,41,.24)"}}>
            <form onSubmit={$.onCreerDossier}>
              <div style={{padding: "20px 24px 0"}}>
                <div style={{fontSize: "16px", fontWeight: "700", marginBottom: "4px"}}>
                  {$.modalDossier === 'racine' ? 'Créer un dossier racine' : 'Nouveau sous-dossier'}
                </div>
                <p style={{fontSize: "13px", lineHeight: "19px", color: "#4A4A4A", margin: "0 0 16px"}}>
                  {`Le dossier sera créé dans ${$.parentNouveau}. Il hérite des droits et de la règle de conservation de son parent ; la création est journalisée.`}
                </p>
                <label htmlFor="pc-nouveau" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                  Nom du dossier <span style={{color: "#B23B2E"}}>*</span>
                </label>
                <input id="pc-nouveau" name="nom" required placeholder="ex. Trimestre 3" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", color: "#1C2B29"}} className="ix1" />
              </div>
              <div style={{display: "flex", justifyContent: "flex-end", gap: "8px", padding: "16px 24px", borderTop: "1px solid #E3EAE8", marginTop: "20px"}}>
                <button type="button" onClick={$.onCloseDossier} style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                  Annuler
                </button>
                <button type="submit" style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix5">
                  Créer le dossier
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
        {$.modal ? (
        <div onClick={$.onCloseModal} style={{position: "fixed", inset: "0", background: "rgba(28,43,41,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: "40"}}>
          <div role="dialog" aria-modal="true" aria-label="Confirmation d'archivage" onClick={$.stop} style={{width: "460px", background: "#fff", borderRadius: "8px", boxShadow: "0 8px 24px rgba(28,43,41,.24)"}}>
            <div style={{padding: "20px 24px 0"}}>
              <div style={{fontSize: "16px", fontWeight: "700", marginBottom: "8px"}}>
                Archiver le dossier « Exercice 2026 » ?
              </div>
              {' '}
              <p style={{fontSize: "13px", lineHeight: "19px", color: "#4A4A4A", margin: "0 0 14px"}}>
                Le dossier et ses 12 480 documents passeront en lecture seule : plus aucun dépôt ne sera possible. Les documents restent consultables et interrogeables. Cette action sera journalisée.
              </p>
              {' '}
              <label htmlFor="motif-arch" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                {"Motif "}
                <span style={{color: "#C4472B"}}>*</span>
              </label>
              {' '}
              <input id="motif-arch" placeholder="Ex. : clôture de l'exercice comptable" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px"}} className="ix1" />
            </div>
            {' '}
            <div style={{display: "flex", justifyContent: "flex-end", gap: "8px", padding: "16px 24px", borderTop: "1px solid #E3EAE8", marginTop: "14px"}}>
              <button onClick={$.onCloseModal} style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                Annuler
              </button>
              {' '}
              <button onClick={$.onConfirmArchive} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#B23B2E", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix18">
                Archiver le dossier
              </button>
            </div>
          </div>
        </div>
      ) : null}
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

export default function PlanDeClassement(props) {
  const navigate = useNavigate()
  return <PlanDeClassementInner navigate={navigate} {...props} />
}
