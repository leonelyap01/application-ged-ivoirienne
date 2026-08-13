import React from 'react'
import { UTILISATEUR } from '../components/Topbar.jsx'

const CARTE = {background: '#fff', border: '1px solid #E3EAE8', borderRadius: '8px'}
const ENTETE_CARTE = {padding: '16px 20px', borderBottom: '1px solid #E3EAE8'}
const LABEL = {display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px'}
const CHAMP = {width: '100%', boxSizing: 'border-box', height: '36px', padding: '0 12px', border: '1px solid #C9D4D2', borderRadius: '6px', fontFamily: 'inherit', fontSize: '14px', color: '#1C2B29'}
const LECTURE = {...CHAMP, background: '#FAFBFB', border: '1px solid #E3EAE8', color: '#4A4A4A'}

// Événements notifiables — mêmes natures que les notifications de la barre supérieure.
const EVENEMENTS = [
  {cle: 'validation', label: 'Documents à valider', detail: 'Un document m’est affecté dans un circuit de validation'},
  {cle: 'echeance', label: 'Échéances de conservation', detail: 'Des documents de mes services atteignent leur DUA'},
  {cle: 'doublon', label: 'Anomalies d’import', detail: 'Doublon détecté ou transfert en erreur sur mes dépôts'},
  {cle: 'partage', label: 'Partages externes', detail: 'Un partage que j’ai créé est consulté ou arrive à expiration'},
  {cle: 'audit', label: 'Sécurité de mon compte', detail: 'Connexion depuis un nouvel appareil, verrouillage'},
]

const CONNEXIONS = [
  {quand: "Aujourd'hui 07:48", appareil: 'Windows 11 · Chrome 138', ip: '10.4.12.87', lieu: 'Siège — Plateau', courante: true},
  {quand: 'Hier 16:22', appareil: 'Windows 11 · Chrome 138', ip: '10.4.12.87', lieu: 'Siège — Plateau', courante: false},
  {quand: '10/06/2026 08:05', appareil: 'Android 15 · Chrome mobile', ip: '196.49.20.14', lieu: 'Hors réseau interne', courante: false},
]

export default class MonProfil extends React.Component {
  state = {
    mail: UTILISATEUR.mail,
    tel: '+225 05 04 31 77 12',
    fonction: 'Archiviste — pôle Finance et Juridique',
    prefs: {
      validation: {app: true, mail: true},
      echeance: {app: true, mail: true},
      doublon: {app: true, mail: false},
      partage: {app: true, mail: false},
      audit: {app: true, mail: true},
    },
    frequence: 'Immédiate',
    modifie: false,
    toast: null,
  }

  componentWillUnmount() { clearTimeout(this._t) }

  toast(msg) {
    clearTimeout(this._t)
    this.setState({toast: msg})
    this._t = setTimeout(() => this.setState({toast: null}), 6000)
  }

  maj(champ, valeur) { this.setState({[champ]: valeur, modifie: true}) }

  basculer(cle, canal) {
    const prefs = {...this.state.prefs, [cle]: {...this.state.prefs[cle], [canal]: !this.state.prefs[cle][canal]}}
    this.setState({prefs, modifie: true})
  }

  enregistrer = () => {
    if (!this.state.modifie) return
    this.setState({modifie: false})
    this.toast('Profil enregistré — vos préférences de notification sont appliquées immédiatement.')
  }

  render() {
    const {prefs, modifie} = this.state
    const actifs = EVENEMENTS.filter((e) => prefs[e.cle].app || prefs[e.cle].mail).length

    return (
      <>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0}}>
          <header style={{flexShrink: 0, background: '#fff', borderBottom: '1px solid #C9D4D2', padding: '16px 24px'}}>
            <h1 style={{fontSize: '22px', lineHeight: '28px', fontWeight: 700, margin: '0 0 2px'}}>Mon profil</h1>
            <div style={{fontSize: '13px', color: '#4A4A4A'}}>
              Coordonnées, préférences de notification et sécurité de votre compte.
            </div>
          </header>

          <main className="gd-contenu" style={{flex: 1, overflowY: 'auto', padding: '20px 24px 32px'}}>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 380px', gap: '16px', alignItems: 'start', maxWidth: '1200px'}}>
              <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>

                {/* Identité */}
                <div style={CARTE}>
                  <div style={ENTETE_CARTE}>
                    <h2 style={{fontSize: '15px', fontWeight: 700, margin: 0}}>Identité</h2>
                    <div style={{fontSize: '12px', color: '#4A4A4A', marginTop: '2px'}}>
                      Identifiant, rôle et services sont gérés par l’administrateur.
                    </div>
                  </div>
                  <div style={{padding: '16px 20px', display: 'flex', gap: '16px'}}>
                    <div style={{width: '64px', height: '64px', borderRadius: '50%', background: '#E7F0EE', color: '#0E5049', fontSize: '20px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                      {UTILISATEUR.initiales}
                    </div>
                    <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: '14px'}}>
                      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px'}}>
                        <div>
                          <label style={LABEL} htmlFor="pf-nom">Nom complet</label>
                          <input id="pf-nom" readOnly value={UTILISATEUR.nom} style={LECTURE} />
                        </div>
                        <div>
                          <label style={LABEL} htmlFor="pf-id">Identifiant</label>
                          <input id="pf-id" readOnly value="a.kouame" style={LECTURE} />
                        </div>
                      </div>
                      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px'}}>
                        <div>
                          <label style={LABEL} htmlFor="pf-role">Rôle</label>
                          <input id="pf-role" readOnly value={UTILISATEUR.role} style={LECTURE} />
                        </div>
                        <div>
                          <label style={LABEL} htmlFor="pf-serv">Services habilités</label>
                          <input id="pf-serv" readOnly value={UTILISATEUR.services} style={LECTURE} />
                        </div>
                      </div>
                      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px'}}>
                        <div>
                          <label style={LABEL} htmlFor="pf-mail">
                            Adresse électronique <span style={{color: '#B23B2E'}}>*</span>
                          </label>
                          <input id="pf-mail" type="email" value={this.state.mail} onChange={(e) => this.maj('mail', e.target.value)} style={CHAMP} className="ix1" />
                        </div>
                        <div>
                          <label style={LABEL} htmlFor="pf-tel">Numéro de téléphone</label>
                          <input id="pf-tel" type="tel" value={this.state.tel} onChange={(e) => this.maj('tel', e.target.value)} style={CHAMP} className="ix1" />
                        </div>
                      </div>
                      <div>
                        <label style={LABEL} htmlFor="pf-fonction">Fonction affichée</label>
                        <input id="pf-fonction" value={this.state.fonction} onChange={(e) => this.maj('fonction', e.target.value)} style={CHAMP} className="ix1" />
                        <div style={{fontSize: '12px', color: '#4A4A4A', marginTop: '4px'}}>
                          Visible par les autres utilisateurs dans les circuits de validation.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Préférences de notification */}
                <div style={CARTE}>
                  <div style={{...ENTETE_CARTE, display: 'flex', alignItems: 'center', gap: '12px'}}>
                    <div style={{flex: 1}}>
                      <h2 style={{fontSize: '15px', fontWeight: 700, margin: 0}}>Préférences de notification</h2>
                      <div style={{fontSize: '12px', color: '#4A4A4A', marginTop: '2px'}}>
                        {actifs} événement{actifs > 1 ? 's' : ''} suivi{actifs > 1 ? 's' : ''} sur {EVENEMENTS.length}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="pf-freq" style={{fontSize: '12px', fontWeight: 600, color: '#4A4A4A', marginRight: '8px'}}>
                        Fréquence des courriels
                      </label>
                      <select id="pf-freq" value={this.state.frequence} onChange={(e) => this.maj('frequence', e.target.value)}
                        style={{height: '32px', padding: '0 8px', border: '1px solid #C9D4D2', borderRadius: '6px', fontFamily: 'inherit', fontSize: '13px', background: '#fff', color: '#1C2B29'}} className="ix1">
                        <option>Immédiate</option>
                        <option>Résumé quotidien (08:00)</option>
                        <option>Résumé hebdomadaire (lundi)</option>
                      </select>
                    </div>
                  </div>
                  <table style={{width: '100%', borderCollapse: 'collapse', fontSize: '13px'}}>
                    <thead>
                      <tr style={{borderBottom: '1px solid #C9D4D2'}}>
                        <th style={{textAlign: 'left', padding: '10px 20px', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em', color: '#4A4A4A'}}>
                          Événement
                        </th>
                        <th style={{width: '110px', padding: '10px 8px', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em', color: '#4A4A4A'}}>
                          Application
                        </th>
                        <th style={{width: '110px', padding: '10px 8px', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em', color: '#4A4A4A'}}>
                          Courriel
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {EVENEMENTS.map((ev) => (
                        <tr key={ev.cle} style={{borderBottom: '1px solid #E3EAE8'}} className="ix11">
                          <td style={{padding: '10px 20px'}}>
                            <div style={{fontWeight: 600}}>{ev.label}</div>
                            <div style={{fontSize: '12px', color: '#4A4A4A', marginTop: '2px'}}>{ev.detail}</div>
                          </td>
                          <td style={{textAlign: 'center'}}>
                            <input type="checkbox" checked={prefs[ev.cle].app} onChange={() => this.basculer(ev.cle, 'app')}
                              aria-label={`${ev.label} — notification dans l’application`}
                              style={{width: '16px', height: '16px', accentColor: '#0E5049', cursor: 'pointer'}} />
                          </td>
                          <td style={{textAlign: 'center'}}>
                            <input type="checkbox" checked={prefs[ev.cle].mail} onChange={() => this.basculer(ev.cle, 'mail')}
                              aria-label={`${ev.label} — notification par courriel`}
                              style={{width: '16px', height: '16px', accentColor: '#0E5049', cursor: 'pointer'}} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div style={{display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 20px', borderTop: '1px solid #C9D4D2', background: '#FAFBFB'}}>
                    <div style={{flex: 1, fontSize: '13px', color: modifie ? '#8A5D0E' : '#4A4A4A', fontWeight: modifie ? 600 : 400}}>
                      {modifie ? 'Modifications non enregistrées' : 'Aucune modification en attente'}
                    </div>
                    <button type="button" onClick={this.enregistrer} disabled={!modifie}
                      style={{height: '36px', padding: '0 16px', borderRadius: '6px', border: 'none', background: modifie ? '#0E5049' : '#E3EAE8', color: modifie ? '#fff' : '#8AA09C', fontFamily: 'inherit', fontSize: '14px', fontWeight: 600, cursor: modifie ? 'pointer' : 'not-allowed'}}>
                      Enregistrer
                    </button>
                  </div>
                </div>
              </div>

              {/* Colonne latérale : sécurité */}
              <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                <div style={CARTE}>
                  <div style={ENTETE_CARTE}>
                    <h2 style={{fontSize: '15px', fontWeight: 700, margin: 0}}>Sécurité</h2>
                  </div>
                  <div style={{padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '14px'}}>
                    <div style={{display: 'flex', alignItems: 'flex-start', gap: '10px'}}>
                      <span style={{width: '8px', height: '8px', borderRadius: '50%', background: '#1E7A5A', marginTop: '6px', flexShrink: 0}} />
                      <div>
                        <div style={{fontSize: '13px', fontWeight: 700}}>Double authentification active</div>
                        <div style={{fontSize: '12px', color: '#4A4A4A', lineHeight: '18px'}}>
                          Application d’authentification, configurée le 12/04/2026.
                        </div>
                      </div>
                    </div>
                    <div style={{display: 'flex', alignItems: 'flex-start', gap: '10px'}}>
                      <span style={{width: '8px', height: '8px', borderRadius: '50%', background: '#C98A18', marginTop: '6px', flexShrink: 0}} />
                      <div>
                        <div style={{fontSize: '13px', fontWeight: 700}}>Mot de passe ancien de 62 jours</div>
                        <div style={{fontSize: '12px', color: '#4A4A4A', lineHeight: '18px'}}>
                          Renouvellement demandé tous les 90 jours.
                        </div>
                      </div>
                    </div>
                    <div style={{fontSize: '12px', color: '#4A4A4A', lineHeight: '18px', borderTop: '1px solid #E3EAE8', paddingTop: '12px'}}>
                      Toutes vos actions sont journalisées conformément à la loi n° 2013-450 relative à la protection des données à caractère personnel.
                    </div>
                  </div>
                </div>

                <div style={CARTE}>
                  <div style={ENTETE_CARTE}>
                    <h2 style={{fontSize: '15px', fontWeight: 700, margin: 0}}>Dernières connexions</h2>
                  </div>
                  <div>
                    {CONNEXIONS.map((c, i) => (
                      <div key={i} style={{padding: '12px 20px', borderBottom: '1px solid #E3EAE8'}}>
                        <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                          <div style={{fontSize: '13px', fontWeight: 600, flex: 1}}>{c.quand}</div>
                          {c.courante ? (
                            <span style={{display: 'inline-flex', alignItems: 'center', height: '20px', padding: '0 8px', borderRadius: '4px', background: '#E4F2EC', color: '#17604A', fontSize: '11px', fontWeight: 700}}>
                              Session courante
                            </span>
                          ) : null}
                        </div>
                        <div style={{fontSize: '12px', color: '#4A4A4A', marginTop: '2px'}}>
                          {c.appareil} · {c.ip} · {c.lieu}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{padding: '12px 20px'}}>
                    <button type="button"
                      onClick={() => this.toast('Toutes les autres sessions ont été fermées — une nouvelle authentification sera demandée sur ces appareils.')}
                      style={{height: '32px', padding: '0 12px', borderRadius: '6px', border: '1px solid #B23B2E', background: '#fff', color: '#B23B2E', fontFamily: 'inherit', fontSize: '13px', fontWeight: 600, cursor: 'pointer'}} className="ix14">
                      Fermer les autres sessions
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>

        {this.state.toast ? (
          <div role="status" style={{position: 'fixed', right: '20px', bottom: '20px', zIndex: 50, display: 'flex', alignItems: 'center', gap: '10px', width: '380px', background: '#fff', border: '1px solid #E3EAE8', borderLeft: '3px solid #1E7A5A', borderRadius: '6px', boxShadow: '0 4px 12px rgba(28,43,41,.16)', padding: '12px 14px'}}>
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
