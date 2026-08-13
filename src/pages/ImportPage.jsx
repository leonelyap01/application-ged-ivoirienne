import React from 'react'
import { Link } from 'react-router-dom'

class ImportPageInner extends React.Component {

    state = { mode:null, doublon:true, vide:null, modal:false, toast:null,
      ajoutes:[], retires:{}, dragOver:false, suspendu:false,
      form: null, seqRef: 518, saisieMotCle:false, nouveauMotCle:'', deduireTitre:true,
      etape:'commune', lignes:null };
    // Durée de conservation héritée de la catégorie (référentiel Administration).
    DUA_PAR_CATEGORIE = {'Facture':'10 ans','Contrat':'30 ans','Courrier':'5 ans','Procès-verbal':'30 ans'};
    PREFIXE_SERVICE = {'Finance':'FIN','Ressources humaines':'RH','Juridique':'JUR','Direction Générale':'DG'};
    formInitial(estLot){
      return { titre: estLot ? '' : 'Facture CIE n° 448921 — mai 2026', date:'10/06/2026',
        service:'Finance', categorie:'Facture', conf:'Interne', dua:'10 ans',
        dossier:'Finance / Factures fournisseurs / Exercice 2026',
        motsCles:['exercice 2026','carburant'] };
    }
    titreDepuisNom(nom){
      return String(nom).replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
    }
    majLigne(id, champ, valeur){
      this.setState({lignes: (this.state.lignes || []).map(l => l.id === id ? {...l, [champ]: valeur} : l)});
    }
    majForm(champ, valeur){
      const f = {...(this.state.form || this.formInitial(false)), [champ]: valeur};
      // La catégorie pilote la durée de conservation, comme dans le référentiel.
      if (champ === 'categorie') f.dua = this.DUA_PAR_CATEGORIE[valeur] || f.dua;
      this.setState({form: f});
    }
    fileRef = React.createRef();
    _seq = 0;
    // Formats acceptés et taille maximale, alignés sur le libellé de la zone de dépôt.
    EXT_OK = ['PDF','DOCX','XLSX','JPG','JPEG','PNG','TIF','TIFF','ZIP'];
    TAILLE_MAX = 100 * 1024 * 1024;

    componentWillUnmount(){ clearTimeout(this._t); clearInterval(this._up); }

    formatTaille(o){
      if (o >= 1024 * 1024) return (o / (1024 * 1024)).toFixed(1).replace('.', ',') + ' Mo';
      if (o >= 1024) return Math.round(o / 1024) + ' Ko';
      return o + ' o';
    }

    ajouterFichiers(liste){
      const fichiers = Array.from(liste || []);
      if (!fichiers.length) return;
      let refuses = 0;
      const nouveaux = fichiers.map(f => {
        const ext = (f.name.split('.').pop() || '').toUpperCase();
        const extOk = this.EXT_OK.includes(ext);
        const tailleOk = f.size <= this.TAILLE_MAX;
        if (!extOk || !tailleOk) refuses++;
        return {
          id: 'u' + (++this._seq),
          nom: f.name,
          taille: this.formatTaille(f.size),
          octets: f.size,
          ext: extOk ? (ext === 'JPEG' ? 'JPG' : ext === 'TIF' ? 'TIFF' : ext) : (ext.slice(0, 4) || '?'),
          progression: extOk && tailleOk ? 0 : 100,
          kind: !extOk ? 'err' : !tailleOk ? 'err' : 'run',
          erreur: !extOk ? 'Format non accepté' : !tailleOk ? 'Fichier trop volumineux' : null,
        };
      });
      this.setState({ajoutes: [...nouveaux, ...this.state.ajoutes], vide: false});
      const n = nouveaux.length - refuses;
      if (n > 0) this.demarrerTransfert();
      const msg = refuses
        ? `${n} fichier${n > 1 ? 's' : ''} ajouté${n > 1 ? 's' : ''} · ${refuses} refusé${refuses > 1 ? 's' : ''} (format non accepté ou taille supérieure à 100 Mo).`
        : `${n} fichier${n > 1 ? 's' : ''} ajouté${n > 1 ? 's' : ''} à la file d'attente.`;
      this.toast(msg);
    }

    demarrerTransfert(){
      clearInterval(this._up);
      // Simulation de progression du transfert, en attendant le branchement sur l'API.
      this._up = setInterval(() => {
        if (this.state.suspendu) return;
        const encours = this.state.ajoutes.some(f => f.kind === 'run' && f.progression < 100);
        if (!encours) { clearInterval(this._up); return; }
        this.setState({ajoutes: this.state.ajoutes.map(f => {
          if (f.kind !== 'run' || f.progression >= 100) return f;
          const p = Math.min(100, f.progression + 12 + Math.round(Math.random() * 18));
          return {...f, progression: p, kind: p >= 100 ? 'ok' : 'run'};
        })});
      }, 320);
    }

    toast(msg){ clearTimeout(this._t); this.setState({toast: msg});
      this._t = setTimeout(() => this.setState({toast: null}), 6000); }
    renderVals(){
      const NB = '\u202F';
      const mode = this.state.mode ?? (this.props.mode ?? 'unitaire');
      const estLot = mode === 'lot';
      const vide = this.state.vide ?? ((this.props.file ?? 'active') === 'vide');
      const doublon = this.state.doublon && !vide;
      const showToast = msg => { clearTimeout(this._t); this.setState({toast:msg}); this._t = setTimeout(()=>this.setState({toast:null}), 6000); };
      const src = [
        {nom:'Facture_TOTAL_juin2026.pdf', taille:'2,4 Mo', ext:'PDF', pct:'100%', etat:'Doublon détecté', kind:'dup'},
        {nom:'Facture_CIE_mai2026.pdf', taille:'1,8 Mo', ext:'PDF', pct:'100%', etat:'Transféré', kind:'ok'},
        {nom:'Bon_commande_2026_0884.pdf', taille:'640 Ko', ext:'PDF', pct:'100%', etat:'Transféré', kind:'ok'},
        {nom:'Releve_bancaire_SGBCI_T2.xlsx', taille:'12,4 Mo', ext:'XLSX', pct:'64%', etat:'64 % · 3,1 Mo/s', kind:'run'},
        {nom:'Scan_courrier_ARTCI.tiff', taille:'118 Mo', ext:'TIFF', pct:'100%', etat:'Fichier trop volumineux', kind:'err'},
        {nom:'Contrat_maintenance_2026.docx', taille:'880 Ko', ext:'DOCX', pct:'0%', etat:'En attente', kind:'wait'}
      ];
      const style = {
        dup:{barre:'#E2674C', etatFg:'#C4472B', bg:'#FCEDE9'},
        ok:{barre:'#1E7A5A', etatFg:'#17604A', bg:'#fff'},
        run:{barre:'#0E5049', etatFg:'#0E5049', bg:'#fff'},
        err:{barre:'#B23B2E', etatFg:'#B23B2E', bg:'#fff'},
        wait:{barre:'#C9D4D2', etatFg:'#4A4A4A', bg:'#fff'}
      };
      const ajoutes = this.state.ajoutes.map(f => ({
        nom: f.nom, taille: f.taille, ext: f.ext, id: f.id,
        pct: f.kind === 'err' ? '100%' : f.progression + '%',
        kind: f.kind,
        etat: f.erreur ? f.erreur
          : f.kind === 'ok' ? 'Transféré'
          : this.state.suspendu ? 'Suspendu'
          : `${f.progression} % · 2,8 Mo/s`,
      }));
      const base = vide ? [] : src;
      const tous = [...ajoutes, ...base].filter(f => !this.state.retires[f.id ?? f.nom]);
      const fichiers = tous.map(f => ({...f, ...style[f.kind],
        vignette: f.kind === 'err' ? '#F9E9E6' : '#F1F5F4',
        etat: (f.kind === 'dup' && !doublon) ? 'Rattaché en version 2' : f.etat,
        onRetirer: () => { const n = {...this.state.retires}; n[f.id ?? f.nom] = true; this.setState({retires:n}); } }));
      const nb = k => fichiers.filter(f => f.kind === k).length;
      const enCoursTransfert = fichiers.some(f => f.kind === 'run');
      const resume = [
        `${fichiers.length} fichier${fichiers.length > 1 ? 's' : ''}`,
        nb('ok') ? `${nb('ok')} transféré${nb('ok') > 1 ? 's' : ''}` : null,
        nb('run') ? `${nb('run')} en cours` : null,
        nb('err') ? `${nb('err')} en erreur` : null,
        nb('wait') ? `${nb('wait')} en attente` : null,
        nb('dup') ? `${nb('dup')} doublon` : null,
      ].filter(Boolean).join(' · ');
      const form = this.state.form || this.formInitial(estLot);
      const prefixe = this.PREFIXE_SERVICE[form.service] || 'FIN';
      const reference = `${prefixe}-2026-${String(this.state.seqRef).padStart(5, '0')}`;
      // Le lot porte sur les fichiers effectivement transférés de la file d'attente.
      const duLot = fichiers.filter(f => f.kind === 'ok');
      const nLot = duLot.length;
      const nomFiche = estLot
        ? `${nLot} fichier${nLot > 1 ? 's' : ''} sélectionné${nLot > 1 ? 's' : ''}`
        : (duLot[0] || {}).nom || 'aucun fichier transféré';
      const OBLIGATOIRES = [['titre','Titre'],['date','Date du document'],['service','Service émetteur'],
        ['categorie','Catégorie'],['conf','Confidentialité'],['dua','Durée de conservation'],['dossier','Dossier de classement']];
      const manquants = OBLIGATOIRES
        .filter(([k]) => !(estLot && k === 'titre' && this.state.deduireTitre))
        .filter(([k]) => !String(form[k] || '').trim()).map(([, l]) => l);
      const bloque = doublon || manquants.length > 0 || (estLot && nLot === 0);
      const lignes = this.state.lignes || [];
      const ligneOk = l => l.titre.trim() && /^\d{2}\/\d{2}\/\d{4}$/.test(l.date.trim());
      const incompletes = lignes.filter(l => !ligneOk(l)).length;

      return {
        estLot,
        onModeUnitaire: () => this.setState({mode:'unitaire'}), onModeLot: () => this.setState({mode:'lot'}),
        uBd: !estLot ? '#0E5049' : '#C9D4D2', uBg: !estLot ? '#0E5049' : '#fff', uFg: !estLot ? '#fff' : '#1C2B29',
        lBd: estLot ? '#0E5049' : '#C9D4D2', lBg: estLot ? '#0E5049' : '#fff', lFg: estLot ? '#fff' : '#1C2B29',
        headerSub: estLot
          ? "Indexation commune appliquée au lot, ajustable fiche par fiche ensuite."
          : "Déposez un fichier, complétez la fiche d'indexation, enregistrez.",
        dropBd: this.state.dragOver ? '#0E5049' : '#C9D4D2',
        dropBg: this.state.dragOver ? '#E7F0EE' : '#FAFBFB',
        fileRef: this.fileRef,
        onParcourir: () => this.fileRef.current && this.fileRef.current.click(),
        onFileInput: e => { this.ajouterFichiers(e.target.files); e.target.value = ''; },
        onDragOver: e => { e.preventDefault(); if (!this.state.dragOver) this.setState({dragOver:true}); },
        onDragLeave: e => { e.preventDefault(); this.setState({dragOver:false}); },
        onDrop: e => { e.preventDefault(); this.setState({dragOver:false});
          this.ajouterFichiers(e.dataTransfer && e.dataTransfer.files); },
        onScanner: () => { const n = this._seq + 1;
          this.ajouterFichiers([{name: `Scan_reseau_${String(n).padStart(4,'0')}.pdf`, size: 1.6 * 1024 * 1024}]);
          this.toast('Numérisation récupérée depuis le scanner réseau (Plateau — Ricoh IM 4000).'); },
        onRepertoire: () => showToast("Répertoire surveillé : \\\\srv-ged\\depot_auto — analysé toutes les 5 minutes, aucun nouveau fichier depuis 08:05."),
        hasDoublon: doublon,
        onRattacher: () => { this.setState({doublon:false}); showToast('Fichier rattaché à FIN-2026-00508 en version 2 — la version précédente reste consultable.'); },
        onImporterQuandMeme: () => { this.setState({doublon:false}); showToast('Import forcé — le doublon est conservé comme document distinct et signalé dans le journal d\u2019audit.'); },
        onRetirerDoublon: () => { const n = {...this.state.retires}; n['Facture_TOTAL_juin2026.pdf'] = true;
          this.setState({doublon:false, retires:n}); showToast('Fichier retiré de la file — aucun document créé.'); },
        fichiers, fileVide: fichiers.length === 0, fileActive: enCoursTransfert && !this.state.suspendu,
        fileSummary: resume,
        transfertTexte: `Transfert en cours — 136${NB}Mo sur 218${NB}Mo`,
        suspendu: this.state.suspendu,
        libelleSuspendre: this.state.suspendu ? 'Tout reprendre' : 'Tout suspendre',
        onSuspendre: () => { const s = !this.state.suspendu; this.setState({suspendu:s});
          if (!s) this.demarrerTransfert();
          showToast(s ? 'Transferts suspendus — reprise possible à tout moment.' : 'Transferts repris.'); },
        onViderFile: () => this.setState({modal:true}),
        texteVider: `Les ${fichiers.length} fichier${fichiers.length > 1 ? 's' : ''} de la file seront retirés et leur transfert interrompu. Les documents déjà enregistrés ne sont pas concernés.`,
        modal: this.state.modal, onCloseModal: () => this.setState({modal:false}),
        stop: e => e.stopPropagation(),
        onConfirmVider: () => { const n = fichiers.length; clearInterval(this._up);
          this.setState({modal:false, vide:true, ajoutes:[], retires:{}, suspendu:false});
          showToast(`File d'attente vidée — ${n} transfert${n > 1 ? 's' : ''} interrompu${n > 1 ? 's' : ''}.`); },
        formTitre: estLot ? 'Indexation commune du lot' : "Fiche d'indexation",
        formSous: `${nomFiche} · les champs obligatoires bloquent l\u2019enregistrement`,
        form, onForm: champ => e => this.majForm(champ, e.target.value),
        titreDesactive: estLot && this.state.deduireTitre,
        deduireTitre: this.state.deduireTitre,
        onDeduireTitre: e => this.setState({deduireTitre: e.target.checked}),
        refAuto: estLot && nLot > 1
          ? `${reference} → ${String(this.state.seqRef + nLot - 1).padStart(5,'0')}`
          : reference,
        duaHint: `Héritée de la catégorie ${form.categorie}`,
        motsCles: form.motsCles.map(m => ({ label: m,
          onRetirer: () => this.majForm('motsCles', form.motsCles.filter(x => x !== m)) })),
        saisieMotCle: this.state.saisieMotCle, nouveauMotCle: this.state.nouveauMotCle,
        onOuvrirMotCle: () => this.setState({saisieMotCle:true, nouveauMotCle:''}),
        onMotCle: e => this.setState({nouveauMotCle: e.target.value}),
        onValiderMotCle: e => { e.preventDefault();
          const m = this.state.nouveauMotCle.trim().toLowerCase();
          if (m && !form.motsCles.includes(m)) this.majForm('motsCles', [...form.motsCles, m]);
          this.setState({saisieMotCle:false, nouveauMotCle:''}); },
        manquants, bloque,
        btnBg: bloque ? '#E3EAE8' : '#0E5049', btnFg: bloque ? '#8AA09C' : '#fff',
        btnCursor: bloque ? 'not-allowed' : 'pointer',
        btnLabel: estLot
          ? (nLot > 0 ? `Indexer les ${nLot} documents` : 'Aucun fichier transféré')
          : 'Enregistrer et indexer le suivant',
        motifBlocage: doublon ? 'Doublon à traiter' : manquants.length
          ? `Champs obligatoires : ${manquants.join(', ')}` : '',
        onEnregistrer: () => { if (bloque) return;
          if (estLot) {
            // Étape 2 du cahier des charges : indexation commune puis ajustement fiche par fiche.
            const lignes = duLot.map((f, i) => ({ id: f.id ?? f.nom, nom: f.nom, ext: f.ext,
              titre: this.state.deduireTitre ? this.titreDepuisNom(f.nom) : form.titre,
              date: form.date,
              reference: `${prefixe}-2026-${String(this.state.seqRef + i).padStart(5, '0')}` }));
            this.setState({etape:'ajustement', lignes});
            showToast(`Indexation commune appliquée à ${nLot} document${nLot > 1 ? 's' : ''} — ajustez chaque fiche puis enregistrez.`);
            return;
          }
          this.setState({seqRef: this.state.seqRef + 1, form: this.formInitial(false)});
          showToast(`${reference} enregistré — soumis au circuit de validation. Fiche suivante prête.`); },
        onBrouillon: () => { showToast(`${reference} enregistré en brouillon — repris depuis « Mes imports » à tout moment.`); },

        // ---- étape 2 : ajustement fiche par fiche ----------------------------------
        texteCommun: nLot > 0
          ? `Ces valeurs seront appliquées aux ${nLot} fichier${nLot > 1 ? 's' : ''} transféré${nLot > 1 ? 's' : ''} de la file. Vous pourrez ajuster chaque fiche individuellement à l\u2019étape suivante.`
          : "Aucun fichier n'est encore transféré : déposez des fichiers pour constituer le lot.",
        etapeAjustement: estLot && this.state.etape === 'ajustement',
        titreAjustement: `Ajustement fiche par fiche — ${lignes.length} document${lignes.length > 1 ? 's' : ''}`,
        resumeCommun: `Indexation commune : ${form.service} · ${form.categorie} · ${form.conf} · DUA ${form.dua} · ${form.dossier}`
          + (form.motsCles.length ? ` · mots-clés : ${form.motsCles.join(', ')}` : ''),
        onRetourCommun: () => this.setState({etape:'commune'}),
        lignesLot: lignes.map(l => ({ ...l,
          titreBd: l.titre.trim() ? '#C9D4D2' : '#B23B2E',
          dateBd: /^\d{2}\/\d{2}\/\d{4}$/.test(l.date.trim()) ? '#C9D4D2' : '#B23B2E',
          onTitre: e => this.majLigne(l.id, 'titre', e.target.value),
          onDate: e => this.majLigne(l.id, 'date', e.target.value) })),
        etatAjustement: incompletes === 0
          ? `${lignes.length} fiche${lignes.length > 1 ? 's' : ''} complète${lignes.length > 1 ? 's' : ''} · références ${lignes.length ? lignes[0].reference : ''}${lignes.length > 1 ? ` → ${lignes[lignes.length - 1].reference}` : ''}`
          : `${incompletes} fiche${incompletes > 1 ? 's' : ''} incomplète${incompletes > 1 ? 's' : ''} — titre et date au format jj/mm/aaaa obligatoires.`,
        lotBloque: incompletes > 0 || lignes.length === 0,
        btnLot: `Enregistrer les ${lignes.length} documents`,
        onEnregistrerLot: () => { if (incompletes > 0 || !lignes.length) return;
          const n = lignes.length;
          const retires = {...this.state.retires};
          lignes.forEach(l => { retires[l.id] = true; });
          this.setState({ seqRef: this.state.seqRef + n, etape:'commune', lignes:null,
            retires, form: this.formInitial(true) });
          showToast(`${n} document${n > 1 ? 's' : ''} enregistré${n > 1 ? 's' : ''} et soumis${n > 1 ? '' : ''} au circuit de validation — références ${lignes[0].reference} à ${lignes[n-1].reference}.`); },
        toast: this.state.toast, onCloseToast: () => { clearTimeout(this._t); this.setState({toast:null}); }
      };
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
                Import de documents
              </h1>
              {' '}
              <div style={{fontSize: "13px", color: "#4A4A4A"}}>{$.headerSub}</div>
            </div>
            {' '}
            <div style={{display: "flex", gap: "8px", alignItems: "center"}}>
              <button onClick={$.onModeUnitaire} style={{height: "36px", padding: "0 14px", borderRadius: "6px", border: `1px solid ${$.uBd}`, background: $.uBg, color: $.uFg, fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}}>
                Import unitaire
              </button>
              {' '}
              <button onClick={$.onModeLot} style={{height: "36px", padding: "0 14px", borderRadius: "6px", border: `1px solid ${$.lBd}`, background: $.lBg, color: $.lFg, fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}}>
                Import en lot
              </button>
            </div>
          </div>
        </header>
        {' '}
        <div className="gd-contenu" style={{flex: "1", overflowY: "auto", padding: "24px"}}>
          {$.etapeAjustement ? (
          <div style={{maxWidth: "1400px"}}>
            <div style={{background: "#E7F0EE", border: "1px solid #0E5049", borderRadius: "8px", padding: "14px 16px", marginBottom: "16px"}}>
              <div style={{display: "flex", alignItems: "center", gap: "12px"}}>
                <div style={{flex: "1"}}>
                  <div style={{fontSize: "14px", fontWeight: "700", color: "#0E5049", marginBottom: "2px"}}>
                    {$.titreAjustement}
                  </div>
                  <div style={{fontSize: "13px", color: "#1C2B29"}}>
                    {$.resumeCommun}
                  </div>
                </div>
                <button onClick={$.onRetourCommun} style={{height: "32px", padding: "0 12px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                  {"\u2190 Revenir \u00e0 l'indexation commune"}
                </button>
              </div>
            </div>
            <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", overflow: "hidden"}}>
              <table style={{width: "100%", borderCollapse: "collapse", fontSize: "13px", tableLayout: "fixed"}}>
                <colgroup>
                  <col style={{width: "34px"}} />
                  <col style={{width: "260px"}} />
                  <col />
                  <col style={{width: "150px"}} />
                  <col style={{width: "140px"}} />
                </colgroup>
                <thead>
                  <tr style={{borderBottom: "1px solid #C9D4D2"}}>
                    <th style={{padding: "0 12px", height: "40px"}} />
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Fichier
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Titre <span style={{color: "#C4472B"}}>*</span>
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Date du document <span style={{color: "#C4472B"}}>*</span>
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Référence
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {$.lignesLot.map((l, lIdx) => (
                    <tr key={lIdx} style={{borderBottom: "1px solid #E3EAE8"}}>
                      <td style={{padding: "0 12px", height: "52px"}}>
                        <div style={{width: "22px", height: "28px", background: "#F1F5F4", border: "1px solid #E3EAE8", borderRadius: "3px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "8px", fontWeight: "700", color: "#4A4A4A"}}>
                          {l.ext}
                        </div>
                      </td>
                      <td style={{padding: "0 12px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: "#4A4A4A"}}>
                        {l.nom}
                      </td>
                      <td style={{padding: "0 12px"}}>
                        <input value={l.titre} onChange={l.onTitre} aria-label={`Titre de ${l.nom}`} style={{width: "100%", boxSizing: "border-box", height: "32px", padding: "0 10px", border: `1px solid ${l.titreBd}`, borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29"}} className="ix1" />
                      </td>
                      <td style={{padding: "0 12px"}}>
                        <input value={l.date} onChange={l.onDate} aria-label={`Date de ${l.nom}`} placeholder="jj/mm/aaaa" style={{width: "100%", boxSizing: "border-box", height: "32px", padding: "0 10px", border: `1px solid ${l.dateBd}`, borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", fontVariantNumeric: "tabular-nums", color: "#1C2B29"}} className="ix1" />
                      </td>
                      <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums", color: "#4A4A4A"}}>
                        {l.reference}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{display: "flex", alignItems: "center", gap: "12px", padding: "14px 16px", borderTop: "1px solid #C9D4D2", background: "#FAFBFB"}}>
                <div style={{fontSize: "13px", color: "#4A4A4A", flex: "1"}}>
                  {$.etatAjustement}
                </div>
                <button onClick={$.onEnregistrerLot} disabled={$.lotBloque} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: $.lotBloque ? "#E3EAE8" : "#0E5049", color: $.lotBloque ? "#8AA09C" : "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: $.lotBloque ? "not-allowed" : "pointer"}}>
                  {$.btnLot}
                </button>
              </div>
            </div>
          </div>
          ) : (
            <div style={{display: "grid", gridTemplateColumns: "1fr 480px", gap: "20px", alignItems: "start", maxWidth: "1400px"}}>
              <div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
                <div role="button" tabIndex={0} aria-label="Déposer ou sélectionner des fichiers à importer" onClick={$.onParcourir} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $.onParcourir() } }} onDragOver={$.onDragOver} onDragEnter={$.onDragOver} onDragLeave={$.onDragLeave} onDrop={$.onDrop} style={{border: `2px dashed ${$.dropBd}`, borderRadius: "8px", background: $.dropBg, padding: "32px", textAlign: "center", cursor: "pointer"}} className="ix19">
                  <input ref={$.fileRef} type="file" multiple accept=".pdf,.docx,.xlsx,.jpg,.jpeg,.png,.tif,.tiff,.zip" onChange={$.onFileInput} style={{display: "none"}} />
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" style={{marginBottom: "8px"}}>
                    <path d="M12 16V5m0 0l-4 4m4-4l4 4" stroke="#0E5049" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M4 19h16" stroke="#0E5049" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  {' '}
                  <div style={{fontSize: "15px", fontWeight: "700", color: "#0E5049", marginBottom: "4px"}}>
                    Glissez vos fichiers ici
                  </div>
                  {' '}
                  <div style={{fontSize: "13px", color: "#4A4A4A"}}>
                    {"ou "}
                    <span style={{color: "#0E5049", fontWeight: "600", textDecoration: "underline"}}>
                      {"parcourir l'explorateur"}
                    </span>
                    {" · PDF, DOCX, XLSX, JPG, PNG, TIFF, ZIP · 100 Mo par fichier"}
                  </div>
                  {' '}
                  <div style={{display: "flex", gap: "8px", justifyContent: "center", marginTop: "14px"}}>
                    <button onClick={(e) => { e.stopPropagation(); $.onScanner() }} style={{height: "32px", padding: "0 12px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                      Depuis le scanner réseau
                    </button>
                    {' '}
                    <button onClick={(e) => { e.stopPropagation(); $.onRepertoire() }} style={{height: "32px", padding: "0 12px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                      Répertoire surveillé
                    </button>
                  </div>
                </div>
                {' '}
                {$.hasDoublon ? (
                  <div role="alert" style={{background: "#FCEDE9", border: "1px solid #E2674C", borderRadius: "8px", padding: "14px 16px"}}>
                    <div style={{display: "flex", gap: "12px", alignItems: "flex-start"}}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{flexShrink: "0", marginTop: "1px"}}>
                        <path d="M12 8v5" stroke="#C4472B" strokeWidth="2.4" strokeLinecap="round" />
                        <circle cx="12" cy="16.6" r="1.4" fill="#C4472B" />
                        <circle cx="12" cy="12" r="9" stroke="#C4472B" strokeWidth="2" />
                      </svg>
                      {' '}
                      <div style={{flex: "1"}}>
                        <div style={{fontSize: "13px", fontWeight: "700", marginBottom: "2px"}}>
                          Doublon détecté — empreinte identique
                        </div>
                        {' '}
                        <div style={{fontSize: "13px", color: "#4A4A4A", lineHeight: "19px"}}>
                          {"Le fichier "}
                          <strong style={{color: "#1C2B29"}}>Facture_TOTAL_juin2026.pdf</strong>
                          {" a la même empreinte SHA-256 que "}
                          <Link to="/fiche-document" style={{fontWeight: "600"}}>FIN-2026-00508</Link>
                          , déposé le 04/06/2026 par TRAORÉ Ibrahim.
                        </div>
                        {' '}
                        <div style={{display: "flex", gap: "8px", marginTop: "10px", flexWrap: "wrap"}}>
                          <button onClick={$.onRattacher} style={{height: "32px", padding: "0 12px", borderRadius: "6px", border: "none", background: "#C4472B", color: "#fff", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix7">
                            Rattacher comme nouvelle version
                          </button>
                          {' '}
                          <button onClick={$.onImporterQuandMeme} style={{height: "32px", padding: "0 12px", borderRadius: "6px", border: "1px solid #C9D4D2", background: "#fff", color: "#1C2B29", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix20">
                            Importer quand même
                          </button>
                          {' '}
                          <button onClick={$.onRetirerDoublon} style={{height: "32px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix15">
                            Retirer de la file
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
                {' '}
                <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", overflow: "hidden"}}>
                  <div style={{display: "flex", alignItems: "center", gap: "12px", padding: "14px 16px", borderBottom: "1px solid #E3EAE8"}}>
                    <h2 style={{fontSize: "15px", fontWeight: "700", margin: "0"}}>
                      {"File d'attente"}
                    </h2>
                    {' '}
                    <div style={{fontSize: "13px", color: "#4A4A4A", flex: "1", fontVariantNumeric: "tabular-nums"}}>
                      {$.fileSummary}
                    </div>
                    {' '}
                    <button onClick={$.onSuspendre} style={{height: "28px", padding: "0 10px", borderRadius: "6px", border: "1px solid #C9D4D2", background: "#fff", color: "#1C2B29", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix21">
                      {$.libelleSuspendre}
                    </button>
                    {' '}
                    <button onClick={$.onViderFile} style={{height: "28px", padding: "0 10px", borderRadius: "6px", border: "none", background: "transparent", color: "#B23B2E", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix14">
                      Vider
                    </button>
                  </div>
                  {' '}
                  {$.fileVide ? (
                    <div style={{padding: "48px 24px", textAlign: "center"}}>
                      <div style={{width: "48px", height: "48px", borderRadius: "50%", background: "#E7F0EE", margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center"}}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path d="M12 16V5m0 0l-4 4m4-4l4 4" stroke="#0E5049" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M4 19h16" stroke="#0E5049" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>
                      {' '}
                      <div style={{fontSize: "15px", fontWeight: "700", marginBottom: "4px"}}>
                        Aucun fichier en attente
                      </div>
                      {' '}
                      <div style={{fontSize: "13px", color: "#4A4A4A"}}>
                        Déposez des fichiers ci-dessus pour démarrer un import.
                      </div>
                    </div>
                  ) : null}
                  {' '}
                  {$.fichiers.map((f, fIdx) => (
                    <div key={fIdx} style={{display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", borderBottom: "1px solid #E3EAE8", background: f.bg}}>
                      <div style={{width: "32px", height: "40px", background: f.vignette, border: "1px solid #E3EAE8", borderRadius: "3px", flexShrink: "0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "9px", fontWeight: "700", color: "#4A4A4A"}}>
                        {f.ext}
                      </div>
                      {' '}
                      <div style={{flex: "1", minWidth: "0"}}>
                        <div style={{display: "flex", alignItems: "center", gap: "8px"}}>
                          <div style={{fontSize: "13px", fontWeight: "600", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                            {f.nom}
                          </div>
                          {' '}
                          <div style={{fontSize: "12px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums", flexShrink: "0"}}>
                            {f.taille}
                          </div>
                        </div>
                        {' '}
                        <div style={{display: "flex", alignItems: "center", gap: "10px", marginTop: "6px"}}>
                          <div style={{flex: "1", height: "5px", background: "#E3EAE8", borderRadius: "3px", overflow: "hidden"}}>
                            <div style={{width: f.pct, height: "5px", background: f.barre, borderRadius: "3px"}} />
                          </div>
                          {' '}
                          <div style={{fontSize: "12px", color: f.etatFg, fontWeight: "600", width: "130px", textAlign: "right", fontVariantNumeric: "tabular-nums"}}>
                            {f.etat}
                          </div>
                        </div>
                      </div>
                      {' '}
                      <button onClick={f.onRetirer} aria-label={`Retirer ${f.nom} de la file`} style={{width: "26px", height: "26px", border: "none", borderRadius: "6px", background: "transparent", color: "#6B7E7B", cursor: "pointer", fontSize: "15px", flexShrink: "0"}} className="ix22">
                        ×
                      </button>
                    </div>
                  ))}
                  {' '}
                  {$.fileActive ? (
                    <div style={{display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "#FAFBFB"}}>
                      <div style={{width: "16px", height: "16px", border: "2px solid #E3EAE8", borderTopColor: "#0E5049", borderRadius: "50%", animation: "i-spin .8s linear infinite"}} />
                      {' '}
                      <div style={{fontSize: "13px", color: "#4A4A4A", flex: "1"}}>
                        {$.transfertTexte}
                      </div>
                      {' '}
                      <div style={{fontSize: "12px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                        {"Reprise automatique en cas d'interruption"}
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
              {' '}
              <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", position: "sticky", top: "0"}}>
                <div style={{padding: "16px 20px", borderBottom: "1px solid #E3EAE8"}}>
                  <h2 style={{fontSize: "15px", fontWeight: "700", margin: "0 0 2px"}}>
                    {$.formTitre}
                  </h2>
                  {' '}
                  <div style={{fontSize: "12px", color: "#4A4A4A"}}>{$.formSous}</div>
                </div>
                {' '}
                <div style={{padding: "16px 20px", display: "flex", flexDirection: "column", gap: "14px"}}>
                  <div>
                    <label htmlFor="im-titre" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                      {"Titre "}
                      <span style={{color: "#C4472B"}}>*</span>
                    </label>
                    {' '}
                    <input id="im-titre" value={$.form.titre} onChange={$.onForm('titre')} disabled={$.titreDesactive} placeholder={$.titreDesactive ? 'Déduit du nom de fichier' : 'Titre du document'} style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", color: "#1C2B29", background: $.titreDesactive ? "#FAFBFB" : "#fff"}} className="ix1" />
                  </div>
                  {' '}
                  <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px"}}>
                    <div>
                      <label htmlFor="im-ref" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                        {"Référence "}
                        <span style={{color: "#C4472B"}}>*</span>
                      </label>
                      {' '}
                      <input id="im-ref" readOnly={true} value={$.refAuto} style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #E3EAE8", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", fontVariantNumeric: "tabular-nums", background: "#FAFBFB", color: "#4A4A4A"}} />
                      {' '}
                      <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "4px"}}>
                        Masque SERVICE-ANNEE-SEQUENCE
                      </div>
                    </div>
                    {' '}
                    <div>
                      <label htmlFor="im-date" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                        {"Date du document "}
                        <span style={{color: "#C4472B"}}>*</span>
                      </label>
                      {' '}
                      <input id="im-date" value={$.form.date} onChange={$.onForm('date')} placeholder="jj/mm/aaaa" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", fontVariantNumeric: "tabular-nums", color: "#1C2B29"}} className="ix1" />
                    </div>
                  </div>
                  {' '}
                  <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px"}}>
                    <div>
                      <label htmlFor="im-serv" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                        {"Service émetteur "}
                        <span style={{color: "#C4472B"}}>*</span>
                      </label>
                      {' '}
                      <select id="im-serv" value={$.form.service} onChange={$.onForm('service')} style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", background: "#fff", color: "#1C2B29"}} className="ix1">
                        <option>Finance</option>
                        <option>Ressources humaines</option>
                        <option>Juridique</option>
                        <option>Direction Générale</option>
                      </select>
                    </div>
                    {' '}
                    <div>
                      <label htmlFor="im-cat" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                        {"Catégorie "}
                        <span style={{color: "#C4472B"}}>*</span>
                      </label>
                      {' '}
                      <select id="im-cat" value={$.form.categorie} onChange={$.onForm('categorie')} style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", background: "#fff", color: "#1C2B29"}} className="ix1">
                        <option>Facture</option>
                        <option>Contrat</option>
                        <option>Courrier</option>
                        <option>Procès-verbal</option>
                      </select>
                    </div>
                  </div>
                  {' '}
                  <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px"}}>
                    <div>
                      <label htmlFor="im-conf" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                        {"Confidentialité "}
                        <span style={{color: "#C4472B"}}>*</span>
                      </label>
                      {' '}
                      <select id="im-conf" value={$.form.conf} onChange={$.onForm('conf')} style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", background: "#fff", color: "#1C2B29"}} className="ix1">
                        <option>Interne</option>
                        <option>Public</option>
                        <option>Confidentiel</option>
                        <option>Secret</option>
                      </select>
                    </div>
                    {' '}
                    <div>
                      <label htmlFor="im-dua" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                        {"Durée de conservation "}
                        <span style={{color: "#C4472B"}}>*</span>
                      </label>
                      {' '}
                      <input id="im-dua" value={$.form.dua} onChange={$.onForm('dua')} style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", color: "#1C2B29"}} className="ix1" />
                      {' '}
                      <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "4px"}}>
                        {$.duaHint}
                      </div>
                    </div>
                  </div>
                  {' '}
                  <div>
                    <label htmlFor="im-dossier" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                      {"Dossier de classement "}
                      <span style={{color: "#C4472B"}}>*</span>
                    </label>
                    {' '}
                    <select id="im-dossier" value={$.form.dossier} onChange={$.onForm('dossier')} style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", background: "#fff", color: "#1C2B29"}} className="ix1">
                      <option>Finance / Factures fournisseurs / Exercice 2026</option>
                      <option>Finance / Bons de commande / 2026</option>
                      <option>Juridique / Honoraires et prestations / 2026</option>
                    </select>
                  </div>
                  {' '}
                  <div>
                    <div style={{fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                      Mots-clés
                    </div>
                    {' '}
                    <div style={{display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center"}}>
                      {$.motsCles.map((m, mIdx) => (
                        <span key={mIdx} style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "26px", padding: "0 4px 0 10px", borderRadius: "13px", background: "#E7F0EE", color: "#0E5049", fontSize: "13px", fontWeight: "600"}}>
                          {m.label}
                          <button onClick={m.onRetirer} aria-label={`Retirer ${m.label}`} style={{width: "18px", height: "18px", border: "none", borderRadius: "50%", background: "transparent", color: "#0E5049", cursor: "pointer", fontSize: "13px", lineHeight: "1", padding: "0"}} className="ix13">
                            ×
                          </button>
                        </span>
                      ))}
                      {' '}
                      {$.saisieMotCle ? (
                        <form onSubmit={$.onValiderMotCle} style={{display: "inline-flex"}}>
                          <input autoFocus value={$.nouveauMotCle} onChange={$.onMotCle} onBlur={$.onValiderMotCle} aria-label="Nouveau mot-clé" placeholder="mot-clé puis Entrée" style={{height: "26px", padding: "0 10px", borderRadius: "13px", border: "1px solid #0E5049", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29", width: "170px"}} />
                        </form>
                      ) : (
                        <button onClick={$.onOuvrirMotCle} style={{display: "inline-flex", alignItems: "center", height: "26px", padding: "0 10px", borderRadius: "13px", border: "1px dashed #C9D4D2", background: "#fff", color: "#4A4A4A", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix21">
                          + Ajouter
                        </button>
                      )}
                    </div>
                  </div>
                  {' '}
                  {$.estLot ? (
                    <div style={{background: "#FAFBFB", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "12px 14px"}}>
                      <div style={{fontSize: "13px", fontWeight: "700", marginBottom: "4px"}}>
                        Indexation commune
                      </div>
                      {' '}
                      <div style={{fontSize: "12px", color: "#4A4A4A", lineHeight: "18px"}}>
                        {$.texteCommun}
                      </div>
                      {' '}
                      <label style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", marginTop: "10px", cursor: "pointer"}}>
                        <input type="checkbox" checked={$.deduireTitre} onChange={$.onDeduireTitre} style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                        Déduire le titre du nom de fichier
                      </label>
                    </div>
                  ) : null}
                  {' '}
                  <div style={{borderTop: "1px solid #E3EAE8", paddingTop: "14px", display: "flex", gap: "8px", alignItems: "center"}}>
                    <button onClick={$.onEnregistrer} disabled={$.bloque} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: $.btnBg, color: $.btnFg, fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: $.btnCursor}}>
                      {$.btnLabel}
                    </button>
                    {' '}
                    <button onClick={$.onBrouillon} style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                      Enregistrer en brouillon
                    </button>
                    {' '}
                    <div style={{flex: "1"}} />
                    {' '}
                    {$.bloque ? (
                      <div style={{fontSize: "12px", color: "#8A5D0E", fontWeight: "600", textAlign: "right", maxWidth: "260px"}}>
                        {$.motifBlocage}
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
        {$.modal ? (
        <div onClick={$.onCloseModal} style={{position: "fixed", inset: "0", background: "rgba(28,43,41,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: "40"}}>
          <div role="dialog" aria-modal="true" aria-label="Confirmation" onClick={$.stop} style={{width: "440px", background: "#fff", borderRadius: "8px", boxShadow: "0 8px 24px rgba(28,43,41,.24)"}}>
            <div style={{padding: "20px 24px 0"}}>
              <div style={{fontSize: "16px", fontWeight: "700", marginBottom: "8px"}}>
                {"Vider la file d'attente ?"}
              </div>
              {' '}
              <p style={{fontSize: "13px", lineHeight: "19px", color: "#4A4A4A", margin: "0 0 16px"}}>
                {$.texteVider}
              </p>
            </div>
            {' '}
            <div style={{display: "flex", justifyContent: "flex-end", gap: "8px", padding: "16px 24px", borderTop: "1px solid #E3EAE8"}}>
              <button onClick={$.onCloseModal} style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                Annuler
              </button>
              {' '}
              <button onClick={$.onConfirmVider} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#B23B2E", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix18">
                Vider la file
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

export default function ImportPage(props) {
  return <ImportPageInner {...props} />
}
