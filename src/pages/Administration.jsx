import React from 'react'

class AdministrationInner extends React.Component {

    state = { tab:null, ref:'Catégories', over:{}, toast:null, modal:null, annSel:{}, addedUsers:[], addedCats:[], addedRoles:[] };
    annuaire = [
      {nom:'KONÉ Mariam', id:'m.kone', service:'Finance', tel:'+225 07 21 65 40 11'},
      {nom:'OUATTARA Yaya', id:'y.ouattara', service:'Juridique', tel:'+225 05 89 02 73 64'},
      {nom:'ASSI Georgette', id:'g.assi', service:'Ressources humaines', tel:'+225 01 76 34 28 50'},
      {nom:'KOFFI Jean-Baptiste', id:'jb.koffi', service:'Direction Générale', tel:'+225 07 45 11 92 37'},
      {nom:'SORO Adama', id:'a.soro', service:'Archives', tel:'+225 05 30 58 16 74'}
    ];
    componentWillUnmount(){ clearTimeout(this._t); }
    showToast(msg){ clearTimeout(this._t); this.setState({toast: msg});
      this._t = setTimeout(()=>this.setState({toast:null}), 6000); }
    renderVals(){
      const tab = this.state.tab ?? (this.props.section ?? 'Utilisateurs');
      const labels = ['Utilisateurs','Matrice des droits','Référentiels'];
      const tabs = labels.map(label => ({ label, selected: label === tab,
        weight: label === tab ? 700 : 600, color: label === tab ? '#0E5049' : '#4A4A4A',
        bar: label === tab ? '#E2674C' : 'transparent', onClick: () => this.setState({tab:label}) }));
      const E = {'Actif':['#E4F2EC','#17604A','#1E7A5A'],'Désactivé':['#EDF1F0','#4A4A4A','#8AA09C'],'Verrouillé':['#F9E9E6','#B23B2E','#B23B2E']};
      const usersBase = [
        {nom:"N'GUESSAN Koffi Rodrigue", id:'k.nguessan', tel:'+225 07 07 12 44 08', role:'Administrateur', services:'Tous services', derniere:"12/06/2026 08:02", etat:'Actif'},
        {nom:'KOUAMÉ Adjoua', id:'a.kouame', tel:'+225 05 04 31 77 12', role:'Archiviste', services:'Archives, Finance', derniere:'12/06/2026 07:48', etat:'Actif'},
        {nom:'TRAORÉ Ibrahim', id:'i.traore', tel:'+225 01 02 88 55 39', role:'Archiviste', services:'Archives', derniere:'12/06/2026 06:55', etat:'Actif'},
        {nom:'BAMBA Aminata', id:'a.bamba', tel:'+225 07 58 90 14 22', role:'Valideur', services:'Direction Générale', derniere:'11/06/2026 17:20', etat:'Actif'},
        {nom:'YAO Serge Patrick', id:'s.yao', tel:'+225 05 66 20 03 47', role:'Responsable archives', services:'Archives, Juridique', derniere:'11/06/2026 16:04', etat:'Actif'},
        {nom:'DIABATÉ Fatoumata', id:'f.diabate', tel:'+225 01 44 76 91 05', role:'Lecteur', services:'Ressources humaines', derniere:'10/06/2026 11:32', etat:'Actif'},
        {nom:'DIALLO Souleymane', id:'s.diallo', tel:'+225 07 33 18 62 90', role:'Lecteur', services:'Finance', derniere:'05/06/2026 09:10', etat:'Verrouillé'},
        {nom:'GBAGBO Marie-Josée', id:'mj.gbagbo', tel:'+225 05 12 47 30 86', role:'Auditeur', services:'Contrôle interne', derniere:'28/02/2026 14:47', etat:'Désactivé'}
      ];
      const users = [...this.state.addedUsers, ...usersBase].map(u => { const e = E[u.etat];
        const parts = u.nom.split(' ');
        return {...u, mail: u.mail || (u.id + '@entreprise.ci'), tel: u.tel || '—',
          ini: (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase(),
          avBg: u.etat === 'Désactivé' ? '#EDF1F0' : '#E7F0EE',
          avFg: u.etat === 'Désactivé' ? '#8AA09C' : '#0E5049',
          eBg:e[0], eFg:e[1], eDot:e[2] }; });

      const rolesBase = ['Admin.','Resp. archives','Archiviste','Valideur','Lecteur','Auditeur'];
      const roles = [...rolesBase, ...this.state.addedRoles.map(r => r.nom)];
      // 1 = accordé, 0 = refusé, 'p' = partiel, null = case masquée
      const perms = [
        ['Documents', null],
        ['Consulter et rechercher', [1,1,1,1,'p','p']],
        ['Télécharger', [1,1,1,1,'p',0]],
        ['Importer un document', [1,1,1,0,0,0]],
        ["Modifier l'indexation", [1,1,1,0,0,0]],
        ['Déposer une version', [1,1,1,0,0,0]],
        ['Mettre en corbeille', [1,1,1,0,0,0]],
        ['Supprimer définitivement', [1,0,0,0,0,0]],
        ['Circuits et cycle de vie', null],
        ['Valider un document', [1,1,0,1,0,0]],
        ['Valider une élimination', [1,1,0,0,0,0]],
        ['Partage', null],
        ['Partager en externe', [1,1,1,0,0,0]],
        ['Administration', null],
        ['Gérer les référentiels', [1,1,'p',0,0,0]],
        ['Gérer les utilisateurs', [1,0,0,0,0,0]],
        ["Consulter le journal d'audit", [1,1,'p',0,0,1]]
      ];
      const over = this.state.over;
      const matrice = perms.map(([libelle, vals], ri) => {
        if (!vals) return { libelle, cells: roles.map(() => ({caseVisible:false, partiel:false})),
          rowBg:'#F4F7F6', poids:700, fg:'#0E5049' };
        // Les rôles créés héritent, à la création, de la colonne du rôle pris pour modèle.
        const valsEtendus = [...vals, ...this.state.addedRoles.map(r => vals[r.baseIdx])];
        return { libelle, rowBg:'#fff', poids:500, fg:'#1C2B29',
          cells: valsEtendus.map((v, ci) => {
            const key = ri + ':' + ci;
            const partiel = v === 'p';
            const base = v === 1;
            const on = key in over ? over[key] : base;
            const fige = ci === 0;
            return { partiel, caseVisible: !partiel, on, fige,
              aria: `${libelle} — ${roles[ci]}`,
              accent: fige ? '#8AA09C' : '#0E5049',
              cursor: fige ? 'not-allowed' : 'pointer',
              onToggle: () => { const n = {...this.state.over}; n[key] = !on; this.setState({over:n}); } };
          }) };
      });
      const dirty = Object.keys(over).length > 0;

      const refs = [
        {nom:'Catégories', n:'13'}, {nom:'Services', n:'9'}, {nom:'Durées de conservation', n:'11'},
        {nom:'Emplacements physiques', n:'248'}, {nom:'Vocabulaire des mots-clés', n:'412'}
      ].map(r => { const actif = r.nom === this.state.ref;
        return {...r, bg: actif ? '#E7F0EE' : 'transparent', fg: actif ? '#0E5049' : '#1C2B29',
          poids: actif ? 700 : 600, onClick: () => this.setState({ref: r.nom}) }; });
      const CE = {'Active':['#E4F2EC','#17604A','#1E7A5A'],'Désactivée':['#EDF1F0','#4A4A4A','#8AA09C']};
      const categoriesBase = [
        {nom:'Facture', dua:'10 ans', sort:'Élimination', circuit:'Dépôt → contrôle → validation', n:'182 034', etat:'Active'},
        {nom:'Contrat', dua:'30 ans', sort:'Conservation définitive', circuit:'Dépôt → contrôle → validation juridique', n:'45 210', etat:'Active'},
        {nom:'Courrier', dua:'5 ans', sort:'Élimination', circuit:'Dépôt → contrôle', n:'96 778', etat:'Active'},
        {nom:'Procès-verbal', dua:'30 ans', sort:'Conservation définitive', circuit:'Dépôt → validation direction', n:'12 445', etat:'Active'},
        {nom:'Bulletin de paie', dua:'50 ans', sort:'Conservation définitive', circuit:'Dépôt → contrôle RH', n:'38 902', etat:'Active'},
        {nom:'Bon de commande', dua:'10 ans', sort:'Élimination', circuit:'Dépôt → contrôle', n:'38 214', etat:'Active'},
        {nom:'Relevé bancaire', dua:'10 ans', sort:'Élimination', circuit:'Dépôt → contrôle', n:'9 402', etat:'Active'},
        {nom:'Note de service (ancien modèle)', dua:'5 ans', sort:'Élimination', circuit:'—', n:'1 118', etat:'Désactivée'}
      ];
      const categories = [...categoriesBase, ...this.state.addedCats].map(c => { const e = CE[c.etat]; return {...c, n: c.n.replace(/ /g,'\u202F'), eBg:e[0], eFg:e[1], eDot:e[2]}; });

      return { tabs, isUsers: tab === 'Utilisateurs', isMatrice: tab === 'Matrice des droits', isRef: tab === 'Référentiels',
        users, roles, matrice, dirty, notDirty: !dirty,
        saveBg: dirty ? '#0E5049' : '#E3EAE8', saveFg: dirty ? '#fff' : '#8AA09C',
        saveCursor: dirty ? 'pointer' : 'not-allowed',
        onEnregistrerMatrice: () => { const n = Object.keys(over).length; this.setState({over:{}});
          clearTimeout(this._t); this.setState({toast: `Matrice des droits enregistrée — ${n} permission${n>1?'s':''} modifiée${n>1?'s':''}. Application immédiate.`});
          this._t = setTimeout(()=>this.setState({toast:null}), 6000); },
        refs, categories,
        modal: this.state.modal,
        onOpenCreer: () => this.setState({modal:'creer'}),
        onOpenAnnuaire: () => this.setState({modal:'annuaire', annSel:{}}),
        onOpenCategorie: () => this.setState({modal:'categorie'}),
        onOpenRole: () => this.setState({modal:'role'}),
        rolesModeles: rolesBase,
        onCreerRole: e => { e.preventDefault(); const f = new FormData(e.target);
          const nom = (f.get('nom')||'').toString().trim();
          const modele = (f.get('modele')||rolesBase[4]).toString();
          if (!nom) return;
          const baseIdx = Math.max(0, rolesBase.indexOf(modele));
          this.setState({addedRoles:[...this.state.addedRoles, {nom, baseIdx}], modal:null});
          this.showToast(`Rôle « ${nom} » créé à partir du modèle ${modele} — ajustez ses permissions dans la matrice, puis enregistrez.`); },
        onCloseModal: () => this.setState({modal:null}),
        stop: e => e.stopPropagation(),
        annuaire: this.annuaire.map((p, i) => ({...p, checked: !!this.state.annSel[i],
          onToggle: () => { const n = {...this.state.annSel}; n[i] = !n[i]; this.setState({annSel:n}); }})),
        annCount: Object.values(this.state.annSel).filter(Boolean).length,
        onCreerCompte: e => { e.preventDefault(); const f = new FormData(e.target);
          const u = { nom:(f.get('nom')||'').toString().trim(), id:(f.get('id')||'').toString().trim(),
            mail:(f.get('mail')||'').toString().trim(),
            tel:(f.get('tel')||'').toString().trim() || '—',
            role:(f.get('role')||'Lecteur').toString(), services:(f.get('services')||'').toString().trim() || '—',
            derniere:'Jamais connecté', etat:'Actif' };
          if (!u.nom || !u.id || !u.mail) return;
          this.setState({addedUsers:[u, ...this.state.addedUsers], modal:null});
          this.showToast(`Compte créé pour ${u.nom} (${u.id}) — rôle ${u.role}. Courriel d'activation envoyé à ${u.mail}.`); },
        onImporterAnnuaire: () => { const sel = this.annuaire.filter((_, i) => this.state.annSel[i]);
          if (!sel.length) return;
          const nu = sel.map(p => ({nom:p.nom, id:p.id, mail:`${p.id}@entreprise.ci`, tel:p.tel,
            role:'Lecteur', services:p.service, derniere:'Jamais connecté', etat:'Actif'}));
          this.setState({addedUsers:[...nu, ...this.state.addedUsers], modal:null, annSel:{}});
          this.showToast(`${sel.length} compte${sel.length>1?'s':''} importé${sel.length>1?'s':''} depuis l'annuaire — rôle Lecteur par défaut, à ajuster si besoin.`); },
        onAjouterCategorie: e => { e.preventDefault(); const f = new FormData(e.target);
          const c = { nom:(f.get('nom')||'').toString().trim(), dua:(f.get('dua')||'10 ans').toString(),
            sort:(f.get('sort')||'Élimination').toString(),
            circuit:(f.get('circuit')||'').toString().trim() || 'Dépôt → contrôle', n:'0', etat:'Active' };
          if (!c.nom) return;
          this.setState({addedCats:[...this.state.addedCats, c], modal:null});
          this.showToast(`Catégorie « ${c.nom} » ajoutée — DUA ${c.dua}, sort final : ${c.sort}.`); },
        toast: this.state.toast, onCloseToast: () => { clearTimeout(this._t); this.setState({toast:null}); } };
    }
  
  render() {
    const $ = this.renderVals();
    return (
      <>
        <div style={{flex: "1", display: "flex", flexDirection: "column", minWidth: "0"}}>
        <header style={{flexShrink: "0", background: "#fff", borderBottom: "1px solid #C9D4D2", padding: "16px 24px 0"}}>
          <h1 style={{fontSize: "22px", lineHeight: "28px", fontWeight: "700", margin: "0 0 12px"}}>
            Administration
          </h1>
          {' '}
          <div role="tablist" aria-label="Sections d'administration" style={{display: "flex", gap: "4px"}}>
            {$.tabs.map((t, tIdx) => (
              <button key={tIdx} role="tab" aria-selected={t.selected} onClick={t.onClick} style={{padding: "10px 14px", border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: t.weight, color: t.color, borderBottom: `2px solid ${t.bar}`, marginBottom: "-1px", cursor: "pointer", whiteSpace: "nowrap"}} className="ix25">
                {t.label}
              </button>
            ))}
          </div>
        </header>
        {' '}
        <div className="gd-contenu" style={{flex: "1", overflowY: "auto", padding: "20px 24px 32px"}}>
          {$.isUsers ? (
            <>
            <div style={{display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px"}}>
              <div style={{position: "relative", width: "300px"}}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{position: "absolute", left: "10px", top: "9px"}}>
                  <circle cx="7" cy="7" r="4.5" stroke="#6B7E7B" strokeWidth="1.5" />
                  <path d="M10.5 10.5L14 14" stroke="#6B7E7B" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                {' '}
                <input aria-label="Rechercher un utilisateur" placeholder="Nom, identifiant, service…" style={{width: "100%", boxSizing: "border-box", height: "34px", padding: "0 12px 0 32px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29"}} className="ix1" />
              </div>
              {' '}
              <select aria-label="Filtrer par rôle" style={{height: "34px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#1C2B29"}} className="ix1">
                <option>Tous les rôles</option>
                <option>Administrateur</option>
                <option>Responsable archives</option>
                <option>Archiviste</option>
                <option>Valideur</option>
                <option>Lecteur</option>
                <option>Auditeur</option>
              </select>
              {' '}
              <select aria-label="Filtrer par état" style={{height: "34px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#1C2B29"}} className="ix1">
                <option>Comptes actifs</option>
                <option>Comptes désactivés</option>
                <option>Tous</option>
              </select>
              {' '}
              <div style={{flex: "1"}} />
              {' '}
              <button onClick={$.onOpenAnnuaire} style={{height: "34px", padding: "0 12px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                {"Importer depuis l'annuaire"}
              </button>
              {' '}
              <button onClick={$.onOpenCreer} style={{height: "34px", padding: "0 14px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix5">
                Créer un compte
              </button>
            </div>
            {' '}
            <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", overflow: "hidden"}}>
              <table style={{width: "100%", borderCollapse: "collapse", fontSize: "13px", tableLayout: "fixed"}}>
                <colgroup>
                  <col style={{width: "40px"}} />
                  <col style={{width: "230px"}} />
                  <col style={{width: "130px"}} />
                  <col style={{width: "180px"}} />
                  <col style={{width: "170px"}} />
                  <col style={{width: "130px"}} />
                  <col style={{width: "96px"}} />
                </colgroup>
                <thead>
                  <tr style={{borderBottom: "1px solid #C9D4D2"}}>
                    <th style={{padding: "0 12px", height: "40px"}}>
                      <input type="checkbox" aria-label="Tout sélectionner" style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Utilisateur
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Identifiant
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Rôle
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Services
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Dernière connexion
                    </th>
                    <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      État
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {$.users.map((u, uIdx) => (
                    <tr key={uIdx} style={{borderBottom: "1px solid #E3EAE8"}} className="ix11">
                      <td style={{padding: "0 12px", height: "48px"}}>
                        <input type="checkbox" aria-label={`Sélectionner ${u.nom}`} style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                      </td>
                      <td style={{padding: "0 12px"}}>
                        <span style={{display: "flex", alignItems: "center", gap: "10px", minWidth: "0"}}>
                          <span style={{width: "30px", height: "30px", borderRadius: "50%", background: u.avBg, color: u.avFg, fontSize: "11px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0"}}>
                            {u.ini}
                          </span>
                          {' '}
                          <span style={{minWidth: "0"}}>
                            <span style={{display: "block", fontWeight: "600", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              {u.nom}
                            </span>
                            <span style={{display: "block", fontSize: "12px", color: "#4A4A4A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              {u.mail}
                            </span>
                            <span style={{display: "block", fontSize: "12px", color: "#6B7E7B", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums"}}>
                              {u.tel}
                            </span>
                          </span>
                        </span>
                      </td>
                      <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums", color: "#4A4A4A"}}>
                        {u.id}
                      </td>
                      <td style={{padding: "0 12px"}}>{u.role}</td>
                      <td style={{padding: "0 12px", color: "#4A4A4A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                        {u.services}
                      </td>
                      <td style={{padding: "0 12px", fontVariantNumeric: "tabular-nums", color: "#4A4A4A"}}>
                        {u.derniere}
                      </td>
                      <td style={{padding: "0 12px"}}>
                        <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: u.eBg, color: u.eFg, fontSize: "12px", fontWeight: "600"}}>
                          <span style={{width: "6px", height: "6px", borderRadius: "50%", background: u.eDot}} />
                          {u.etat}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {' '}
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", borderTop: "1px solid #C9D4D2"}}>
                <div style={{fontSize: "13px", color: "#4A4A4A", fontVariantNumeric: "tabular-nums"}}>
                  1–8 sur 200 comptes · 186 actifs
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
                    25
                  </button>
                  {' '}
                  <button style={{height: "28px", padding: "0 10px", border: "1px solid #C9D4D2", borderRadius: "6px", background: "#fff", color: "#1C2B29", fontFamily: "inherit", fontSize: "13px", cursor: "pointer"}} className="ix3">
                    Suivant ›
                  </button>
                </div>
              </div>
            </div>
            </>
          ) : null}
          {' '}
          {$.isMatrice ? (
            <>
            <div style={{display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px"}}>
              <div style={{fontSize: "13px", color: "#4A4A4A", flex: "1", maxWidth: "640px", lineHeight: "19px"}}>
                Chaque case accorde une permission élémentaire à un rôle. Les rôles sont paramétrables : créez un profil personnalisé en combinant des permissions. Un utilisateur rattaché à plusieurs services cumule ses droits.
              </div>
              {' '}
              {$.dirty ? (
                <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#FAF0DC", color: "#8A5D0E", fontSize: "12px", fontWeight: "600"}}>
                  <span style={{width: "6px", height: "6px", borderRadius: "50%", background: "#C98A18"}} />
                  Modifications non enregistrées
                </span>
              ) : null}
              {' '}
              <button onClick={$.onOpenRole} style={{height: "34px", padding: "0 12px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                Créer un rôle
              </button>
              {' '}
              <button onClick={$.onEnregistrerMatrice} disabled={$.notDirty} style={{height: "34px", padding: "0 14px", borderRadius: "6px", border: "none", background: $.saveBg, color: $.saveFg, fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: $.saveCursor}}>
                Enregistrer
              </button>
            </div>
            {' '}
            <div style={{background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", overflow: "hidden"}}>
              <table style={{width: "100%", borderCollapse: "collapse", fontSize: "13px", tableLayout: "fixed"}}>
                <colgroup>
                  <col style={{width: "300px"}} />
                  {$.roles.map((r, rIdx) => (
                    <col key={rIdx} />
                  ))}
                </colgroup>
                <thead>
                  <tr style={{borderBottom: "1px solid #C9D4D2"}}>
                    <th style={{textAlign: "left", padding: "10px 16px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                      Permission
                    </th>
                    {$.roles.map((r, rIdx) => (
                      <th key={rIdx} style={{padding: "10px 8px", fontSize: "12px", fontWeight: "700", color: "#1C2B29", textAlign: "center", lineHeight: "16px"}}>
                        {r}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {$.matrice.map((m, mIdx) => (
                    <tr key={mIdx} style={{borderBottom: "1px solid #E3EAE8", background: m.rowBg}} className="ix11">
                      <td style={{padding: "0 16px", height: "42px", fontWeight: m.poids, color: m.fg}}>
                        {m.libelle}
                      </td>
                      {m.cells.map((c, cIdx) => (
                        <td key={cIdx} style={{padding: "0", textAlign: "center"}}>
                          {c.partiel ? (
                            <span title="Périmètre restreint" style={{display: "inline-flex", alignItems: "center", height: "20px", padding: "0 7px", borderRadius: "4px", background: "#FAF0DC", color: "#8A5D0E", fontSize: "11px", fontWeight: "700"}}>
                              Partiel
                            </span>
                          ) : null}
                          {' '}
                          {c.caseVisible ? (
                            <input type="checkbox" aria-label={c.aria} checked={c.on} disabled={c.fige} onChange={c.onToggle} style={{width: "16px", height: "16px", accentColor: c.accent, cursor: c.cursor}} />
                          ) : null}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {' '}
            <div style={{display: "flex", gap: "20px", marginTop: "12px", fontSize: "12px", color: "#4A4A4A", flexWrap: "wrap"}}>
              <span style={{display: "flex", alignItems: "center", gap: "6px"}}>
                <input type="checkbox" checked={true} readOnly={true} style={{width: "14px", height: "14px", accentColor: "#0E5049"}} />
                Permission accordée
              </span>
              {' '}
              <span style={{display: "flex", alignItems: "center", gap: "6px"}}>
                <input type="checkbox" checked={true} disabled={true} readOnly={true} style={{width: "14px", height: "14px", accentColor: "#8AA09C"}} />
                Permission verrouillée (rôle Administrateur)
              </span>
              {' '}
              <span style={{display: "flex", alignItems: "center", gap: "6px"}}>
                <span style={{display: "inline-flex", alignItems: "center", height: "18px", padding: "0 6px", borderRadius: "4px", background: "#FAF0DC", color: "#8A5D0E", fontSize: "11px", fontWeight: "700"}}>
                  Partiel
                </span>
                Limité au périmètre de rattachement
              </span>
            </div>
            </>
          ) : null}
          {' '}
          {$.isRef ? (
            <div style={{display: "flex", gap: "16px", alignItems: "flex-start"}}>
              <div style={{width: "240px", flexShrink: "0", background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", padding: "8px"}}>
                {$.refs.map((r, rIdx) => (
                  <button key={rIdx} onClick={r.onClick} style={{display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "9px 12px", border: "none", borderRadius: "6px", background: r.bg, color: r.fg, fontFamily: "inherit", fontSize: "13px", fontWeight: r.poids, cursor: "pointer", textAlign: "left"}} className="ix11">
                    {r.nom}
                    <span style={{fontSize: "12px", color: "#6B7E7B", fontVariantNumeric: "tabular-nums"}}>
                      {r.n}
                    </span>
                  </button>
                ))}
              </div>
              {' '}
              <div style={{flex: "1", minWidth: "0", background: "#fff", border: "1px solid #E3EAE8", borderRadius: "8px", overflow: "hidden"}}>
                <div style={{display: "flex", alignItems: "center", gap: "12px", padding: "14px 16px", borderBottom: "1px solid #E3EAE8"}}>
                  <div style={{flex: "1"}}>
                    <h2 style={{fontSize: "15px", fontWeight: "700", margin: "0 0 2px"}}>
                      Catégories de documents
                    </h2>
                    <div style={{fontSize: "12px", color: "#4A4A4A"}}>
                      Durée de conservation, sort final et circuit de validation par catégorie.
                    </div>
                  </div>
                  {' '}
                  <button onClick={$.onOpenCategorie} style={{height: "34px", padding: "0 14px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix5">
                    Ajouter une catégorie
                  </button>
                </div>
                {' '}
                <table style={{width: "100%", borderCollapse: "collapse", fontSize: "13px", tableLayout: "fixed"}}>
                  <colgroup>
                    <col style={{width: "180px"}} />
                    <col style={{width: "96px"}} />
                    <col style={{width: "150px"}} />
                    <col />
                    <col style={{width: "110px"}} />
                    <col style={{width: "120px"}} />
                  </colgroup>
                  <thead>
                    <tr style={{borderBottom: "1px solid #C9D4D2"}}>
                      <th style={{textAlign: "left", padding: "0 12px", height: "38px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Catégorie
                      </th>
                      <th style={{textAlign: "right", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        DUA
                      </th>
                      <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Sort final
                      </th>
                      <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Circuit de validation
                      </th>
                      <th style={{textAlign: "right", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        Documents
                      </th>
                      <th style={{textAlign: "left", padding: "0 12px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".04em", color: "#4A4A4A"}}>
                        État
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {$.categories.map((c, cIdx) => (
                      <tr key={cIdx} style={{borderBottom: "1px solid #E3EAE8"}} className="ix11">
                        <td style={{padding: "0 12px", height: "44px", fontWeight: "600"}}>
                          {c.nom}
                        </td>
                        <td style={{padding: "0 12px", textAlign: "right", fontVariantNumeric: "tabular-nums"}}>
                          {c.dua}
                        </td>
                        <td style={{padding: "0 12px", color: "#4A4A4A"}}>{c.sort}</td>
                        <td style={{padding: "0 12px", color: "#4A4A4A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                          {c.circuit}
                        </td>
                        <td style={{padding: "0 12px", textAlign: "right", fontVariantNumeric: "tabular-nums"}}>
                          {c.n}
                        </td>
                        <td style={{padding: "0 12px"}}>
                          <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: c.eBg, color: c.eFg, fontSize: "12px", fontWeight: "600"}}>
                            <span style={{width: "6px", height: "6px", borderRadius: "50%", background: c.eDot}} />
                            {c.etat}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {' '}
                <div style={{padding: "12px 16px", borderTop: "1px solid #C9D4D2", fontSize: "12px", color: "#4A4A4A"}}>
                  {"Une catégorie utilisée par au moins un document ne peut pas être supprimée, seulement désactivée : l'historique reste ainsi exploitable."}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
        {$.modal ? (
        <div onClick={$.onCloseModal} style={{position: "fixed", inset: "0", background: "rgba(28,43,41,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: "40"}}>
          <div role="dialog" aria-modal="true" aria-label={$.modal === 'creer' ? 'Créer un compte' : $.modal === 'annuaire' ? "Importer depuis l'annuaire" : $.modal === 'role' ? 'Créer un rôle' : 'Ajouter une catégorie'} onClick={$.stop} style={{width: "440px", background: "#fff", borderRadius: "8px", boxShadow: "0 8px 24px rgba(28,43,41,.24)"}}>
            {$.modal === 'role' ? (
              <form onSubmit={$.onCreerRole}>
                <div style={{padding: "20px 24px 0"}}>
                  <div style={{fontSize: "16px", fontWeight: "700", marginBottom: "4px"}}>Créer un rôle</div>
                  <p style={{fontSize: "13px", lineHeight: "19px", color: "#4A4A4A", margin: "0 0 16px"}}>
                    {"Le nouveau rôle reprend les permissions du rôle pris pour modèle ; ajustez-les ensuite case par case dans la matrice, puis enregistrez."}
                  </p>
                  <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
                    <div>
                      <label htmlFor="adm-role-nom" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>Nom du rôle <span style={{color: "#B23B2E"}}>*</span></label>
                      <input id="adm-role-nom" name="nom" required maxLength={20} placeholder="ex. Gestionnaire RH" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29"}} className="ix1" />
                      <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>
                        {"Nom court de préférence : il devient un en-tête de colonne dans la matrice."}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="adm-role-modele" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>Modèle de permissions</label>
                      <select id="adm-role-modele" name="modele" defaultValue="Lecteur" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#1C2B29"}} className="ix1">
                        {$.rolesModeles.map((r, rIdx) => (
                          <option key={rIdx}>{r}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                <div style={{display: "flex", justifyContent: "flex-end", gap: "8px", padding: "16px 24px", borderTop: "1px solid #E3EAE8", marginTop: "16px"}}>
                  <button type="button" onClick={$.onCloseModal} style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                    Annuler
                  </button>
                  <button type="submit" style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix5">
                    Créer le rôle
                  </button>
                </div>
              </form>
            ) : null}
            {$.modal === 'creer' ? (
              <form onSubmit={$.onCreerCompte}>
                <div style={{padding: "20px 24px 0"}}>
                  <div style={{fontSize: "16px", fontWeight: "700", marginBottom: "4px"}}>Créer un compte</div>
                  <p style={{fontSize: "13px", lineHeight: "19px", color: "#4A4A4A", margin: "0 0 16px"}}>
                    {"Le compte est créé à l'état Actif ; l'utilisateur définit son mot de passe via le courriel d'activation. Cette action sera journalisée."}
                  </p>
                  <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
                    <div>
                      <label htmlFor="adm-nom" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>Nom complet <span style={{color: "#B23B2E"}}>*</span></label>
                      <input id="adm-nom" name="nom" required placeholder="ex. KONÉ Mariam" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29"}} className="ix1" />
                    </div>
                    <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px"}}>
                      <div>
                        <label htmlFor="adm-id" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>Identifiant <span style={{color: "#B23B2E"}}>*</span></label>
                        <input id="adm-id" name="id" required placeholder="ex. m.kone" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29"}} className="ix1" />
                      </div>
                      <div>
                        <label htmlFor="adm-role" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>Rôle</label>
                        <select id="adm-role" name="role" defaultValue="Lecteur" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#1C2B29"}} className="ix1">
                          <option>Administrateur</option>
                          <option>Responsable archives</option>
                          <option>Archiviste</option>
                          <option>Valideur</option>
                          <option>Lecteur</option>
                          <option>Auditeur</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="adm-mail" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>Adresse électronique <span style={{color: "#B23B2E"}}>*</span></label>
                      <input id="adm-mail" name="mail" type="email" required placeholder="ex. m.kone@entreprise.ci" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29"}} className="ix1" />
                      <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>
                        {"Le courriel d'activation et les notifications de validation y seront envoyés."}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="adm-tel" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>Numéro de téléphone</label>
                      <input id="adm-tel" name="tel" type="tel" inputMode="tel" placeholder="ex. +225 07 07 12 44 08" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29"}} className="ix1" />
                      <div style={{fontSize: "12px", color: "#4A4A4A", marginTop: "6px"}}>
                        {"Facultatif — utilisé pour joindre l'agent et, à terme, pour la double authentification par SMS."}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="adm-serv" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>Services</label>
                      <input id="adm-serv" name="services" placeholder="ex. Finance, Archives" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29"}} className="ix1" />
                    </div>
                  </div>
                </div>
                <div style={{display: "flex", justifyContent: "flex-end", gap: "8px", padding: "16px 24px", borderTop: "1px solid #E3EAE8", marginTop: "16px"}}>
                  <button type="button" onClick={$.onCloseModal} style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                    Annuler
                  </button>
                  <button type="submit" style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix5">
                    Créer le compte
                  </button>
                </div>
              </form>
            ) : null}
            {$.modal === 'annuaire' ? (
              <div>
                <div style={{padding: "20px 24px 0"}}>
                  <div style={{fontSize: "16px", fontWeight: "700", marginBottom: "4px"}}>{"Importer depuis l'annuaire"}</div>
                  <p style={{fontSize: "13px", lineHeight: "19px", color: "#4A4A4A", margin: "0 0 16px"}}>
                    {"Sélectionnez les agents de l'annuaire d'entreprise à déclarer dans la GED. Ils reçoivent le rôle Lecteur par défaut, modifiable ensuite."}
                  </p>
                  <div style={{border: "1px solid #E3EAE8", borderRadius: "6px", overflow: "hidden"}}>
                    {$.annuaire.map((p, pIdx) => (
                      <label key={pIdx} style={{display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", borderBottom: pIdx < $.annuaire.length - 1 ? "1px solid #E3EAE8" : "none", cursor: "pointer", background: p.checked ? "#E7F0EE" : "#fff"}}>
                        <input type="checkbox" checked={p.checked} onChange={p.onToggle} style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                        <span style={{flex: "1"}}>
                          <span style={{display: "block", fontSize: "13px", fontWeight: "600"}}>{p.nom}</span>
                          <span style={{display: "block", fontSize: "12px", color: "#4A4A4A"}}>{p.id}@entreprise.ci · {p.service}</span>
                          <span style={{display: "block", fontSize: "12px", color: "#6B7E7B", fontVariantNumeric: "tabular-nums"}}>{p.tel}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
                <div style={{display: "flex", justifyContent: "flex-end", gap: "8px", padding: "16px 24px", borderTop: "1px solid #E3EAE8", marginTop: "16px"}}>
                  <button type="button" onClick={$.onCloseModal} style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                    Annuler
                  </button>
                  <button type="button" disabled={$.annCount === 0} onClick={$.onImporterAnnuaire} style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: $.annCount ? "#0E5049" : "#E3EAE8", color: $.annCount ? "#fff" : "#8AA09C", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: $.annCount ? "pointer" : "not-allowed"}} className={$.annCount ? "ix5" : undefined}>
                    {$.annCount ? `Importer (${$.annCount})` : 'Importer'}
                  </button>
                </div>
              </div>
            ) : null}
            {$.modal === 'categorie' ? (
              <form onSubmit={$.onAjouterCategorie}>
                <div style={{padding: "20px 24px 0"}}>
                  <div style={{fontSize: "16px", fontWeight: "700", marginBottom: "4px"}}>Ajouter une catégorie</div>
                  <p style={{fontSize: "13px", lineHeight: "19px", color: "#4A4A4A", margin: "0 0 16px"}}>
                    {"La durée de conservation et le sort final s'appliquent à tous les documents indexés dans cette catégorie."}
                  </p>
                  <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
                    <div>
                      <label htmlFor="adm-cat-nom" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>Nom de la catégorie <span style={{color: "#B23B2E"}}>*</span></label>
                      <input id="adm-cat-nom" name="nom" required placeholder="ex. Note de frais" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29"}} className="ix1" />
                    </div>
                    <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px"}}>
                      <div>
                        <label htmlFor="adm-cat-dua" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>Durée de conservation</label>
                        <select id="adm-cat-dua" name="dua" defaultValue="10 ans" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#1C2B29"}} className="ix1">
                          <option>3 ans</option>
                          <option>5 ans</option>
                          <option>10 ans</option>
                          <option>30 ans</option>
                          <option>50 ans</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="adm-cat-sort" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>Sort final</label>
                        <select id="adm-cat-sort" name="sort" defaultValue="Élimination" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 8px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", background: "#fff", color: "#1C2B29"}} className="ix1">
                          <option>Élimination</option>
                          <option>Conservation définitive</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="adm-cat-circuit" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>Circuit de validation</label>
                      <input id="adm-cat-circuit" name="circuit" placeholder="ex. Dépôt → contrôle → validation" style={{width: "100%", boxSizing: "border-box", height: "36px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "13px", color: "#1C2B29"}} className="ix1" />
                    </div>
                  </div>
                </div>
                <div style={{display: "flex", justifyContent: "flex-end", gap: "8px", padding: "16px 24px", borderTop: "1px solid #E3EAE8", marginTop: "16px"}}>
                  <button type="button" onClick={$.onCloseModal} style={{height: "36px", padding: "0 12px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                    Annuler
                  </button>
                  <button type="submit" style={{height: "36px", padding: "0 16px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix5">
                    Ajouter la catégorie
                  </button>
                </div>
              </form>
            ) : null}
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

export default function Administration(props) {
  return <AdministrationInner {...props} />
}
