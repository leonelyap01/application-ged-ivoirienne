import React, { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import Topbar, { UTILISATEUR } from './Topbar.jsx'

const ICONS = {
  tableau: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9" y="1.5" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <rect x="1.5" y="9" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9" y="9" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  ),
  recherche: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  import: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 10V2m0 0L5 5m3-3l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  plan: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M1.5 4.5A1.5 1.5 0 0 1 3 3h3l1.5 2H13a1.5 1.5 0 0 1 1.5 1.5V12A1.5 1.5 0 0 1 13 13.5H3A1.5 1.5 0 0 1 1.5 12V4.5Z" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  ),
  cycle: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 4.5V8l2.5 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  workflow: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 4h8M2 8h8M2 12h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M11 11.5l1.5 1.5L15 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  admin: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 5h12M2 11h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="6" cy="5" r="1.8" fill="#0E5049" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="10.5" cy="11" r="1.8" fill="#0E5049" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  ),
  journal: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="3" y="1.5" width="10" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M5.5 5h5M5.5 8h5M5.5 11h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
}

const NAV = [
  { to: '/tableau-de-bord', label: 'Tableau de bord', icon: ICONS.tableau },
  { to: '/recherche', label: 'Recherche', icon: ICONS.recherche },
  { to: '/import', label: 'Import', icon: ICONS.import },
  { to: '/plan-de-classement', label: 'Plan de classement', icon: ICONS.plan },
  { to: '/cycle-de-vie', label: 'Cycle de vie', icon: ICONS.cycle },
  { to: '/workflow', label: 'Workflow', icon: ICONS.workflow, badge: 7 },
  { to: '/administration', label: 'Administration', icon: ICONS.admin },
  { to: '/journal-audit', label: "Journal d'audit", icon: ICONS.journal },
]

const linkStyle = (isActive) => ({
  display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 16px',
  fontSize: '13px', textDecoration: 'none',
  color: isActive ? '#fff' : '#CFE0DD',
  fontWeight: isActive ? 700 : 600,
  background: isActive ? 'rgba(255,255,255,.1)' : 'transparent',
  boxShadow: isActive ? 'inset 3px 0 0 #E2674C' : 'none',
})

function Badge({ value }) {
  return (
    <span style={{minWidth: '18px', height: '18px', padding: '0 5px', borderRadius: '9px', background: '#E2674C', color: '#fff', fontSize: '11px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontVariantNumeric: 'tabular-nums'}}>
      {value}
    </span>
  )
}

export function Sidebar({ ouvert = false, onFermer }) {
  return (
    <aside
      className={`gd-sidebar${ouvert ? ' gd-sidebar-ouverte' : ''}`}
      aria-hidden={undefined}
      style={{width: '232px', flexShrink: 0, background: '#0E5049', display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh', zIndex: 45}}>
      <button
        type="button"
        className="gd-fermer-nav"
        onClick={onFermer}
        aria-label="Fermer la navigation"
        style={{position: 'absolute', top: '12px', right: '12px', width: '32px', height: '32px', border: 'none', borderRadius: '6px', background: 'rgba(255,255,255,.12)', color: '#fff', fontSize: '18px', lineHeight: 1, cursor: 'pointer'}}>
        ×
      </button>
      <div style={{display: 'flex', alignItems: 'center', gap: '10px', padding: '16px', borderBottom: '1px solid rgba(255,255,255,.12)'}}>
        <div style={{width: '28px', height: '28px', background: '#fff', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0E5049', fontWeight: 800, fontSize: '12px'}}>
          GA
        </div>
        <div>
          <div style={{color: '#fff', fontSize: '13px', fontWeight: 700}}>GED Archives</div>
          <div style={{color: '#9FBAB5', fontSize: '11px'}}>Service Archives</div>
        </div>
      </div>
      <nav aria-label="Navigation principale" style={{display: 'flex', flexDirection: 'column', padding: '8px 0', flex: 1}}>
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onFermer}
            className={({ isActive }) => (isActive ? undefined : 'ix30')}
            style={({ isActive }) => ({
              ...linkStyle(isActive),
              ...(item.badge ? { justifyContent: 'space-between' } : {}),
            })}
          >
            {item.badge ? (
              <>
                <span style={{display: 'flex', alignItems: 'center', gap: '10px'}}>{item.icon}{item.label}</span>
                <Badge value={item.badge} />
              </>
            ) : (
              <>{item.icon}{item.label}</>
            )}
          </NavLink>
        ))}
      </nav>
      <div style={{borderTop: '1px solid rgba(255,255,255,.12)', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '10px'}}>
        <div style={{width: '32px', height: '32px', borderRadius: '50%', background: '#E7F0EE', color: '#0E5049', fontSize: '12px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
          {UTILISATEUR.initiales}
        </div>
        <div style={{minWidth: 0, flex: 1}}>
          <div style={{color: '#fff', fontSize: '13px', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
            {UTILISATEUR.nom}
          </div>
          <div style={{color: '#9FBAB5', fontSize: '11px'}}>{UTILISATEUR.role}</div>
        </div>
      </div>
    </aside>
  )
}

export default function Layout() {
  const [navOuverte, setNavOuverte] = useState(false)
  const { pathname } = useLocation()

  // Le tiroir se referme au changement d'écran et à la touche Échap.
  useEffect(() => { setNavOuverte(false) }, [pathname])
  useEffect(() => {
    if (!navOuverte) return undefined
    const touche = (e) => { if (e.key === 'Escape') setNavOuverte(false) }
    document.addEventListener('keydown', touche)
    return () => document.removeEventListener('keydown', touche)
  }, [navOuverte])

  return (
    <div className="gd-app" style={{display: 'flex', height: '100vh', overflow: 'auto', fontSize: '14px'}}>
      <Sidebar ouvert={navOuverte} onFermer={() => setNavOuverte(false)} />
      {navOuverte ? (
        <div
          className="gd-voile"
          onClick={() => setNavOuverte(false)}
          aria-hidden="true"
          style={{position: 'fixed', inset: 0, background: 'rgba(28,43,41,.45)', zIndex: 40}}
        />
      ) : null}
      <div style={{flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', height: '100vh'}}>
        <Topbar onOuvrirNav={() => setNavOuverte(true)} />
        <div style={{flex: 1, minWidth: 0, minHeight: 0, display: 'flex'}}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
