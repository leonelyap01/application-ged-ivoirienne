import React from 'react'
import { useNavigate } from 'react-router-dom'

class ConnexionInner extends React.Component {

    state = { ecran:null, mdpVisible:false, enCours:false, oubliEnvoye:false };
    componentWillUnmount(){ clearTimeout(this._t); }
    renderVals(){
      const ecran = this.state.ecran ?? (this.props.ecran ?? 'identifiants');
      const erreurIdent = ecran === 'identifiants' && (this.props.erreur ?? 'aucune') === 'identifiants incorrects';
      const erreur2fa = ecran === 'code 2FA' && (this.props.erreur ?? 'aucune') === 'code 2FA invalide';
      const code = erreur2fa ? ['4','1','8','2','0','5'] : ['','','','','',''];
      const cases2fa = code.map((v,i) => ({ i: i+1, v, bd: erreur2fa ? '#B23B2E' : '#C9D4D2' }));
      const go = e => { if (e) e.preventDefault(); };
      return {
        isIdent: ecran === 'identifiants', isOubli: ecran === 'mot de passe oublié',
        is2fa: ecran === 'code 2FA', isVerrou: ecran === 'compte verrouillé',
        erreurIdent, erreur2fa, cases2fa,
        champBd: erreurIdent ? '#B23B2E' : '#C9D4D2',
        mdpType: this.state.mdpVisible ? 'text' : 'password',
        mdpLabel: this.state.mdpVisible ? 'Masquer' : 'Afficher',
        onToggleMdp: () => this.setState({mdpVisible: !this.state.mdpVisible}),
        enCours: this.state.enCours, btnConnexion: this.state.enCours ? 'Connexion…' : 'Se connecter',
        onSubmitIdent: e => { go(e); this.setState({enCours:true}); clearTimeout(this._t);
          this._t = setTimeout(() => this.setState({enCours:false, ecran:'code 2FA'}), 900); },
        onOubli: () => this.setState({ecran:'mot de passe oublié', oubliEnvoye:false}),
        onRetourIdent: () => this.setState({ecran:'identifiants'}),
        oubliEnvoye: this.state.oubliEnvoye,
        onSubmitOubli: e => { go(e); this.setState({oubliEnvoye:true}); },
        onSubmit2fa: e => { go(e); this.setState({enCours:true}); clearTimeout(this._t);
          this._t = setTimeout(() => this.props.navigate('/tableau-de-bord'), 700); }
      };
    }
  
  render() {
    const $ = this.renderVals();
    return (
      <div data-screen-label="Connexion" style={{display: "flex", minHeight: "100vh", fontSize: "14px"}}>
        <section aria-label="Présentation" style={{width: "44%", minWidth: "420px", background: "#0E5049", padding: "48px", display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
          <div style={{display: "flex", alignItems: "center", gap: "12px"}}>
            <div style={{width: "36px", height: "36px", background: "#fff", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", color: "#0E5049", fontWeight: "800", fontSize: "15px"}}>
              GA
            </div>
            {' '}
            <div>
              <div style={{color: "#fff", fontSize: "15px", fontWeight: "700"}}>
                GED Archives
              </div>
              <div style={{color: "#9FBAB5", fontSize: "12px"}}>Service Archives</div>
            </div>
          </div>
          {' '}
          <div style={{maxWidth: "420px"}}>
            <h1 style={{color: "#fff", fontSize: "34px", lineHeight: "42px", fontWeight: "800", margin: "0 0 14px"}}>
              {"Le fonds documentaire de l'entreprise, en un seul endroit."}
            </h1>
            {' '}
            <p style={{color: "#CFE0DD", fontSize: "15px", lineHeight: "24px", margin: "0 0 32px"}}>
              {"Centraliser, retrouver, sécuriser et tracer l'ensemble des documents, dans le respect des durées légales de conservation."}
            </p>
            {' '}
            <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px 24px", borderTop: "1px solid rgba(255,255,255,.14)", paddingTop: "24px"}}>
              <div>
                <div style={{color: "#fff", fontSize: "24px", fontWeight: "800", fontVariantNumeric: "tabular-nums"}}>
                  487 512
                </div>
                <div style={{color: "#9FBAB5", fontSize: "13px"}}>documents archivés</div>
              </div>
              {' '}
              <div>
                <div style={{color: "#fff", fontSize: "24px", fontWeight: "800", fontVariantNumeric: "tabular-nums"}}>
                  {"< 2 s"}
                </div>
                <div style={{color: "#9FBAB5", fontSize: "13px"}}>temps de recherche</div>
              </div>
              {' '}
              <div>
                <div style={{color: "#fff", fontSize: "24px", fontWeight: "800", fontVariantNumeric: "tabular-nums"}}>
                  200
                </div>
                <div style={{color: "#9FBAB5", fontSize: "13px"}}>utilisateurs déclarés</div>
              </div>
              {' '}
              <div>
                <div style={{color: "#fff", fontSize: "24px", fontWeight: "800", fontVariantNumeric: "tabular-nums"}}>
                  99,5 %
                </div>
                <div style={{color: "#9FBAB5", fontSize: "13px"}}>
                  disponibilité en heures ouvrées
                </div>
              </div>
            </div>
          </div>
          {' '}
          <div style={{color: "#9FBAB5", fontSize: "12px", lineHeight: "18px", maxWidth: "440px"}}>
            Vos actions sont journalisées conformément à la loi n° 2013-450 relative à la protection des données à caractère personnel. Échanges chiffrés TLS 1.3.
          </div>
        </section>
        {' '}
        <section aria-label="Authentification" style={{flex: "1", display: "flex", alignItems: "center", justifyContent: "center", padding: "48px 40px"}}>
          <div style={{width: "100%", maxWidth: "400px"}}>
            {$.isIdent ? (
              <div>
                <h2 style={{fontSize: "24px", lineHeight: "32px", fontWeight: "800", margin: "0 0 6px"}}>
                  Connexion
                </h2>
                {' '}
                <p style={{fontSize: "14px", color: "#4A4A4A", margin: "0 0 24px"}}>
                  {"Utilisez votre identifiant d'annuaire d'entreprise."}
                </p>
                {' '}
                {$.erreurIdent ? (
                  <div role="alert" style={{display: "flex", gap: "10px", background: "#F9E9E6", border: "1px solid #B23B2E", borderRadius: "6px", padding: "12px 14px", marginBottom: "20px"}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{flexShrink: "0", marginTop: "2px"}}>
                      <path d="M12 8v5" stroke="#B23B2E" strokeWidth="2.4" strokeLinecap="round" />
                      <circle cx="12" cy="16.6" r="1.4" fill="#B23B2E" />
                      <circle cx="12" cy="12" r="9" stroke="#B23B2E" strokeWidth="2" />
                    </svg>
                    {' '}
                    <div style={{fontSize: "13px", lineHeight: "19px"}}>
                      <strong style={{fontWeight: "700"}}>Identifiant ou mot de passe incorrect.</strong>
                      <br />
                      Il vous reste 2 tentatives avant le verrouillage temporaire du compte (15 minutes).
                    </div>
                  </div>
                ) : null}
                {' '}
                <form onSubmit={$.onSubmitIdent} style={{display: "flex", flexDirection: "column", gap: "16px"}}>
                  <div>
                    <label htmlFor="cx-id" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                      Identifiant
                    </label>
                    {' '}
                    <input id="cx-id" autoComplete="username" defaultValue="a.kouame" style={{width: "100%", boxSizing: "border-box", height: "40px", padding: "0 12px", border: `1px solid ${$.champBd}`, borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", color: "#1C2B29", background: "#fff"}} className="ix1" />
                  </div>
                  {' '}
                  <div>
                    <div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "6px"}}>
                      <label htmlFor="cx-mdp" style={{fontSize: "13px", fontWeight: "600"}}>
                        Mot de passe
                      </label>
                      {' '}
                      <button type="button" onClick={$.onOubli} style={{border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", color: "#0E5049", cursor: "pointer", padding: "0"}} className="ix2">
                        Mot de passe oublié ?
                      </button>
                    </div>
                    {' '}
                    <div style={{position: "relative"}}>
                      <input id="cx-mdp" type={$.mdpType} autoComplete="current-password" defaultValue="ArchivesCI2026" style={{width: "100%", boxSizing: "border-box", height: "40px", padding: "0 76px 0 12px", border: `1px solid ${$.champBd}`, borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", color: "#1C2B29", background: "#fff"}} className="ix1" />
                      {' '}
                      <button type="button" onClick={$.onToggleMdp} style={{position: "absolute", right: "6px", top: "6px", height: "28px", padding: "0 10px", border: "none", borderRadius: "6px", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                        {$.mdpLabel}
                      </button>
                    </div>
                  </div>
                  {' '}
                  <label style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", cursor: "pointer"}}>
                    <input type="checkbox" style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                    Se souvenir de cet appareil pendant 30 jours
                  </label>
                  {' '}
                  <button type="submit" style={{height: "44px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "15px", fontWeight: "700", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px"}} className="ix4">
                    {$.enCours ? (
                      <span style={{width: "16px", height: "16px", border: "2px solid rgba(255,255,255,.4)", borderTopColor: "#fff", borderRadius: "50%", animation: "c-spin .8s linear infinite"}} />
                    ) : null}
                    {" "}{$.btnConnexion}
                  </button>
                  {' '}
                  <div style={{display: "flex", alignItems: "center", gap: "12px", margin: "4px 0"}}>
                    <div style={{flex: "1", height: "1px", background: "#E3EAE8"}} />
                    <div style={{fontSize: "12px", color: "#6B7E7B"}}>ou</div>
                    <div style={{flex: "1", height: "1px", background: "#E3EAE8"}} />
                  </div>
                  {' '}
                  <button type="button" style={{height: "40px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                    {"Authentification unique (annuaire d'entreprise)"}
                  </button>
                </form>
              </div>
            ) : null}
            {' '}
            {$.isOubli ? (
              <div>
                <button onClick={$.onRetourIdent} style={{border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", color: "#0E5049", cursor: "pointer", padding: "0", marginBottom: "16px"}} className="ix2">
                  ‹ Retour à la connexion
                </button>
                {' '}
                <h2 style={{fontSize: "24px", lineHeight: "32px", fontWeight: "800", margin: "0 0 6px"}}>
                  Mot de passe oublié
                </h2>
                {' '}
                <p style={{fontSize: "14px", color: "#4A4A4A", lineHeight: "21px", margin: "0 0 24px"}}>
                  Saisissez votre identifiant. Un lien de réinitialisation à usage unique, valable 30 minutes, sera envoyé à votre adresse professionnelle.
                </p>
                {' '}
                {$.oubliEnvoye ? (
                  <div role="status" style={{display: "flex", gap: "10px", background: "#E4F2EC", border: "1px solid #1E7A5A", borderRadius: "6px", padding: "12px 14px", marginBottom: "20px"}}>
                    <div style={{fontSize: "13px", lineHeight: "19px"}}>
                      <strong style={{fontWeight: "700"}}>Lien envoyé.</strong>
                      <br />
                      {"Un courriel a été adressé à a.kouame@entreprise.ci. Vérifiez vos courriers indésirables si vous ne le recevez pas d'ici quelques minutes."}
                    </div>
                  </div>
                ) : null}
                {' '}
                <form onSubmit={$.onSubmitOubli} style={{display: "flex", flexDirection: "column", gap: "16px"}}>
                  <div>
                    <label htmlFor="cx-oubli" style={{display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px"}}>
                      Identifiant
                    </label>
                    {' '}
                    <input id="cx-oubli" defaultValue="a.kouame" style={{width: "100%", boxSizing: "border-box", height: "40px", padding: "0 12px", border: "1px solid #C9D4D2", borderRadius: "6px", fontFamily: "inherit", fontSize: "14px", color: "#1C2B29", background: "#fff"}} className="ix1" />
                  </div>
                  {' '}
                  <button type="submit" style={{height: "44px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "15px", fontWeight: "700", cursor: "pointer"}} className="ix5">
                    Envoyer le lien
                  </button>
                  {' '}
                  <div style={{fontSize: "12px", color: "#4A4A4A", lineHeight: "18px"}}>
                    En cas de difficulté, contactez la DSI au poste 2140 ou par courriel à support.ged@entreprise.ci.
                  </div>
                </form>
              </div>
            ) : null}
            {' '}
            {$.is2fa ? (
              <div>
                <button onClick={$.onRetourIdent} style={{border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", color: "#0E5049", cursor: "pointer", padding: "0", marginBottom: "16px"}} className="ix2">
                  ‹ Changer de compte
                </button>
                {' '}
                <h2 style={{fontSize: "24px", lineHeight: "32px", fontWeight: "800", margin: "0 0 6px"}}>
                  Vérification en deux étapes
                </h2>
                {' '}
                <p style={{fontSize: "14px", color: "#4A4A4A", lineHeight: "21px", margin: "0 0 20px"}}>
                  {"Saisissez le code à 6 chiffres généré par votre application d'authentification pour le compte "}
                  <strong style={{color: "#1C2B29", fontWeight: "600"}}>a.kouame</strong>
                  .
                </p>
                {' '}
                {$.erreur2fa ? (
                  <div role="alert" style={{display: "flex", gap: "10px", background: "#F9E9E6", border: "1px solid #B23B2E", borderRadius: "6px", padding: "12px 14px", marginBottom: "20px"}}>
                    <div style={{fontSize: "13px", lineHeight: "19px"}}>
                      <strong style={{fontWeight: "700"}}>Code incorrect ou expiré.</strong>
                      <br />
                      {"Un code reste valable 30 secondes. Vérifiez l'heure de votre appareil."}
                    </div>
                  </div>
                ) : null}
                {' '}
                <form onSubmit={$.onSubmit2fa}>
                  <div style={{display: "flex", gap: "8px", marginBottom: "16px"}}>
                    {$.cases2fa.map((c, cIdx) => (
                      <input key={cIdx} aria-label={`Chiffre ${c.i} du code`} maxLength="1" inputMode="numeric" defaultValue={c.v} style={{width: "52px", height: "56px", textAlign: "center", border: `1px solid ${c.bd}`, borderRadius: "6px", fontFamily: "inherit", fontSize: "22px", fontWeight: "700", fontVariantNumeric: "tabular-nums", color: "#1C2B29", background: "#fff"}} className="ix1" />
                    ))}
                  </div>
                  {' '}
                  <label style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", cursor: "pointer", marginBottom: "16px"}}>
                    <input type="checkbox" style={{width: "15px", height: "15px", accentColor: "#0E5049"}} />
                    Ne plus demander sur cet appareil pendant 30 jours
                  </label>
                  {' '}
                  <button type="submit" style={{width: "100%", height: "44px", borderRadius: "6px", border: "none", background: "#0E5049", color: "#fff", fontFamily: "inherit", fontSize: "15px", fontWeight: "700", cursor: "pointer"}} className="ix5">
                    Vérifier et se connecter
                  </button>
                </form>
                {' '}
                <div style={{display: "flex", gap: "16px", marginTop: "16px"}}>
                  <button style={{border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", color: "#0E5049", cursor: "pointer", padding: "0"}} className="ix2">
                    Renvoyer un code
                  </button>
                  {' '}
                  <button style={{border: "none", background: "transparent", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", color: "#0E5049", cursor: "pointer", padding: "0"}} className="ix2">
                    Utiliser un code de secours
                  </button>
                </div>
              </div>
            ) : null}
            {' '}
            {$.isVerrou ? (
              <div>
                <div style={{width: "48px", height: "48px", borderRadius: "50%", background: "#F9E9E6", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px"}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <rect x="4" y="10" width="16" height="11" rx="2" fill="#B23B2E" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#B23B2E" strokeWidth="2.2" />
                  </svg>
                </div>
                {' '}
                <h2 style={{fontSize: "24px", lineHeight: "32px", fontWeight: "800", margin: "0 0 6px"}}>
                  Compte temporairement verrouillé
                </h2>
                {' '}
                <p style={{fontSize: "14px", color: "#4A4A4A", lineHeight: "21px", margin: "0 0 20px"}}>
                  {"Cinq tentatives de connexion ont échoué. Le compte "}
                  <strong style={{color: "#1C2B29", fontWeight: "600"}}>a.kouame</strong>
                  {" sera de nouveau disponible dans "}
                  <strong style={{color: "#1C2B29", fontWeight: "600", fontVariantNumeric: "tabular-nums"}}>
                    14 min 22 s
                  </strong>
                  {". Cet incident a été journalisé et signalé à l'administrateur."}
                </p>
                {' '}
                <div style={{display: "flex", gap: "8px"}}>
                  <button onClick={$.onOubli} style={{height: "40px", padding: "0 16px", borderRadius: "6px", border: "1px solid #0E5049", background: "#fff", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                    Réinitialiser mon mot de passe
                  </button>
                  {' '}
                  <button style={{height: "40px", padding: "0 16px", borderRadius: "6px", border: "none", background: "transparent", color: "#0E5049", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer"}} className="ix3">
                    Contacter la DSI
                  </button>
                </div>
              </div>
            ) : null}
            {' '}
            <div style={{marginTop: "32px", paddingTop: "20px", borderTop: "1px solid #E3EAE8", fontSize: "12px", color: "#4A4A4A", display: "flex", gap: "16px", flexWrap: "wrap"}}>
              <a href="#" style={{textDecoration: "none"}}>Manuel utilisateur</a>
              {' '}
              <a href="#" style={{textDecoration: "none"}}>{"Politique d'archivage"}</a>
              {' '}
              <span>Version 2.0 · juillet 2026</span>
            </div>
          </div>
        </section>
      </div>
    );
  }
}

export default function Connexion(props) {
  const navigate = useNavigate()
  return <ConnexionInner navigate={navigate} {...props} />
}
