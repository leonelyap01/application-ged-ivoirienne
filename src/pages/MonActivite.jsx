import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const STATUT = {
  'Validé': ['#E4F2EC', '#17604A', '#1E7A5A'],
  'En attente': ['#FAF0DC', '#8A5D0E', '#C98A18'],
  'Brouillon': ['#EDF1F0', '#4A4A4A', '#8AA09C'],
  'Rejeté': ['#F9E9E6', '#B23B2E', '#B23B2E'],
}

// Dépôts de l'utilisateur connecté (KOUAMÉ Adjoua) — cohérents avec le tableau de bord.
const DEPOTS = [
  {ref: 'RH-2026-00229', titre: 'Attestation de travail — DIABATÉ Fatoumata', dossier: 'Ressources humaines / Attestations', date: '12/06/2026 07:52', statut: 'Validé'},
  {ref: 'FIN-2026-00490', titre: 'Bon de règlement n° 2026-0412', dossier: 'Finance / Factures fournisseurs / Exercice 2026', date: '05/06/2026 11:14', statut: 'Validé'},
  {ref: 'FIN-2026-00481', titre: 'Facture SIB — fournitures de bureau, lot 2', dossier: 'Finance / Factures fournisseurs / Exercice 2026', date: '03/05/2026 09:41', statut: 'Validé'},
  {ref: 'RH-2026-00228', titre: 'Contrat de stage — GBAGBO Marie-Josée', dossier: 'Ressources humaines / Contrats', date: '11/06/2026 06:44', statut: 'Validé'},
  {ref: 'FIN-2026-00498', titre: 'Bon de commande n° 2026-0871 — fournitures', dossier: 'Finance / Bons de commande', date: '21/05/2026 15:03', statut: 'En attente'},
  {ref: 'DG-2026-00044', titre: 'Compte rendu du comité de direction du 10/06/2026', dossier: 'Direction Générale / Comités', date: '10/06/2026 17:20', statut: 'Brouillon'},
]

const RECHERCHES = [
  {nom: 'Factures CIE 2026', requete: 'facture CIE', filtres: 'Catégorie : Facture · Service : Finance · 01/01/2026 – 31/12/2026', resultats: 8, quand: 'utilisée hier'},
  {nom: 'Contrats juridiques en cours', requete: 'contrat', filtres: 'Catégorie : Contrat · Service : Juridique', resultats: 2, quand: 'utilisée le 08/06/2026'},
  {nom: 'Échéances RH 2026', requete: '', filtres: 'Service : Ressources humaines · Statut : En attente', resultats: 3, quand: 'utilisée le 02/06/2026'},
]

const ACTIONS = [
  {quand: "Aujourd'hui 09:41", action: 'Consultation', objet: 'JUR-2026-00049', detail: "Facture d'honoraires — Cabinet N'DRI & Associés", accent: '#0E5049'},
  {quand: "Aujourd'hui 09:26", action: 'Génération de bordereau', objet: 'BE-2026-014', detail: 'Bordereau d’élimination — 48 documents échus', accent: '#C98A18'},
  {quand: "Aujourd'hui 09:12", action: 'Recherche', objet: '« facture CIE 2026 »', detail: '8 résultats consultés', accent: '#6B7E7B'},
  {quand: "Aujourd'hui 08:30", action: 'Partage externe créé', objet: 'JUR-2026-00049', detail: 'Lien valable 7 jours — commissaire aux comptes', accent: '#E2674C'},
  {quand: "Aujourd'hui 07:52", action: 'Import de document', objet: 'RH-2026-00229', detail: 'Attestation de travail — DIABATÉ Fatoumata', accent: '#1E7A5A'},
  {quand: "Aujourd'hui 07:48", action: 'Connexion', objet: 'a.kouame', detail: 'Windows 11 · Chrome · 10.4.12.87', accent: '#47546E'},
]

const ONGLETS = ['Mes dépôts', 'Mes recherches enregistrées', 'Mes actions récentes']

class MonActiviteInner extends React.Component {
  state = {onglet: 'Mes dépôts', toast: null}

  componentWillUnmount() { clearTimeout(this._t) }

  toast(msg) {
    clearTimeout(this._t)
    this.setState({toast: msg})
    this._t = setTimeout(() => this.setState({toast: null}), 6000)
  }

  render() {
    const {onglet} = this.state
    const compteurs = {'Mes dépôts': DEPOTS.length, 'Mes recherches enregistrées': RECHERCHES.length, 'Mes actions récentes': ACTIONS.length}

    return (
      <>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0}}>
          <header style={{flexShrink: 0, background: '#fff', borderBottom: '1px solid #C9D4D2', padding: '16px 24px 0'}}>
            <h1 style={{fontSize: '22px', lineHeight: '28px', fontWeight: 700, margin: '0 0 2px'}}>Mon activité</h1>
            <div style={{fontSize: '13px', color: '#4A4A4A', marginBottom: '12px'}}>
              Vos dépôts, vos recherches enregistrées et vos dernières actions journalisées.
            </div>
            <div style={{display: 'flex', gap: '4px'}}>
              {ONGLETS.map((t) => {
                const actif = t === onglet
                return (
                  <button key={t} type="button" role="tab" aria-selected={actif}
                    onClick={() => this.setState({onglet: t})}
                    style={{display: 'inline-flex', alignItems: 'center', gap: '8px', height: '40px', padding: '0 14px', border: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: '14px', fontWeight: actif ? 700 : 600, color: actif ? '#0E5049' : '#4A4A4A', cursor: 'pointer', boxShadow: `inset 0 -3px 0 ${actif ? '#E2674C' : 'transparent'}`}}>
                    {t}
                    <span style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: '20px', height: '20px', padding: '0 6px', borderRadius: '10px', background: actif ? '#E7F0EE' : '#EDF1F0', color: actif ? '#0E5049' : '#4A4A4A', fontSize: '11px', fontWeight: 700, fontVariantNumeric: 'tabular-nums'}}>
                      {compteurs[t]}
                    </span>
                  </button>
                )
              })}
            </div>
          </header>

          <main className="gd-contenu" style={{flex: 1, overflowY: 'auto', padding: '20px 24px 32px'}}>
            <div style={{maxWidth: '1200px'}}>

              {onglet === 'Mes dépôts' ? (
                <div style={{background: '#fff', border: '1px solid #E3EAE8', borderRadius: '8px', overflow: 'hidden'}}>
                  <table style={{width: '100%', borderCollapse: 'collapse', fontSize: '13px', tableLayout: 'fixed'}}>
                    <colgroup>
                      <col style={{width: '150px'}} />
                      <col />
                      <col style={{width: '300px'}} />
                      <col style={{width: '150px'}} />
                      <col style={{width: '120px'}} />
                    </colgroup>
                    <thead>
                      <tr style={{borderBottom: '1px solid #C9D4D2'}}>
                        {['Référence', 'Titre', 'Dossier de classement', 'Déposé le', 'Statut'].map((h) => (
                          <th key={h} style={{textAlign: 'left', padding: '10px 12px', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em', color: '#4A4A4A'}}>
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {DEPOTS.map((d) => {
                        const s = STATUT[d.statut]
                        return (
                          <tr key={d.ref} style={{borderBottom: '1px solid #E3EAE8'}} className="ix11">
                            <td style={{padding: '0 12px', height: '46px', fontWeight: 600, fontVariantNumeric: 'tabular-nums'}}>
                              {d.ref}
                            </td>
                            <td style={{padding: '0 12px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                              <Link to="/fiche-document" style={{textDecoration: 'none', fontWeight: 600}} className="ix2">
                                {d.titre}
                              </Link>
                            </td>
                            <td style={{padding: '0 12px', color: '#4A4A4A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                              {d.dossier}
                            </td>
                            <td style={{padding: '0 12px', color: '#4A4A4A', fontVariantNumeric: 'tabular-nums'}}>
                              {d.date}
                            </td>
                            <td style={{padding: '0 12px'}}>
                              <span style={{display: 'inline-flex', alignItems: 'center', gap: '6px', height: '22px', padding: '0 8px', borderRadius: '4px', background: s[0], color: s[1], fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap'}}>
                                <span style={{width: '6px', height: '6px', borderRadius: '50%', background: s[2]}} />
                                {d.statut}
                              </span>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                  <div style={{padding: '12px 16px', borderTop: '1px solid #C9D4D2', fontSize: '13px', color: '#4A4A4A'}}>
                    {DEPOTS.length} dépôts sur les 30 derniers jours · les documents en brouillon ne sont visibles que par vous.
                  </div>
                </div>
              ) : null}

              {onglet === 'Mes recherches enregistrées' ? (
                <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
                  {RECHERCHES.map((r) => (
                    <div key={r.nom} style={{background: '#fff', border: '1px solid #E3EAE8', borderRadius: '8px', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '16px'}}>
                      <div style={{flex: 1, minWidth: 0}}>
                        <div style={{fontSize: '14px', fontWeight: 700, marginBottom: '2px'}}>{r.nom}</div>
                        <div style={{fontSize: '13px', color: '#4A4A4A'}}>
                          {r.requete ? `Requête : « ${r.requete} » · ` : ''}{r.filtres}
                        </div>
                        <div style={{fontSize: '12px', color: '#6B7E7B', marginTop: '4px'}}>
                          {r.resultats} résultat{r.resultats > 1 ? 's' : ''} au dernier lancement · {r.quand}
                        </div>
                      </div>
                      <button type="button" onClick={() => this.props.navigate('/recherche')}
                        style={{height: '34px', padding: '0 14px', borderRadius: '6px', border: 'none', background: '#0E5049', color: '#fff', fontFamily: 'inherit', fontSize: '13px', fontWeight: 600, cursor: 'pointer', flexShrink: 0}} className="ix5">
                        Relancer
                      </button>
                      <button type="button" onClick={() => this.toast(`Recherche « ${r.nom} » supprimée de vos enregistrements.`)}
                        style={{height: '34px', padding: '0 12px', borderRadius: '6px', border: '1px solid #C9D4D2', background: '#fff', color: '#B23B2E', fontFamily: 'inherit', fontSize: '13px', fontWeight: 600, cursor: 'pointer', flexShrink: 0}} className="ix14">
                        Supprimer
                      </button>
                    </div>
                  ))}
                  <div style={{fontSize: '13px', color: '#4A4A4A'}}>
                    Une recherche enregistrée conserve la requête et ses filtres ; elle est relancée sur le fonds à jour.
                  </div>
                </div>
              ) : null}

              {onglet === 'Mes actions récentes' ? (
                <div style={{background: '#fff', border: '1px solid #E3EAE8', borderRadius: '8px', overflow: 'hidden'}}>
                  {ACTIONS.map((a, i) => (
                    <div key={i} style={{display: 'flex', gap: '12px', padding: '14px 16px', borderBottom: i < ACTIONS.length - 1 ? '1px solid #E3EAE8' : 'none'}}>
                      <span style={{width: '8px', height: '8px', borderRadius: '50%', background: a.accent, flexShrink: 0, marginTop: '6px'}} />
                      <div style={{flex: 1, minWidth: 0}}>
                        <div style={{display: 'flex', alignItems: 'baseline', gap: '8px'}}>
                          <div style={{fontSize: '13px', fontWeight: 700}}>{a.action}</div>
                          <div style={{fontSize: '13px', color: '#0E5049', fontWeight: 600, fontVariantNumeric: 'tabular-nums'}}>{a.objet}</div>
                        </div>
                        <div style={{fontSize: '12px', color: '#4A4A4A', marginTop: '2px'}}>{a.detail}</div>
                      </div>
                      <div style={{fontSize: '12px', color: '#6B7E7B', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums'}}>
                        {a.quand}
                      </div>
                    </div>
                  ))}
                  <div style={{padding: '12px 16px', borderTop: '1px solid #C9D4D2', background: '#FAFBFB', display: 'flex', alignItems: 'center', gap: '12px'}}>
                    <div style={{flex: 1, fontSize: '13px', color: '#4A4A4A'}}>
                      Extrait du journal d’audit limité à vos propres actions, en écriture seule.
                    </div>
                    <Link to="/journal-audit" style={{fontSize: '13px', fontWeight: 600, textDecoration: 'none'}}>
                      {'Ouvrir le journal d’audit →'}
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>
          </main>
        </div>

        {this.state.toast ? (
          <div role="status" style={{position: 'fixed', right: '20px', bottom: '20px', zIndex: 50, display: 'flex', alignItems: 'center', gap: '10px', width: '360px', background: '#fff', border: '1px solid #E3EAE8', borderLeft: '3px solid #1E7A5A', borderRadius: '6px', boxShadow: '0 4px 12px rgba(28,43,41,.16)', padding: '12px 14px'}}>
            <div style={{fontSize: '13px', flex: 1}}>{this.state.toast}</div>
            <button aria-label="Fermer la notification" onClick={() => this.setState({toast: null})}
              style={{border: 'none', background: 'transparent', color: '#6B7E7B', cursor: 'pointer', fontSize: '15px', padding: 0}}>
              ×
            </button>
          </div>
        ) : null}
      </>
    )
  }
}

export default function MonActivite(props) {
  const navigate = useNavigate()
  return <MonActiviteInner navigate={navigate} {...props} />
}
