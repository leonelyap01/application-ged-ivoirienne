import React from 'react'
import { useNavigate } from 'react-router-dom'

const CHAMP = {width: '100%', boxSizing: 'border-box', height: '38px', padding: '0 74px 0 12px', border: '1px solid #C9D4D2', borderRadius: '6px', fontFamily: 'inherit', fontSize: '14px', color: '#1C2B29'}
const LABEL = {display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px'}

// Politique de mot de passe — à refléter côté Spring Boot lors de la validation serveur.
const REGLES = [
  {cle: 'longueur', label: 'Au moins 12 caractères', test: (v) => v.length >= 12},
  {cle: 'majuscule', label: 'Une lettre majuscule', test: (v) => /[A-ZÀ-Þ]/.test(v)},
  {cle: 'minuscule', label: 'Une lettre minuscule', test: (v) => /[a-zß-ÿ]/.test(v)},
  {cle: 'chiffre', label: 'Un chiffre', test: (v) => /\d/.test(v)},
  {cle: 'special', label: 'Un caractère spécial (!, ?, @, #…)', test: (v) => /[^\w\s]/.test(v)},
]

function Oeil({ visible }) {
  return visible ? (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M2 10s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5Z" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="10" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M4 16L16 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M2 10s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5Z" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="10" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

class MotDePasseInner extends React.Component {
  state = {actuel: '', nouveau: '', confirme: '', voir: {}, erreur: null, succes: false}

  componentWillUnmount() { clearTimeout(this._t) }

  basculerVue(champ) { this.setState({voir: {...this.state.voir, [champ]: !this.state.voir[champ]}}) }

  soumettre = (e) => {
    e.preventDefault()
    const {actuel, nouveau, confirme} = this.state
    if (!actuel) return this.setState({erreur: 'Saisissez votre mot de passe actuel.'})
    if (REGLES.some((r) => !r.test(nouveau))) return this.setState({erreur: 'Le nouveau mot de passe ne respecte pas la politique de sécurité.'})
    if (nouveau === actuel) return this.setState({erreur: 'Le nouveau mot de passe doit être différent de l’ancien.'})
    if (nouveau !== confirme) return this.setState({erreur: 'La confirmation ne correspond pas au nouveau mot de passe.'})
    this.setState({erreur: null, succes: true, actuel: '', nouveau: '', confirme: '', voir: {}})
    clearTimeout(this._t)
    this._t = setTimeout(() => this.props.navigate('/tableau-de-bord'), 4000)
  }

  champ(cle, id, label, autoComplete) {
    const visible = !!this.state.voir[cle]
    return (
      <div>
        <label style={LABEL} htmlFor={id}>{label} <span style={{color: '#B23B2E'}}>*</span></label>
        <div style={{position: 'relative'}}>
          <input
            id={id}
            type={visible ? 'text' : 'password'}
            autoComplete={autoComplete}
            value={this.state[cle]}
            onChange={(e) => this.setState({[cle]: e.target.value, erreur: null, succes: false})}
            style={CHAMP}
            className="ix1"
          />
          <button type="button" onClick={() => this.basculerVue(cle)}
            aria-label={visible ? `Masquer ${label.toLowerCase()}` : `Afficher ${label.toLowerCase()}`}
            style={{position: 'absolute', right: '8px', top: '6px', height: '26px', padding: '0 8px', display: 'inline-flex', alignItems: 'center', gap: '6px', border: 'none', borderRadius: '4px', background: 'transparent', color: '#0E5049', fontFamily: 'inherit', fontSize: '12px', fontWeight: 600, cursor: 'pointer'}}
            className="ix-notif">
            <Oeil visible={visible} />
            {visible ? 'Masquer' : 'Afficher'}
          </button>
        </div>
      </div>
    )
  }

  render() {
    const {nouveau, confirme, actuel, erreur, succes} = this.state
    const validees = REGLES.filter((r) => r.test(nouveau)).length
    const force = nouveau.length === 0 ? 0 : Math.round((validees / REGLES.length) * 100)
    const libelleForce = force === 100 ? 'Robuste' : force >= 60 ? 'Correct' : force > 0 ? 'Faible' : '—'
    const couleurForce = force === 100 ? '#1E7A5A' : force >= 60 ? '#C98A18' : '#B23B2E'
    const identiques = confirme.length > 0 && nouveau === confirme
    const pret = actuel.length > 0 && validees === REGLES.length && identiques && nouveau !== actuel

    return (
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0}}>
        <header style={{flexShrink: 0, background: '#fff', borderBottom: '1px solid #C9D4D2', padding: '16px 24px'}}>
          <h1 style={{fontSize: '22px', lineHeight: '28px', fontWeight: 700, margin: '0 0 2px'}}>Changer mon mot de passe</h1>
          <div style={{fontSize: '13px', color: '#4A4A4A'}}>
            Dernière modification il y a 62 jours · renouvellement demandé tous les 90 jours.
          </div>
        </header>

        <main className="gd-contenu" style={{flex: 1, overflowY: 'auto', padding: '20px 24px 32px'}}>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 340px', gap: '16px', alignItems: 'start', maxWidth: '980px'}}>
            <form onSubmit={this.soumettre} style={{background: '#fff', border: '1px solid #E3EAE8', borderRadius: '8px'}}>
              <div style={{padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '16px'}}>

                {succes ? (
                  <div role="status" style={{display: 'flex', gap: '10px', background: '#E4F2EC', border: '1px solid #1E7A5A', borderRadius: '6px', padding: '12px 14px'}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{flexShrink: 0, marginTop: '2px'}}>
                      <circle cx="12" cy="12" r="9" stroke="#17604A" strokeWidth="2" />
                      <path d="M8 12.5l2.5 2.5L16 9.5" stroke="#17604A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div style={{fontSize: '13px', lineHeight: '19px'}}>
                      <strong style={{fontWeight: 700}}>Mot de passe modifié.</strong> Vos autres sessions ont été fermées ;
                      l’opération est journalisée. Retour au tableau de bord dans quelques secondes.
                    </div>
                  </div>
                ) : null}

                {erreur ? (
                  <div role="alert" style={{display: 'flex', gap: '10px', background: '#F9E9E6', border: '1px solid #B23B2E', borderRadius: '6px', padding: '12px 14px'}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{flexShrink: 0, marginTop: '2px'}}>
                      <path d="M12 8v5" stroke="#B23B2E" strokeWidth="2.4" strokeLinecap="round" />
                      <circle cx="12" cy="16.6" r="1.4" fill="#B23B2E" />
                      <circle cx="12" cy="12" r="9" stroke="#B23B2E" strokeWidth="2" />
                    </svg>
                    <div style={{fontSize: '13px', lineHeight: '19px'}}>{erreur}</div>
                  </div>
                ) : null}

                {this.champ('actuel', 'mp-actuel', 'Mot de passe actuel', 'current-password')}

                <div style={{borderTop: '1px solid #E3EAE8', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '16px'}}>
                  {this.champ('nouveau', 'mp-nouveau', 'Nouveau mot de passe', 'new-password')}

                  <div>
                    <div style={{display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px'}}>
                      <div style={{flex: 1, height: '6px', background: '#E3EAE8', borderRadius: '3px', overflow: 'hidden'}}>
                        <div style={{width: `${force}%`, height: '6px', background: couleurForce, borderRadius: '3px', transition: 'width .2s'}} />
                      </div>
                      <div style={{fontSize: '12px', fontWeight: 700, color: force ? couleurForce : '#6B7E7B', width: '58px', textAlign: 'right'}}>
                        {libelleForce}
                      </div>
                    </div>
                    <ul style={{listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 12px'}}>
                      {REGLES.map((r) => {
                        const ok = r.test(nouveau)
                        return (
                          <li key={r.cle} style={{display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: ok ? '#17604A' : '#4A4A4A'}}>
                            <span aria-hidden="true" style={{width: '14px', height: '14px', borderRadius: '50%', flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: ok ? '#E4F2EC' : '#EDF1F0', color: ok ? '#17604A' : '#8AA09C', fontSize: '10px', fontWeight: 700}}>
                              {ok ? '✓' : '·'}
                            </span>
                            {r.label}
                          </li>
                        )
                      })}
                    </ul>
                  </div>

                  {this.champ('confirme', 'mp-confirme', 'Confirmer le nouveau mot de passe', 'new-password')}
                  {confirme.length > 0 ? (
                    <div style={{fontSize: '12px', fontWeight: 600, color: identiques ? '#17604A' : '#B23B2E', marginTop: '-8px'}}>
                      {identiques ? 'Les deux saisies correspondent.' : 'Les deux saisies diffèrent.'}
                    </div>
                  ) : null}
                </div>
              </div>

              <div style={{display: 'flex', alignItems: 'center', gap: '8px', padding: '14px 20px', borderTop: '1px solid #C9D4D2', background: '#FAFBFB'}}>
                <button type="submit" disabled={!pret}
                  style={{height: '36px', padding: '0 16px', borderRadius: '6px', border: 'none', background: pret ? '#0E5049' : '#E3EAE8', color: pret ? '#fff' : '#8AA09C', fontFamily: 'inherit', fontSize: '14px', fontWeight: 600, cursor: pret ? 'pointer' : 'not-allowed'}}>
                  Modifier le mot de passe
                </button>
                <button type="button" onClick={() => this.props.navigate('/tableau-de-bord')}
                  style={{height: '36px', padding: '0 12px', borderRadius: '6px', border: 'none', background: 'transparent', color: '#0E5049', fontFamily: 'inherit', fontSize: '14px', fontWeight: 600, cursor: 'pointer'}} className="ix3">
                  Annuler
                </button>
              </div>
            </form>

            <div style={{background: '#fff', border: '1px solid #E3EAE8', borderRadius: '8px'}}>
              <div style={{padding: '16px 20px', borderBottom: '1px solid #E3EAE8'}}>
                <h2 style={{fontSize: '15px', fontWeight: 700, margin: 0}}>Bonnes pratiques</h2>
              </div>
              <div style={{padding: '16px 20px', fontSize: '13px', color: '#4A4A4A', lineHeight: '20px'}}>
                <p style={{margin: '0 0 12px'}}>
                  Préférez une phrase de passe longue et facile à retenir plutôt qu’une suite courte et complexe.
                </p>
                <p style={{margin: '0 0 12px'}}>
                  N’utilisez pas ce mot de passe sur un autre service, et ne le communiquez à personne — aucun
                  administrateur ne vous le demandera.
                </p>
                <p style={{margin: 0}}>
                  Le changement ferme vos autres sessions et est inscrit au journal d’audit, comme toute action
                  touchant à la sécurité du compte.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    )
  }
}

export default function MotDePasse(props) {
  const navigate = useNavigate()
  return <MotDePasseInner navigate={navigate} {...props} />
}
