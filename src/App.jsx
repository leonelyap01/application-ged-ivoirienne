import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Connexion from './pages/Connexion.jsx'
import TableauDeBord from './pages/TableauDeBord.jsx'
import Recherche from './pages/Recherche.jsx'
import ImportPage from './pages/ImportPage.jsx'
import FicheDocument from './pages/FicheDocument.jsx'
import PlanDeClassement from './pages/PlanDeClassement.jsx'
import CycleDeVie from './pages/CycleDeVie.jsx'
import Workflow from './pages/Workflow.jsx'
import JournalAudit from './pages/JournalAudit.jsx'
import Administration from './pages/Administration.jsx'
import SystemeDeDesign from './pages/SystemeDeDesign.jsx'
import MonProfil from './pages/MonProfil.jsx'
import MotDePasse from './pages/MotDePasse.jsx'
import MonActivite from './pages/MonActivite.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/connexion" replace />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/systeme-de-design" element={<SystemeDeDesign />} />
        <Route element={<Layout />}>
          <Route path="/tableau-de-bord" element={<TableauDeBord />} />
          <Route path="/recherche" element={<Recherche />} />
          <Route path="/import" element={<ImportPage />} />
          <Route path="/fiche-document" element={<FicheDocument />} />
          <Route path="/plan-de-classement" element={<PlanDeClassement />} />
          <Route path="/cycle-de-vie" element={<CycleDeVie />} />
          <Route path="/workflow" element={<Workflow />} />
          <Route path="/journal-audit" element={<JournalAudit />} />
          <Route path="/administration" element={<Administration />} />
          <Route path="/profil" element={<MonProfil />} />
          <Route path="/mot-de-passe" element={<MotDePasse />} />
          <Route path="/mon-activite" element={<MonActivite />} />
        </Route>
        <Route path="*" element={<Navigate to="/tableau-de-bord" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
