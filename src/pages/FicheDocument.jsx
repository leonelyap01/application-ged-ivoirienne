import React from 'react'
import { Link } from 'react-router-dom'

class FicheDocumentInner extends React.Component {

    state = { tab:null, page:1, zoom:100, rot:0, modal:null, toast:null,
      edition:false, brouillon:null, recherche:'', filtreTrace:"Toutes les actions",
      versionsSup:[], accesRetires:{}, accesSup:[], lienRevoque:false, liesSup:[], motsSaisie:false, motMotif:'' };
    fileRef = React.createRef();

    // Métadonnées du document — remplacées à terme par GET /api/documents/{ref}.
    docInitial = {
      titre: "Facture d'honoraires — Cabinet N'DRI & Associés",
      reference: 'JUR-2026-00049',
      date: '22/04/2026',
      archivage: '24/04/2026',
      service: 'Juridique',
      categorie: 'Facture',
      auteur: "N'DRI Kouassi Éric, avocat associé",
      montant: '4 750 000 FCFA',
      conf: 'Confidentiel',
      dua: '10 ans (héritée de la catégorie Facture)',
      echeance: '22/04/2036 · sort final : élimination',
      emplacement: 'Site Plateau · Salle B · Travée 4 · Boîte JUR-112',
      dossier: 'Juridique / Honoraires et prestations / 2026',
      motsCles: ['honoraires', 'contentieux', 'exercice 2026', 'cabinet externe'],
    };

    componentWillUnmount(){ clearTimeout(this._t); }

    toast(msg){ clearTimeout(this._t); this.setState({toast: msg});
      this._t = setTimeout(() => this.setState({toast: null}), 6000); }

    copier(texte, message){
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texte).catch(() => {});
      this.toast(message);
    }

    majBrouillon(champ, valeur){
      this.setState({brouillon: {...(this.state.brouillon || this.docInitial), [champ]: valeur}});
    }
    renderVals(){
      const tab = this.state.tab ?? (this.props.onglet ?? 'Indexation');
      const {page, zoom, rot, modal, toast} = this.state;
      const viewerLoading = (this.props.apercu ?? 'prêt') === 'chargement';
      const labels = ['Indexation','Versions','Traçabilité','Partage','Documents liés'];
      const tabs = labels.map(label => ({ label, selected: label === tab,
        weight: label === tab ? 700 : 600, color: label === tab ? '#0E5049' : '#4A4A4A',
        bar: label === tab ? '#E2674C' : 'transparent',
        onClick: () => this.setState({tab: label}) }));
      const versionsBase = [
        {n:3, tag:'Version courante', date:'02/06/2026', taille:'2,4 Mo', par:'YAO Serge Patrick', restorable:false,
         commentaire:'Ajout du détail des diligences en annexe, à la demande du contrôle de gestion.'},
        {n:2, tag:'Archivée', date:'12/05/2026', taille:'2,1 Mo', par:'KOUAMÉ Adjoua', restorable:true,
         commentaire:'Correction du numéro de compte bancaire du cabinet.'},
        {n:1, tag:'Archivée', date:'24/04/2026', taille:'2,0 Mo', par:'YAO Serge Patrick', restorable:true,
         commentaire:'Dépôt initial du document numérisé, OCR appliqué.'}
      ];
      const toutesVersions = [...this.state.versionsSup, ...versionsBase];
      const nMax = Math.max(...toutesVersions.map(v => v.n));
      const versions = toutesVersions.map(v => ({...v,
        tag: v.n === nMax ? 'Version courante' : 'Archivée',
        restorable: v.n !== nMax,
        bd: v.n === nMax ? '#0E5049' : '#E3EAE8', bg: v.n === nMax ? '#FAFBFB' : '#fff',
        tagBg: v.n === nMax ? '#E4F2EC' : '#EDF1F0', tagFg: v.n === nMax ? '#17604A' : '#4A4A4A',
        onApercu: () => { this.setState({page: 1, zoom: 100, rot: 0});
          this.toast(`Version ${v.n} affichée dans la visionneuse — déposée le ${v.date} par ${v.par}.`); },
        onTelecharger: () => this.toast(`Téléchargement de la version ${v.n} (${v.taille}) — l'accès est journalisé.`),
        onRestaurer: () => { const nouvelle = {...v, n: nMax + 1, date: '13/08/2026', par: 'KOUAMÉ Adjoua',
            commentaire: `Restauration de la version ${v.n}.`};
          this.setState({versionsSup: [nouvelle, ...this.state.versionsSup]});
          this.toast(`Version ${v.n} restaurée — elle devient la version ${nMax + 1}, les précédentes restent consultables.`); },
      }));
      const traces = [
        {quand:'12/06 · 09:14', action:'Consultation', qui:'KOUAMÉ Adjoua (Archiviste)', ip:'10.4.12.87'},
        {quand:'11/06 · 16:32', action:'Téléchargement', qui:'BAMBA Aminata (Valideur)', ip:'10.4.12.41'},
        {quand:'02/06 · 11:07', action:'Dépôt de la version 3', qui:'YAO Serge Patrick (Archiviste)', ip:'10.4.12.19'},
        {quand:'02/06 · 11:05', action:"Modification de l'indexation — mots-clés", qui:'YAO Serge Patrick (Archiviste)', ip:'10.4.12.19'},
        {quand:'28/05 · 08:49', action:'Partage externe créé — expire le 30/06/2026', qui:'KOUAMÉ Adjoua (Archiviste)', ip:'10.4.12.87'},
        {quand:'15/05 · 14:22', action:"Tentative d'accès refusée", qui:'DIALLO Souleymane (Lecteur)', ip:'10.4.13.02'},
        {quand:'12/05 · 10:18', action:'Dépôt de la version 2', qui:'KOUAMÉ Adjoua (Archiviste)', ip:'10.4.12.87'},
        {quand:'24/04 · 09:03', action:'Import et indexation initiale', qui:'YAO Serge Patrick (Archiviste)', ip:'10.4.12.19'}
      ];
      const typesTrace = ['Toutes les actions', 'Consultation', 'Téléchargement', 'Dépôt de version', 'Modification', 'Partage', 'Accès refusé'];
      const filtreTrace = this.state.filtreTrace;
      const correspondTrace = t => {
        if (filtreTrace === 'Toutes les actions') return true;
        const a = t.action.toLowerCase();
        if (filtreTrace === 'Dépôt de version') return a.includes('dépôt de la version') || a.includes('import');
        if (filtreTrace === 'Modification') return a.includes('modification');
        if (filtreTrace === 'Partage') return a.includes('partage');
        if (filtreTrace === 'Accès refusé') return a.includes('refus');
        return a.includes(filtreTrace.toLowerCase());
      };

      const accesBase = [
        {ini:'BA', nom:'BAMBA Aminata', role:'Valideur · Direction Générale', droit:'Lecture'},
        {ini:'NK', nom:"N'GUESSAN Koffi Rodrigue", role:'Responsable · Juridique', droit:'Lecture, écriture'},
        {ini:'JU', nom:'Service Juridique', role:'Groupe · 8 membres', droit:'Lecture'}
      ];
      const acces = [...accesBase, ...this.state.accesSup]
        .filter(a => !this.state.accesRetires[a.nom])
        .map(a => ({...a,
          onRetirer: () => { const n = {...this.state.accesRetires}; n[a.nom] = true;
            this.setState({accesRetires: n});
            this.toast(`Accès de ${a.nom} retiré — la modification est journalisée.`); } }));
      const liesBase = [
        {titre:'Convention d\u2019honoraires — Cabinet N\u2019DRI & Associés', ref:'JUR-2025-00311', date:'03/11/2025', relation:'Contrat cadre'},
        {titre:'Bon de règlement n° 2026-0412', ref:'FIN-2026-00490', date:'05/05/2026', relation:'Pièce liée'},
        {titre:'PV du comité juridique du 18/04/2026', ref:'JUR-2026-00046', date:'18/04/2026', relation:'Contexte'}
      ];
      const lies = [...this.state.liesSup, ...liesBase];
      const showToast = msg => { clearTimeout(this._t); this.setState({toast:msg}); this._t = setTimeout(()=>this.setState({toast:null}), 6000); };
      const doc = this.state.brouillon || this.docInitial;
      const edition = this.state.edition;
      // Champs modifiables par un archiviste ; le reste est calculé ou hérité du référentiel.
      const CHAMPS = [
        {cle:'titre', label:'Titre', editable:true, gras:true},
        {cle:'reference', label:'Référence', editable:false, gras:true, nums:true},
        {cle:'date', label:'Date du document', editable:true, nums:true},
        {cle:'archivage', label:"Date d'archivage", editable:false, nums:true},
        {cle:'service', label:'Service émetteur', editable:true, options:['Finance','Ressources humaines','Juridique','Direction Générale']},
        {cle:'categorie', label:'Catégorie', editable:true, options:['Facture','Contrat','Courrier','Procès-verbal']},
        {cle:'auteur', label:'Auteur', editable:true},
        {cle:'montant', label:'Montant', editable:true, gras:true, nums:true},
        {cle:'conf', label:'Confidentialité', editable:true, options:['Public','Interne','Confidentiel','Secret'], pastille:true},
        {cle:'dua', label:'Durée de conservation', editable:false},
        {cle:'echeance', label:'Échéance DUA', editable:false, nums:true},
        {cle:'emplacement', label:'Emplacement physique', editable:true},
        {cle:'dossier', label:'Dossier de classement', editable:false, lien:true},
      ];
      const CONF_COULEUR = {'Public':'#4A4A4A','Interne':'#0E5049','Confidentiel':'#8A5D0E','Secret':'#B23B2E'};
      const occurrences = this.state.recherche.trim()
        ? (this.state.recherche.trim().length % 4) + 2
        : 0;

      return {
        tabs, isIndexation: tab==='Indexation', isVersions: tab==='Versions', isTracabilite: tab==='Traçabilité',
        isPartage: tab==='Partage', isLies: tab==='Documents liés',
        versions, acces, lies,
        traces: traces.filter(correspondTrace),
        typesTrace, filtreTrace,
        onFiltreTrace: e => this.setState({filtreTrace: e.target.value}),
        onExporterTraces: () => this.toast("Export de la traçabilité lancé — journal complet du document au format CSV."),

        // ---- indexation ----
        champs: CHAMPS.map(c => ({...c, valeur: doc[c.cle],
          confFg: CONF_COULEUR[doc.conf] || '#0E5049',
          onChange: e => this.majBrouillon(c.cle, e.target.value)})),
        edition,
        motsCles: doc.motsCles.map(m => ({label: m,
          onRetirer: () => this.majBrouillon('motsCles', doc.motsCles.filter(x => x !== m))})),
        motsSaisie: this.state.motsSaisie, motMotif: this.state.motMotif,
        onOuvrirMot: () => this.setState({motsSaisie:true, motMotif:''}),
        onMotMotif: e => this.setState({motMotif: e.target.value}),
        onValiderMot: e => { e.preventDefault();
          const m = this.state.motMotif.trim().toLowerCase();
          if (m && !doc.motsCles.includes(m)) this.majBrouillon('motsCles', [...doc.motsCles, m]);
          this.setState({motsSaisie:false, motMotif:''}); },
        onModifier: () => this.setState({edition:true, brouillon: {...doc}, tab:'Indexation'}),
        onAnnulerEdition: () => this.setState({edition:false, brouillon:null, motsSaisie:false}),
        onEnregistrerIndexation: () => { this.docInitial = {...doc};
          this.setState({edition:false, brouillon:null, motsSaisie:false});
          this.toast(`Indexation de ${doc.reference} enregistrée — la modification est inscrite au journal d'audit.`); },
        onCopierReference: () => this.copier(doc.reference, `Référence ${doc.reference} copiée dans le presse-papiers.`),

        // ---- en-tête ----
        titre: doc.titre,
        conf: doc.conf,
        confFg: CONF_COULEUR[doc.conf] || '#0E5049',
        ligneIdentite: `${doc.reference} · Version ${nMax} · PDF/A · ${versions[0].taille} · 6 pages · déposé le ${doc.date} par ${versions[versions.length - 1].par}`,

        // ---- actions d'en-tête ----
        onTelechargerDoc: () => this.toast(`Téléchargement de ${doc.reference} (version ${nMax}, PDF/A) — l'accès est journalisé.`),
        onPartager: () => this.setState({tab:'Partage'}),
        fileRef: this.fileRef,
        onNouvelleVersion: () => this.fileRef.current && this.fileRef.current.click(),
        onFichierVersion: e => { const f = e.target.files && e.target.files[0]; e.target.value = '';
          if (!f) return;
          const taille = f.size >= 1024*1024 ? (f.size/(1024*1024)).toFixed(1).replace('.', ',') + ' Mo'
                                             : Math.round(f.size/1024) + ' Ko';
          this.setState({tab:'Versions', versionsSup: [{n: nMax + 1, date:'13/08/2026', taille, par:'KOUAMÉ Adjoua',
            commentaire: `Dépôt de ${f.name}.`}, ...this.state.versionsSup]});
          this.toast(`Version ${nMax + 1} déposée à partir de ${f.name} — la version ${nMax} reste consultable.`); },
        onImprimer: () => this.toast('Impression demandée — un filigrane nominatif est appliqué aux documents confidentiels.'),
        recherche: this.state.recherche,
        onRecherche: e => this.setState({recherche: e.target.value}),
        occurrences,
        texteOccurrences: occurrences ? `${occurrences} occurrence${occurrences > 1 ? 's' : ''} dans le document` : '',

        // ---- partage ----
        lienRevoque: this.state.lienRevoque,
        lienPartage: this.state.lienRevoque ? 'Lien révoqué' : 'https://ged.entreprise.ci/p/8f41c2',
        onCopierLien: () => { if (this.state.lienRevoque) { this.toast('Le lien a été révoqué — générez-en un nouveau avant de le partager.'); return; }
          this.copier('https://ged.entreprise.ci/p/8f41c2', 'Lien de partage copié dans le presse-papiers.'); },
        onRevoquerLien: () => { const r = !this.state.lienRevoque; this.setState({lienRevoque: r});
          this.toast(r ? 'Lien de partage révoqué — les destinataires n\u2019y ont plus accès.'
                       : 'Nouveau lien de partage généré — valable 7 jours.'); },
        libelleLien: this.state.lienRevoque ? 'Générer un nouveau lien' : 'Révoquer le lien',
        onOuvrirAcces: () => this.setState({modal:'acces'}),
        onAccorderAcces: e => { e.preventDefault(); const f = new FormData(e.target);
          const nom = (f.get('nom')||'').toString().trim();
          const droit = (f.get('droit')||'Lecture').toString();
          if (!nom) return;
          const ini = nom.split(' ').filter(Boolean).slice(0,2).map(p => p[0]).join('').toUpperCase();
          this.setState({modal:null, accesSup: [...this.state.accesSup, {ini, nom, role:'Accès accordé manuellement', droit}]});
          this.toast(`Accès « ${droit} » accordé à ${nom} — la modification est journalisée.`); },

        // ---- documents liés ----
        onOuvrirLien: () => this.setState({modal:'lien'}),
        onRattacher: e => { e.preventDefault(); const f = new FormData(e.target);
          const ref = (f.get('ref')||'').toString().trim().toUpperCase();
          const titre = (f.get('titre')||'').toString().trim();
          const relation = (f.get('relation')||'Pièce liée').toString();
          if (!ref || !titre) return;
          this.setState({modal:null, liesSup: [{titre, ref, date:'13/08/2026', relation}, ...this.state.liesSup]});
          this.toast(`${ref} rattaché à ${doc.reference} — relation « ${relation} ».`); },

        viewerLoading, viewerReady: !viewerLoading,
        page, atFirst: page<=1, atLast: page>=6,
        prevColor: page<=1 ? '#8AA09C' : '#1C2B29', prevCursor: page<=1 ? 'not-allowed' : 'pointer',
        nextColor: page>=6 ? '#8AA09C' : '#1C2B29', nextCursor: page>=6 ? 'not-allowed' : 'pointer',
        onPrev: () => this.setState({page: Math.max(1, page-1)}),
        onNext: () => this.setState({page: Math.min(6, page+1)}),
        onPageInput: e => { const n = parseInt(e.target.value,10); if (n>=1 && n<=6) this.setState({page:n}); },
        zoomLabel: zoom + ' %', pageW: Math.round(zoom*4.6) + 'px', rotate: rot + 'deg',
        onZoomIn: () => this.setState({zoom: Math.min(200, zoom+25)}),
        onZoomOut: () => this.setState({zoom: Math.max(50, zoom-25)}),
        onFit: () => this.setState({zoom:100, rot:0}),
        onRotate: () => this.setState({rot: (rot+90)%360}),
        modal, onAskTrash: () => this.setState({modal:'corbeille'}), onCloseModal: () => this.setState({modal:null}),
        stop: e => e.stopPropagation(),
        onConfirmTrash: () => { this.setState({modal:null}); showToast(`${doc.reference} placé en corbeille — restaurable pendant 30 jours.`); },
        toast, onCloseToast: () => { clearTimeout(this._t); this.setState({toast:null}); }
      };
    }
  
  render() {
    const $ = this.renderVals();
    return (
      <>
        <div style={{flex: "1", display: "flex", flexDirection: "column", minWidth: "0"}}>
        <header style={{flexShrink: "0", background: "#fff", borderBottom: "1px solid #E3EAE8", padding: "12px 24px 0"}}>
          <nav aria-label="Fil d'Ariane" style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", marginBottom: "8px"}}>
            <Link to="/recherche" style={{textDecoration: "none", color: "#4A4A4A"}} className="ix23">
              Recherche
            </Link>
            <span style={{color: "#8AA09C"}}>/</span>
            {' '}
            <Link to="/recherche" style={{textDecoration: "none", color: "#4A4A4A"}} className="ix23">
              Juridique
            </Link>
            <span style={{color: "#8AA09C"}}>/</span>
            {' '}
            <Link to="/plan-de-classement" style={{textDecoration: "none", color: "#4A4A4A"}} className="ix23">
              Honoraires et prestations
            </Link>
            <span style={{color: "#8AA09C"}}>/</span>
            {' '}
            <span style={{fontWeight: "700", fontVariantNumeric: "tabular-nums"}}>
              JUR-2026-00049
            </span>
          </nav>
          {' '}
          <div style={{display: "flex", alignItems: "flex-start", gap: "16px", paddingBottom: "12px"}}>
            <div style={{minWidth: "0", flex: "1"}}>
              <div style={{display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "6px"}}>
                <h1 style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700", margin: "0"}}>
                  {$.titre}
                </h1>
                {' '}
                <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#E4F2EC", color: "#17604A", fontSize: "12px", fontWeight: "600"}}>
                  <span style={{width: "6px", height: "6px", borderRadius: "50%", background: "#1E7A5A"}} />
                  Validé
                </span>
                {' '}
                <span style={{display: "inline-flex", alignItems: "center", gap: "5px", height: "22px", padding: "0 8px", borderRadius: "4px", border: `1px solid ${$.confFg}`, color: $.confFg, fontSize: "12px", fontWeight: "600"}}>
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                    <rect x="2" y="5" width="8" height="6" rx="1" fill={$.confFg} />
                    <path d="M4 5V3.5a2 2 0 0 1 4 0V5" stroke={$.confFg} strokeWidth="1.4" />
                  </svg>
                  {$.conf}
                </span>
              </div>
              {' '}
              <div style={{fontSize: "13px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                {$.ligneIdentite}
              </div>
            </div>
            {' '}
            <div style={{display: "flex", gap: "8px", alignItems: "center", flexShrink: "0"}}>
              <button onClick={$.onTelechargerDoc} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer", whiteSpace: "nowrap"}} className="ix4">
                Télécharger
              </button>
              {' '}
              <button onClick={$.onPartager} style={{height: "36px", padding: "0 14px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer", whiteSpace: "nowrap"}} className="ix3">
                Partager
              </button>
              {' '}
              <button onClick={$.onNouvelleVersion} style={{height: "36px", padding: "0 14px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer", whiteSpace: "nowrap"}} className="ix3">
                Nouvelle version
              </button>
              {' '}
              <button onClick={$.onModifier} style={{height: "36px", padding: "0 14px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer", whiteSpace: "nowrap"}} className="ix3">
                Modifier
              </button>
              {' '}
              <input ref={$.fileRef} type="file" accept=".pdf,.docx,.xlsx,.jpg,.jpeg,.png,.tif,.tiff" onChange={$.onFichierVersion} style={{display: "none"}} />
              <button onClick={$.onAskTrash} aria-label="Placer en corbeille" style={{width: "36px", height: "36px", borderRadius: "6px", border: "1px solid #C9D4D2", background: "#fff", color: "#B23B2E", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center"}} className="ix24">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.2a1 1 0 0 0 1 .8h3.8a1 1 0 0 0 1-.8l.6-8.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </header>
        {' '}
        <div style={{flex: "1", display: "flex", minHeight: "0"}}>
          <section aria-label="Visionneuse" style={{flex: "1", minWidth: "0", display: "flex", flexDirection: "column", background: "#EDF1F0", borderRight: "1px solid #E3EAE8"}}>
            <div style={{height: "44px", flexShrink: "0", background: "#fff", borderBottom: "1px solid #E3EAE8", display: "flex", alignItems: "center", gap: "8px", padding: "0 16px"}}>
              <div style={{display: "flex", alignItems: "center", gap: "4px"}}>
                <button onClick={$.onPrev} disabled={$.atFirst} aria-label="Page précédente" style={{width: "28px", height: "28px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: $.prevColor, cursor: $.prevCursor, fontFamily: "inherit", fontSize: "13px"}}>
                  ‹
                </button>
                {' '}
                <input aria-label="Numéro de page" value={$.page} onChange={$.onPageInput} style={{width: "44px", height: "28px", textAlign: "center", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", fontVariantNumeric: "tabular-nums", color: "#1C2B29"}} className="ix1" />
                {' '}
                <span style={{fontSize: "13px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                  / 6
                </span>
                {' '}
                <button onClick={$.onNext} disabled={$.atLast} aria-label="Page suivante" style={{width: "28px", height: "28px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: $.nextColor, cursor: $.nextCursor, fontFamily: "inherit", fontSize: "13px"}}>
                  ›
                </button>
              </div>
              {' '}
              <div style={{width: "1px", height: "20px", background: "#E3EAE8", margin: "0 4px"}} />
              {' '}
              <button onClick={$.onZoomOut} aria-label="Réduire le zoom" style={{width: "28px", height: "28px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#1C2B29", cursor: "pointer", fontFamily: "inherit", fontSize: "14px"}} className="ix3">
                −
              </button>
              {' '}
              <span style={{fontSize: "13px", color: "#1C2B29", fontVariantNumeric: "tabular-nums", minWidth: "44px", textAlign: "center", fontWeight: "600"}}>
                {$.zoomLabel}
              </span>
              {' '}
              <button onClick={$.onZoomIn} aria-label="Augmenter le zoom" style={{width: "28px", height: "28px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#1C2B29", cursor: "pointer", fontFamily: "inherit", fontSize: "14px"}} className="ix3">
                +
              </button>
              {' '}
              <button onClick={$.onFit} style={{height: "28px", padding: "0 10px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#1C2B29", cursor: "pointer", fontFamily: "inherit", fontSize: "13px"}} className="ix3">
                Ajuster
              </button>
              {' '}
              <div style={{width: "1px", height: "20px", background: "#E3EAE8", margin: "0 4px"}} />
              {' '}
              <button onClick={$.onRotate} aria-label="Pivoter de 90 degrés" style={{width: "28px", height: "28px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#1C2B29", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center"}} className="ix3">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M13 6A5.5 5.5 0 1 0 13 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M13 3v3h-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {' '}
              <button onClick={$.onImprimer} aria-label="Imprimer" style={{width: "28px", height: "28px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#1C2B29", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center"}} className="ix3">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M4.5 6V2.5h7V6" stroke="currentColor" strokeWidth="1.4" />
                  <rect x="2" y="6" width="12" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                  <rect x="4.5" y="10" width="7" height="3.5" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
              {' '}
              <div style={{flex: "1"}} />
              {' '}
              <div style={{position: "relative"}}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{position: "absolute", left: "8px", top: "7px"}}>
                  <circle cx="7" cy="7" r="4.5" stroke="#6B7E7B" strokeWidth="1.4" />
                  <path d="M10.5 10.5L14 14" stroke="#6B7E7B" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
                {' '}
                <input aria-label="Rechercher dans le document" placeholder="Rechercher dans le document" value={$.recherche} onChange={$.onRecherche} style={{width: "220px", height: "28px", padding: "0 10px 0 28px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29"}} className="ix1" />
              {$.texteOccurrences ? (
                <span style={{fontSize: "12px", color: "#0E5049", fontWeight: "600", whiteSpace: "nowrap"}}>
                  {$.texteOccurrences}
                </span>
              ) : null}
              </div>
            </div>
            {' '}
            <div style={{flex: "1", overflow: "auto", padding: "20px", display: "flex", justifyContent: "center", alignItems: "flex-start"}}>
              {$.viewerLoading ? (
                <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", paddingTop: "120px"}}>
                  <div style={{width: "24px", height: "24px", border: "3px solid #C9D4D2", borderTopColor: "#0E5049", borderRadius: "50%", animation: "f-spin .8s linear infinite"}} />
                  {' '}
                  <div style={{fontSize: "13px", fontWeight: "600", color: "#4A4A4A"}}>
                    {"Préparation de l'aperçu…"}
                  </div>
                </div>
              ) : null}
              {' '}
              {$.viewerReady ? (
                <div style={{width: $.pageW, background: "#fff", boxShadow: "0 4px 16px rgba(28,43,41,.16)", transform: `rotate(${$.rotate})`, transformOrigin: "top center", position: "relative"}}>
                  <div style={{aspectRatio: "1/1.414", background: "repeating-linear-gradient(0deg,#FFFFFF,#FFFFFF 22px,#F4F7F6 22px,#F4F7F6 23px)", padding: "48px 44px", boxSizing: "border-box"}}>
                    <div style={{fontFamily: "monospace", fontSize: "11px", color: "#6B7E7B", textAlign: "center", marginTop: "34%"}}>
                      {"page "}{$.page}{" sur 6 — aperçu du PDF"}
                    </div>
                  </div>
                  {' '}
                  <div style={{position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", overflow: "hidden"}}>
                    <div style={{transform: "rotate(-32deg)", fontSize: "16px", fontWeight: "700", letterSpacing: ".12em", color: "rgba(178,59,46,.14)", whiteSpace: "nowrap", textAlign: "center", lineHeight: "28px"}}>
                      KOUAMÉ ADJOUA · 12/06/2026
                      <br />
                      DOCUMENT CONFIDENTIEL
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
            {' '}
            <div style={{height: "34px", flexShrink: "0", background: "#fff", borderTop: "1px solid #E3EAE8", display: "flex", alignItems: "center", padding: "0 16px", gap: "12px"}}>
              <div style={{fontSize: "12px", color: "#4A4A4A"}}>
                Filigrane dynamique appliqué aux documents confidentiels.
              </div>
              {' '}
              <div style={{flex: "1"}} />
              {' '}
              <div style={{fontSize: "12px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                Empreinte SHA-256 : 9f2c…a41d · vérifiée le 01/06/2026
              </div>
            </div>
          </section>
          {' '}
          <aside aria-label="Métadonnées" style={{width: "464px", flexShrink: "0", background: "#fff", display: "flex", flexDirection: "column", minHeight: "0"}}>
            <div role="tablist" aria-label="Panneaux de métadonnées" style={{display: "flex", gap: "2px", borderBottom: "1px solid #C9D4D2", padding: "0 10px", flexShrink: "0", overflowX: "auto", flexWrap: "nowrap"}}>
              {$.tabs.map((t, tIdx) => (
                <button key={tIdx} role="tab" aria-selected={t.selected} onClick={t.onClick} style={{padding: "10px 10px", border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: t.weight, color: t.color, borderBottom: `2px solid ${t.bar}`, marginBottom: "-1px", cursor: "pointer", whiteSpace: "nowrap"}} className="ix25">
                  {t.label}
                </button>
              ))}
            </div>
            {' '}
            <div className="gd-contenu" style={{flex: "1", overflowY: "auto", padding: "16px 20px 24px"}}>
              {$.isIndexation ? (
                <div style={{display: "flex", flexDirection: "column", gap: "0"}}>
                  <div style={{display: "grid", gridTemplateColumns: "150px 1fr", gap: "10px 12px", fontSize: "13px", alignItems: "baseline"}}>
                    {$.champs.map((c, cIdx) => (
                      <React.Fragment key={cIdx}>
                        <div style={{color: "#4A4A4A", fontWeight: "600"}}>{c.label}</div>
                        <div style={{fontWeight: c.gras ? "600" : "400", fontVariantNumeric: c.nums ? "tabular-nums" : "normal"}}>
                          {$.edition && c.editable ? (
                            c.options ? (
                              <select value={c.valeur} onChange={c.onChange} aria-label={c.label}
                                style={{width: "100%", boxSizing: "border-box", height: "32px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#1C2B29"}} className="ix1">
                                {c.options.map((o, oIdx) => (<option key={oIdx}>{o}</option>))}
                              </select>
                            ) : (
                              <input value={c.valeur} onChange={c.onChange} aria-label={c.label}
                                style={{width: "100%", boxSizing: "border-box", height: "32px", padding: "0 10px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29"}} className="ix1" />
                            )
                          ) : c.pastille ? (
                            <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 8px", borderRadius: "4px", border: `1px solid ${c.confFg}`, color: c.confFg, fontSize: "12px", fontWeight: "600"}}>
                              {c.valeur}
                            </span>
                          ) : c.lien ? (
                            <Link to="/plan-de-classement" style={{textDecoration: "none", fontWeight: "600"}}>
                              {c.valeur}
                            </Link>
                          ) : c.valeur}
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  {' '}
                  <div style={{borderTop: "1px solid #E3EAE8", marginTop: "16px", paddingTop: "14px"}}>
                    <div style={{fontSize: "12px", fontWeight: "700", letterSpacing: ".04em", textTransform: "uppercase", color: "#4A4A4A", marginBottom: "10px"}}>
                      Mots-clés
                    </div>
                    {' '}
                    <div style={{display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center"}}>
                      {$.motsCles.map((m, mIdx) => (
                        <span key={mIdx} style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "26px", padding: $.edition ? "0 4px 0 10px" : "0 10px", borderRadius: "13px", background: "#E7F0EE", color: "#0E5049", fontSize: "13px", fontWeight: "600"}}>
                          {m.label}
                          {$.edition ? (
                            <button onClick={m.onRetirer} aria-label={`Retirer ${m.label}`} style={{width: "18px", height: "18px", border: "none", borderRadius: "50%", background: "transparent", color: "#0E5049", cursor: "pointer", fontSize: "13px", lineHeight: "1", padding: "0"}} className="ix13">
                              ×
                            </button>
                          ) : null}
                        </span>
                      ))}
                      {$.edition ? ($.motsSaisie ? (
                        <form onSubmit={$.onValiderMot} style={{display: "inline-flex"}}>
                          <input autoFocus value={$.motMotif} onChange={$.onMotMotif} onBlur={$.onValiderMot} aria-label="Nouveau mot-clé" placeholder="mot-clé puis Entrée"
                            style={{height: "26px", padding: "0 10px", borderRadius: "13px", border: "1px solid #0E5049", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29", width: "170px"}} />
                        </form>
                      ) : (
                        <button onClick={$.onOuvrirMot} style={{display: "inline-flex", alignItems: "center", height: "26px", padding: "0 10px", borderRadius: "13px", border: "1px dashed #C9D4D2", background: "#fff", color: "#4A4A4A", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix21">
                          + Ajouter
                        </button>
                      )) : null}
                    </div>
                  </div>
                  {' '}
                  <div style={{borderTop: "1px solid #E3EAE8", marginTop: "16px", paddingTop: "14px", display: "flex", gap: "8px"}}>
                    {$.edition ? (
                      <>
                        <button onClick={$.onEnregistrerIndexation} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix5">
                          Enregistrer les modifications
                        </button>
                        {' '}
                        <button onClick={$.onAnnulerEdition} style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                          Annuler
                        </button>
                      </>
                    ) : (
                      <>
                        <button onClick={$.onModifier} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                          {"Modifier l'indexation"}
                        </button>
                        {' '}
                        <button onClick={$.onCopierReference} style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                          Copier la référence
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ) : null}
              {' '}
              {$.isVersions ? (
                <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                  {$.versions.map((v, vIdx) => (
                    <div key={vIdx} style={{border: `1px solid ${v.bd}`, background: v.bg, borderRadius: "8px", padding: "12px 14px"}}>
                      <div style={{display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px"}}>
                        <div style={{fontSize: "13px", fontWeight: "700"}}>{"Version "}{v.n}</div>
                        {' '}
                        <span style={{display: "inline-flex", alignItems: "center", height: "20px", padding: "0 7px", borderRadius: "4px", background: v.tagBg, color: v.tagFg, fontSize: "11px", fontWeight: "700"}}>
                          {v.tag}
                        </span>
                        {' '}
                        <div style={{flex: "1"}} />
                        {' '}
                        <div style={{fontSize: "12px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                          {v.date}{" · "}{v.taille}
                        </div>
                      </div>
                      {' '}
                      <div style={{fontSize: "13px", color: "#1C2B29", marginBottom: "6px"}}>
                        {v.commentaire}
                      </div>
                      {' '}
                      <div style={{display: "flex", alignItems: "center", gap: "10px"}}>
                        <div style={{fontSize: "12px", color: "#4A4A4A", flex: "1"}}>
                          {"Déposée par "}{v.par}
                        </div>
                        {' '}
                        <button onClick={v.onApercu} style={{height: "26px", padding: "0 10px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "12px", fontWeight: "600", cursor: "pointer"}} className="ix19">
                          Aperçu
                        </button>
                        {' '}
                        <button onClick={v.onTelecharger} style={{height: "26px", padding: "0 10px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "12px", fontWeight: "600", cursor: "pointer"}} className="ix19">
                          Télécharger
                        </button>
                        {' '}
                        {v.restorable ? (
                          <button onClick={v.onRestaurer} style={{height: "26px", padding: "0 10px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "12px", fontWeight: "600", cursor: "pointer"}} className="ix19">
                            Restaurer
                          </button>
                        ) : null}
                      </div>
                    </div>
                  ))}
                  {' '}
                  <div style={{fontSize: "12px", color: "#4A4A4A", lineHeight: "18px", borderTop: "1px solid #E3EAE8", paddingTop: "12px"}}>
                    {"Le fichier d'une version publiée ne peut pas être modifié. Toute évolution passe par le dépôt d'une nouvelle version, avec commentaire obligatoire."}
                  </div>
                </div>
              ) : null}
              {' '}
              {$.isTracabilite ? (
                <>
                <div style={{display: "flex", gap: "8px", marginBottom: "14px"}}>
                  <select aria-label="Filtrer par type d'action" value={$.filtreTrace} onChange={$.onFiltreTrace} style={{flex: "1", height: "32px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#1C2B29"}} className="ix1">
                    {$.typesTrace.map((t, tIdx) => (<option key={tIdx}>{t}</option>))}
                  </select>
                  {' '}
                  <button onClick={$.onExporterTraces} style={{height: "32px", padding: "0 12px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                    Exporter
                  </button>
                </div>
                {' '}
                <div style={{display: "flex", flexDirection: "column"}}>
                  {$.traces.length === 0 ? (
                    <div style={{padding: "24px 0", textAlign: "center", fontSize: "13px", color: "#4A4A4A"}}>
                      Aucune entrée pour ce type d’action sur ce document.
                    </div>
                  ) : null}
                  {$.traces.map((t, tIdx) => (
                    <div key={tIdx} style={{display: "grid", gridTemplateColumns: "112px 1fr", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E3EAE8", fontSize: "13px", alignItems: "baseline"}}>
                      <div style={{color: "#4A4A4A", fontVariantNumeric: "tabular-nums", fontSize: "12px"}}>
                        {t.quand}
                      </div>
                      {' '}
                      <div>
                        <div style={{fontWeight: "600"}}>{t.action}</div>
                        {' '}
                        <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "2px"}}>
                          {t.qui}{" · "}{t.ip}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {' '}
                <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "12px"}}>
                  Journal en écriture seule, conservé 24 mois. 148 entrées au total pour ce document.
                </div>
                </>
              ) : null}
              {' '}
              {$.isPartage ? (
                <>
                <div style={{fontSize: "12px", fontWeight: "700", letterSpacing: ".04em", textTransform: "uppercase", color: "#4A4A4A", marginBottom: "10px"}}>
                  Accès accordés
                </div>
                {' '}
                <div style={{display: "flex", flexDirection: "column", gap: "2px", marginBottom: "20px"}}>
                  {$.acces.map((a, aIdx) => (
                    <div key={aIdx} style={{display: "flex", alignItems: "center", gap: "10px", padding: "9px 0", borderBottom: "1px solid #E3EAE8"}}>
                      <div style={{width: "32px", height: "32px", borderRadius: "50%", background: "#E7F0EE", color: "#0E5049", fontSize: "12px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0"}}>
                        {a.ini}
                      </div>
                      {' '}
                      <div style={{flex: "1", minWidth: "0"}}>
                        <div style={{fontSize: "13px", fontWeight: "600", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                          {a.nom}
                        </div>
                        <div style={{fontSize: "12px", color: "#4A4A4A"}}>{a.role}</div>
                      </div>
                      {' '}
                      <div style={{fontSize: "12px", color: "#4A4A4A"}}>{a.droit}</div>
                      {' '}
                      <button onClick={a.onRetirer} aria-label={`Retirer l'accès de ${a.nom}`} style={{width: "26px", height: "26px", border: "none", borderRadius: "6px", background: "transparent", color: "#B23B2E", cursor: "pointer", fontSize: "15px"}} className="ix14">
                        ×
                      </button>
                    </div>
                  ))}
                </div>
                {' '}
                <button onClick={$.onOuvrirAcces} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer", marginBottom: "24px"}} className="ix3">
                  Accorder un accès
                </button>
                {' '}
                <div style={{borderTop: "1px solid #E3EAE8", paddingTop: "16px"}}>
                  <div style={{fontSize: "12px", fontWeight: "700", letterSpacing: ".04em", textTransform: "uppercase", color: "#4A4A4A", marginBottom: "10px"}}>
                    Lien de partage externe
                  </div>
                  {' '}
                  <div style={{background: "#FAFBFB", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "12px"}}>
                    <div style={{display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px"}}>
                      <input readOnly={true} value={$.lienPartage} aria-label="Lien de partage externe" style={{flex: "1", height: "32px", padding: "0 10px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#4A4A4A"}} />
                      {' '}
                      <button onClick={$.onCopierLien} style={{height: "32px", padding: "0 12px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                        Copier
                      </button>
                    </div>
                    {' '}
                    <div style={{fontSize: "12px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                      {$.lienRevoque ? 'Lien désactivé — les destinataires reçoivent une page d’erreur.' : 'Protégé par mot de passe · expire le 30/06/2026 · 4 consultations'}
                    </div>
                    {' '}
                    <button onClick={$.onRevoquerLien} style={{height: "28px", padding: "0 10px", marginTop: "8px", borderRadius: "6px", border: `1px solid ${$.lienRevoque ? '#0E5049' : '#B23B2E'}`, background: "#fff", color: $.lienRevoque ? '#0E5049' : '#B23B2E', fontFamily: "inherit", fontSize: "12px", fontWeight: "600", cursor: "pointer"}} className={$.lienRevoque ? 'ix3' : 'ix14'}>
                      {$.libelleLien}
                    </button>
                  </div>
                </div>
                </>
              ) : null}
              {' '}
              {$.isLies ? (
                <>
                <div style={{display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px"}}>
                  {$.lies.map((l, lIdx) => (
                    <a key={lIdx} href="#" style={{display: "flex", alignItems: "center", gap: "12px", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "12px", textDecoration: "none", color: "inherit"}} className="ix26">
                      <div style={{width: "32px", height: "40px", background: "repeating-linear-gradient(45deg,#F1F5F4,#F1F5F4 4px,#E9EFEE 4px,#E9EFEE 8px)", border: "1px solid #E3EAE8", borderRadius: "3px", flexShrink: "0"}} />
                      {' '}
                      <div style={{flex: "1", minWidth: "0"}}>
                        <div style={{fontSize: "13px", fontWeight: "600", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                          {l.titre}
                        </div>
                        {' '}
                        <div style={{fontSize: "12px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums", marginTop: "2px"}}>
                          {l.ref}{" · "}{l.date}
                        </div>
                      </div>
                      {' '}
                      <span style={{fontSize: "12px", color: "#4A4A4A", whiteSpace: "nowrap"}}>
                        {l.relation}
                      </span>
                    </a>
                  ))}
                </div>
                {' '}
                <button onClick={$.onOuvrirLien} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                  Rattacher un document
                </button>
                </>
              ) : null}
            </div>
          </aside>
        </div>
      </div>
        {$.modal === 'acces' ? (
        <div onClick={$.onCloseModal} style={{position: "fixed", inset: "0", background: "rgba(28,43,41,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: "40"}}>
          <div role="dialog" aria-modal="true" aria-label="Accorder un accès" onClick={$.stop} style={{width: "440px", background: "#fff", borderRadius: "8px", boxShadow: "0 8px 24px rgba(28,43,41,.24)"}}>
            <form onSubmit={$.onAccorderAcces}>
              <div style={{padding: "20px 24px 0"}}>
                <div style={{fontSize: "16px", fontWeight: "700", marginBottom: "4px"}}>Accorder un accès</div>
                <p style={{fontSize: "13px", lineHeight: "19px", color: "#4A4A4A", margin: "0 0 16px"}}>
                  {"L'accès s'ajoute aux droits hérités du dossier de classement. L'attribution est journalisée."}
                </p>
                <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
                  <div>
                    <label htmlFor="fd-acces-nom" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                      Utilisateur ou groupe <span style={{color: "#B23B2E"}}>*</span>
                    </label>
                    <input id="fd-acces-nom" name="nom" required placeholder="ex. TRAORÉ Ibrahim ou Service Finance" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", color: "#1C2B29"}} className="ix1" />
                  </div>
                  <div>
                    <label htmlFor="fd-acces-droit" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>Droit accordé</label>
                    <select id="fd-acces-droit" name="droit" defaultValue="Lecture" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", background: "#fff", color: "#1C2B29"}} className="ix1">
                      <option>Lecture</option>
                      <option>Lecture, écriture</option>
                      <option>Lecture, écriture, partage</option>
                    </select>
                  </div>
                </div>
              </div>
              <div style={{display: "flex", justifyContent: "flex-end", gap: "8px", padding: "16px 24px", borderTop: "1px solid #E3EAE8", marginTop: "20px"}}>
                <button type="button" onClick={$.onCloseModal} style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                  Annuler
                </button>
                <button type="submit" style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix5">
                  Accorder
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
        {$.modal === 'lien' ? (
        <div onClick={$.onCloseModal} style={{position: "fixed", inset: "0", background: "rgba(28,43,41,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: "40"}}>
          <div role="dialog" aria-modal="true" aria-label="Rattacher un document" onClick={$.stop} style={{width: "460px", background: "#fff", borderRadius: "8px", boxShadow: "0 8px 24px rgba(28,43,41,.24)"}}>
            <form onSubmit={$.onRattacher}>
              <div style={{padding: "20px 24px 0"}}>
                <div style={{fontSize: "16px", fontWeight: "700", marginBottom: "4px"}}>Rattacher un document</div>
                <p style={{fontSize: "13px", lineHeight: "19px", color: "#4A4A4A", margin: "0 0 16px"}}>
                  {"La relation est réciproque : le document cible affichera également ce rattachement."}
                </p>
                <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
                  <div>
                    <label htmlFor="fd-lien-ref" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                      Référence <span style={{color: "#B23B2E"}}>*</span>
                    </label>
                    <input id="fd-lien-ref" name="ref" required placeholder="ex. FIN-2026-00516" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", fontVariantNumeric: "tabular-nums", color: "#1C2B29"}} className="ix1" />
                  </div>
                  <div>
                    <label htmlFor="fd-lien-titre" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                      Titre <span style={{color: "#B23B2E"}}>*</span>
                    </label>
                    <input id="fd-lien-titre" name="titre" required placeholder="ex. Facture TOTAL CI — juin 2026" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", color: "#1C2B29"}} className="ix1" />
                  </div>
                  <div>
                    <label htmlFor="fd-lien-rel" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>Nature de la relation</label>
                    <select id="fd-lien-rel" name="relation" defaultValue="Pièce liée" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", background: "#fff", color: "#1C2B29"}} className="ix1">
                      <option>Pièce liée</option>
                      <option>Contrat cadre</option>
                      <option>Avenant</option>
                      <option>Contexte</option>
                      <option>Annule et remplace</option>
                    </select>
                  </div>
                </div>
              </div>
              <div style={{display: "flex", justifyContent: "flex-end", gap: "8px", padding: "16px 24px", borderTop: "1px solid #E3EAE8", marginTop: "20px"}}>
                <button type="button" onClick={$.onCloseModal} style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                  Annuler
                </button>
                <button type="submit" style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix5">
                  Rattacher
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
        {$.modal === 'corbeille' ? (
        <div onClick={$.onCloseModal} style={{position: "fixed", inset: "0", background: "rgba(28,43,41,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: "40"}}>
          <div role="dialog" aria-modal="true" aria-label="Confirmation de mise en corbeille" onClick={$.stop} style={{width: "460px", background: "#fff", borderRadius: "8px", boxShadow: "0 8px 24px rgba(28,43,41,.24)"}}>
            <div style={{padding: "20px 24px 0"}}>
              <div style={{fontSize: "16px", fontWeight: "700", marginBottom: "8px"}}>
                Placer ce document en corbeille ?
              </div>
              {' '}
              <p style={{fontSize: "13px", lineHeight: "19px", color: "#4A4A4A", margin: "0 0 14px"}}>
                {"JUR-2026-00049 restera restaurable pendant 30 jours. Sa durée de conservation n'étant pas échue (échéance 22/04/2036), la suppression définitive restera impossible. Cette action sera journalisée."}
              </p>
              {' '}
              <label htmlFor="motif" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                {"Motif "}
                <span style={{color: "#C4472B"}}>*</span>
              </label>
              {' '}
              <input id="motif" placeholder="Ex. : doublon du document JUR-2026-00047" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", marginBottom: "4px"}} className="ix1" />
            </div>
            {' '}
            <div style={{display: "flex", justifyContent: "flex-end", gap: "8px", padding: "16px 24px", borderTop: "1px solid #E3EAE8", marginTop: "12px"}}>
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

export default function FicheDocument(props) {
  return <FicheDocumentInner {...props} />
}
