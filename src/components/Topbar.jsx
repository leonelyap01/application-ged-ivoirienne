import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

// Utilisateur connecté — à remplacer par la session renvoyée par Spring Boot.
export const UTILISATEUR = {
  nom: 'KOUAMÉ Adjoua',
  initiales: 'KA',
  role: 'Archiviste',
  mail: 'a.kouame@entreprise.ci',
  services: 'Archives, Finance',
}

// Notifications de démonstration, alignées sur les données des autres écrans.
const NOTIFICATIONS = [
  { id: 1, type: 'validation', titre: '7 documents attendent votre validation',
    detail: 'Dont FIN-2026-00516 — Facture TOTAL CI, à traiter sous 2 jours.',
    quand: 'il y a 12 min', route: '/workflow', accent: '#E2674C' },
  { id: 2, type: 'echeance', titre: '48 documents échus sous 30 jours',
    detail: 'DUA atteinte — un bordereau d’élimination peut être préparé.',
    quand: 'il y a 1 h', route: '/cycle-de-vie', accent: '#B23B2E' },
  { id: 3, type: 'import', titre: 'Doublon détecté à l’import',
    detail: 'Facture_TOTAL_juin2026.pdf a la même empreinte que FIN-2026-00508.',
    quand: 'il y a 2 h', route: '/import', accent: '#C98A18' },
  { id: 4, type: 'audit', titre: '3 tentatives de connexion échouées',
    detail: 'Compte s.diallo — verrouillage temporaire appliqué.',
    quand: 'hier 09:38', route: '/journal-audit', accent: '#47546E' },
  { id: 5, type: 'bordereau', titre: 'Bordereau BE-2026-014 validé',
    detail: 'YAO Serge Patrick a validé le bordereau d’élimination.',
    quand: 'hier 16:04', route: '/cycle-de-vie', accent: '#1E7A5A' },
]

function IconeCloche() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      {/* Corps de la cloche : épaules arrondies, jupe évasée, battant détaché. */}
      <path
        d="M10 3.2c-2.7 0-4.8 2.1-4.8 4.8 0 2.4-.3 3.8-1.1 4.9-.3.4 0 .9.5.9h10.8c.5 0 .8-.5.5-.9-.8-1.1-1.1-2.5-1.1-4.9 0-2.7-2.1-4.8-4.8-4.8Z"
        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M8.3 16.1a1.8 1.8 0 0 0 3.4 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M10 3.2V1.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function Chevron({ ouvert }) {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"
      style={{transform: ouvert ? 'rotate(180deg)' : 'none', transition: 'transform .15s'}}>
      <path d="M4 6.5L8 10.5L12 6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const MENU_UTILISATEUR = [
  { cle: 'profil', label: 'Mon profil', detail: 'Coordonnées et préférences de notification', route: '/profil' },
  { cle: 'motdepasse', label: 'Changer mon mot de passe', detail: 'Dernière modification il y a 62 jours', route: '/mot-de-passe' },
  { cle: 'activite', label: 'Mon activité', detail: 'Mes dépôts, mes recherches enregistrées', route: '/mon-activite' },
]

export default function Topbar({ onOuvrirNav }) {
  const navigate = useNavigate()
  const [ouvert, setOuvert] = useState(null) // 'notifications' | 'profil' | null
  const [lues, setLues] = useState({})
  const zone = useRef(null)

  // Fermeture au clic extérieur et à la touche Échap.
  useEffect(() => {
    if (!ouvert) return undefined
    const clic = (e) => { if (zone.current && !zone.current.contains(e.target)) setOuvert(null) }
    const touche = (e) => { if (e.key === 'Escape') setOuvert(null) }
    document.addEventListener('mousedown', clic)
    document.addEventListener('keydown', touche)
    return () => {
      document.removeEventListener('mousedown', clic)
      document.removeEventListener('keydown', touche)
    }
  }, [ouvert])

  const nonLues = NOTIFICATIONS.filter((n) => !lues[n.id])
  const bascule = (panneau) => setOuvert(ouvert === panneau ? null : panneau)

  const ouvrirNotification = (n) => {
    setLues({ ...lues, [n.id]: true })
    setOuvert(null)
    navigate(n.route)
  }

  return (
    <div ref={zone} className="gd-topbar" style={{height: '52px', flexShrink: 0, background: '#fff', borderBottom: '1px solid #E3EAE8', display: 'flex', alignItems: 'center', gap: '8px', padding: '0 24px', position: 'relative', zIndex: 30}}>
      {/* ---- Ouverture de la navigation (tablette et mobile) ---- */}
      <button
        type="button"
        className="gd-burger ix-top"
        onClick={onOuvrirNav}
        aria-label="Ouvrir la navigation"
        style={{width: '34px', height: '34px', alignItems: 'center', justifyContent: 'center', border: 'none', borderRadius: '6px', background: 'transparent', color: '#0E5049', cursor: 'pointer', padding: 0}}>
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
      <div style={{flex: 1}} />
      {/* ---- Notifications ---- */}
      <div style={{position: 'relative'}}>
        <button
          type="button"
          onClick={() => bascule('notifications')}
          aria-haspopup="true"
          aria-expanded={ouvert === 'notifications'}
          aria-label={nonLues.length ? `Notifications, ${nonLues.length} non lues` : 'Notifications'}
          className="ix-top"
          style={{position: 'relative', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', borderRadius: '8px', background: ouvert === 'notifications' ? '#E7F0EE' : 'transparent', color: '#0E5049', cursor: 'pointer', padding: 0}}
        >
          <IconeCloche />
          {nonLues.length > 0 ? (
            <span
              aria-hidden="true"
              style={{position: 'absolute', top: '4px', right: '4px', transform: 'translate(40%, -40%)', minWidth: '16px', height: '16px', padding: nonLues.length > 9 ? '0 4px' : 0, borderRadius: '8px', background: '#C4472B', color: '#fff', fontSize: '10px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontVariantNumeric: 'tabular-nums', boxShadow: '0 0 0 2px #fff'}}>
              {nonLues.length > 9 ? '9+' : nonLues.length}
            </span>
          ) : null}
        </button>

        {ouvert === 'notifications' ? (
          <div role="dialog" aria-label="Notifications" className="gd-panneau" style={{position: 'absolute', top: '42px', right: 0, width: '380px', background: '#fff', border: '1px solid #E3EAE8', borderRadius: '8px', boxShadow: '0 8px 24px rgba(28,43,41,.16)', overflow: 'hidden'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 14px', borderBottom: '1px solid #E3EAE8'}}>
              <div style={{fontSize: '14px', fontWeight: 700, flex: 1}}>Notifications</div>
              {nonLues.length > 0 ? (
                <button type="button" onClick={() => setLues(Object.fromEntries(NOTIFICATIONS.map((n) => [n.id, true])))}
                  style={{border: 'none', background: 'transparent', font: 'inherit', fontSize: '12px', fontWeight: 600, color: '#0E5049', cursor: 'pointer', padding: 0}} className="ix2">
                  Tout marquer comme lu
                </button>
              ) : (
                <span style={{fontSize: '12px', color: '#6B7E7B'}}>Tout est lu</span>
              )}
            </div>
            <div style={{maxHeight: '360px', overflowY: 'auto'}}>
              {NOTIFICATIONS.map((n) => {
                const lue = !!lues[n.id]
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => ouvrirNotification(n)}
                    className="ix-notif"
                    style={{display: 'flex', gap: '10px', width: '100%', textAlign: 'left', padding: '12px 14px', border: 'none', borderBottom: '1px solid #E3EAE8', background: lue ? '#fff' : '#F4F7F6', font: 'inherit', cursor: 'pointer'}}
                  >
                    <span style={{width: '8px', height: '8px', borderRadius: '50%', background: lue ? '#C9D4D2' : n.accent, flexShrink: 0, marginTop: '5px'}} />
                    <span style={{minWidth: 0, flex: 1}}>
                      <span style={{display: 'block', fontSize: '13px', fontWeight: lue ? 600 : 700, color: '#1C2B29'}}>{n.titre}</span>
                      <span style={{display: 'block', fontSize: '12px', color: '#4A4A4A', lineHeight: '17px', marginTop: '2px'}}>{n.detail}</span>
                      <span style={{display: 'block', fontSize: '11px', color: '#6B7E7B', marginTop: '4px'}}>{n.quand}</span>
                    </span>
                  </button>
                )
              })}
            </div>
            <div style={{padding: '10px 14px', background: '#FAFBFB'}}>
              <button type="button" onClick={() => { setOuvert(null); navigate('/journal-audit') }}
                style={{border: 'none', background: 'transparent', font: 'inherit', fontSize: '13px', fontWeight: 600, color: '#0E5049', cursor: 'pointer', padding: 0}} className="ix2">
                {'Voir toute l’activité dans le journal d’audit →'}
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {/* ---- Profil ---- */}
      <div style={{position: 'relative'}}>
        <button
          type="button"
          onClick={() => bascule('profil')}
          aria-haspopup="true"
          aria-expanded={ouvert === 'profil'}
          className="ix-top"
          style={{display: 'flex', alignItems: 'center', gap: '8px', height: '38px', padding: '0 8px', border: 'none', borderRadius: '6px', background: ouvert === 'profil' ? '#E7F0EE' : 'transparent', font: 'inherit', color: '#1C2B29', cursor: 'pointer'}}
        >
          <span style={{width: '28px', height: '28px', borderRadius: '50%', background: '#E7F0EE', color: '#0E5049', fontSize: '11px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
            {UTILISATEUR.initiales}
          </span>
          <span className="gd-profil-texte" style={{textAlign: 'left', lineHeight: '15px'}}>
            <span style={{display: 'block', fontSize: '13px', fontWeight: 700}}>{UTILISATEUR.nom}</span>
            <span style={{display: 'block', fontSize: '11px', color: '#4A4A4A'}}>{UTILISATEUR.role}</span>
          </span>
          <span className="gd-profil-texte" style={{color: '#6B7E7B', display: 'flex'}}><Chevron ouvert={ouvert === 'profil'} /></span>
        </button>

        {ouvert === 'profil' ? (
          <div role="menu" aria-label="Menu du profil" className="gd-panneau" style={{position: 'absolute', top: '46px', right: 0, width: '300px', background: '#fff', border: '1px solid #E3EAE8', borderRadius: '8px', boxShadow: '0 8px 24px rgba(28,43,41,.16)', overflow: 'hidden'}}>
            <div style={{display: 'flex', gap: '10px', padding: '14px', borderBottom: '1px solid #E3EAE8'}}>
              <span style={{width: '38px', height: '38px', borderRadius: '50%', background: '#E7F0EE', color: '#0E5049', fontSize: '13px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                {UTILISATEUR.initiales}
              </span>
              <div style={{minWidth: 0}}>
                <div style={{fontSize: '13px', fontWeight: 700}}>{UTILISATEUR.nom}</div>
                <div style={{fontSize: '12px', color: '#4A4A4A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{UTILISATEUR.mail}</div>
                <div style={{display: 'inline-flex', alignItems: 'center', height: '20px', padding: '0 8px', marginTop: '6px', borderRadius: '4px', background: '#E7F0EE', color: '#0E5049', fontSize: '11px', fontWeight: 700}}>
                  {UTILISATEUR.role} · {UTILISATEUR.services}
                </div>
              </div>
            </div>
            <div style={{padding: '6px 0'}}>
              {MENU_UTILISATEUR.map((item) => (
                <button key={item.cle} type="button" role="menuitem" className="ix-notif"
                  onClick={() => { setOuvert(null); navigate(item.route) }}
                  style={{display: 'block', width: '100%', textAlign: 'left', padding: '9px 14px', border: 'none', background: 'transparent', font: 'inherit', cursor: 'pointer'}}>
                  <span style={{display: 'block', fontSize: '13px', fontWeight: 600, color: '#1C2B29'}}>{item.label}</span>
                  <span style={{display: 'block', fontSize: '12px', color: '#6B7E7B'}}>{item.detail}</span>
                </button>
              ))}
            </div>
            <div style={{borderTop: '1px solid #E3EAE8', padding: '6px 0'}}>
              <button type="button" role="menuitem" className="ix-notif"
                onClick={() => { setOuvert(null); navigate('/connexion') }}
                style={{display: 'block', width: '100%', textAlign: 'left', padding: '10px 14px', border: 'none', background: 'transparent', font: 'inherit', fontSize: '13px', fontWeight: 600, color: '#B23B2E', cursor: 'pointer'}}>
                Se déconnecter
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
