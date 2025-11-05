import React, { useState } from 'react'
import './App.css'

function App() {
  const [surface, setSurface] = useState('')
  const [hauteur, setHauteur] = useState('2.5')
  const [isolation, setIsolation] = useState('rt2000')
  const [codePostal, setCodePostal] = useState('')
  const [zoneDetectee, setZoneDetectee] = useState(null)
  const [typeHabitation, setTypeHabitation] = useState('maison')
  const [ecs, setEcs] = useState('non')
  const [nombreOccupants, setNombreOccupants] = useState('4')
  const [parametresAvances, setParametresAvances] = useState(false)
  const [resultat, setResultat] = useState(null)

  // Zones climatiques avec coefficients
  const zones = {
    H1a: { label: 'Zone H1a', coefficient: 0.85 },
    H1b: { label: 'Zone H1b', coefficient: 0.9 },
    H1c: { label: 'Zone H1c', coefficient: 0.95 },
    H2a: { label: 'Zone H2a', coefficient: 0.95 },
    H2b: { label: 'Zone H2b', coefficient: 1.0 },
    H2c: { label: 'Zone H2c', coefficient: 1.05 },
    H3a: { label: 'Zone H3a', coefficient: 1.08 },
    H3b: { label: 'Zone H3b', coefficient: 1.1 },
    H3c: { label: 'Zone H3c', coefficient: 1.15 }
  }

  // Mapping complet des départements vers les zones climatiques
  const detecterZone = (input) => {
    if (!input || input.trim() === '') return null

    // Nettoyer l'input (enlever espaces, prendre les 2 ou 5 premiers chiffres)
    const cleaned = input.trim().replace(/\s/g, '')
    let dept = ''

    // Si c'est un code postal (5 chiffres), extraire le département (2 premiers)
    if (cleaned.length >= 2 && /^\d+$/.test(cleaned)) {
      dept = cleaned.substring(0, 2)
    } else if (cleaned.length === 2 && /^\d+$/.test(cleaned)) {
      dept = cleaned
    } else {
      return null
    }

    // Gérer la Corse (2A = 20, 2B = 20)
    let deptNum
    if (cleaned.toUpperCase().startsWith('2A') || cleaned.toUpperCase().startsWith('2B')) {
      deptNum = 20
    } else {
      deptNum = parseInt(dept)
    }

    // Vérifier que c'est un département valide (1-95, ou 20 pour Corse)
    if (isNaN(deptNum) || ((deptNum < 1 || deptNum > 95) && deptNum !== 20)) {
      return null
    }

    // Zone H1a (Sud - côte méditerranéenne, très doux)
    const zoneH1a = [6, 83] // Alpes-Maritimes, Var

    // Zone H1b (Sud - méditerranéen, doux)
    const zoneH1b = [13, 20, 30, 31, 34, 66, 84] // Bouches-du-Rhône, Corse, Gard, Haute-Garonne, Hérault, Pyrénées-Orientales, Vaucluse

    // Zone H1c (Sud - intérieur, modérément doux)
    const zoneH1c = [11, 12, 32, 46, 65, 81, 82] // Aude, Aveyron, Gers, Lot, Hautes-Pyrénées, Tarn, Tarn-et-Garonne

    // Zone H2a (Ouest - proche de la mer, modéré)
    const zoneH2a = [17, 33, 44, 47, 56, 85] // Charente-Maritime, Gironde, Loire-Atlantique, Lot-et-Garonne, Morbihan, Vendée

    // Zone H2b (Centre - températures modérées)
    const zoneH2b = [16, 18, 19, 23, 24, 36, 37, 41, 45, 49, 72, 75, 77, 78, 86, 87, 91, 92, 93, 94, 95] // Charente, Cher, Corrèze, Creuse, Dordogne, Indre, Indre-et-Loire, Loir-et-Cher, Loiret, Maine-et-Loire, Sarthe, Paris, Seine-et-Marne, Yvelines, Vienne, Haute-Vienne, Essonne, Hauts-de-Seine, Seine-Saint-Denis, Val-de-Marne, Val-d'Oise

    // Zone H2c (Nord-Ouest - modérément froid)
    const zoneH2c = [14, 22, 27, 28, 29, 35, 50, 53, 61, 76] // Calvados, Côtes-d'Armor, Eure, Eure-et-Loir, Finistère, Ille-et-Vilaine, Manche, Mayenne, Orne, Seine-Maritime

    // Zone H3a (Nord/Est - modérément froid)
    const zoneH3a = [1, 2, 3, 7, 8, 10, 21, 25, 26, 38, 39, 42, 43, 51, 52, 54, 55, 58, 63, 69, 70, 71, 89] // Ain, Aisne, Allier, Ardèche, Ardennes, Aube, Côte-d'Or, Doubs, Drôme, Isère, Jura, Loire, Haute-Loire, Marne, Haute-Marne, Meurthe-et-Moselle, Meuse, Nièvre, Puy-de-Dôme, Rhône, Haute-Saône, Saône-et-Loire, Yonne

    // Zone H3b (Nord/Est - froid)
    const zoneH3b = [4, 5, 9, 15, 40, 48, 57, 59, 60, 62, 67, 68, 73, 74, 79, 80, 88] // Alpes-de-Haute-Provence, Hautes-Alpes, Ariège, Cantal, Landes, Lozère, Moselle, Nord, Oise, Pas-de-Calais, Bas-Rhin, Haut-Rhin, Savoie, Haute-Savoie, Deux-Sèvres, Somme, Vosges

    // Zone H3c (Nord/Est - très froid)
    const zoneH3c = [64, 90] // Pyrénées-Atlantiques, Territoire de Belfort

    // Déterminer la zone
    if (zoneH1a.includes(deptNum)) {
      return 'H1a'
    } else if (zoneH1b.includes(deptNum)) {
      return 'H1b'
    } else if (zoneH1c.includes(deptNum)) {
      return 'H1c'
    } else if (zoneH2a.includes(deptNum)) {
      return 'H2a'
    } else if (zoneH2b.includes(deptNum)) {
      return 'H2b'
    } else if (zoneH2c.includes(deptNum)) {
      return 'H2c'
    } else if (zoneH3a.includes(deptNum)) {
      return 'H3a'
    } else if (zoneH3b.includes(deptNum)) {
      return 'H3b'
    } else if (zoneH3c.includes(deptNum)) {
      return 'H3c'
    }

    // Par défaut, zone H2b (centrale)
    return 'H2b'
  }

  const handleCodePostalChange = (value) => {
    setCodePostal(value)
    const zone = detecterZone(value)
    setZoneDetectee(zone)
  }

  const isolations = {
    re2020: { label: 'RE 2020 (Excellente isolation)', coefficient: 0.55 },
    rt2012: { label: 'RT 2012 (Très bonne isolation)', coefficient: 0.6 },
    rt2005: { label: 'RT 2005 (Bonne isolation)', coefficient: 0.75 },
    rt2000: { label: 'RT 2000 (Isolation standard)', coefficient: 0.9 },
    rt1988: { label: 'RT 1988 (Isolation ancienne)', coefficient: 1.1 },
    rt1982: { label: 'RT 1982 (Isolation très ancienne)', coefficient: 1.2 },
    avant1982: { label: 'Avant RT 1982 (Isolation faible)', coefficient: 1.3 }
  }

  const typesHabitation = {
    maison: { label: 'Maison individuelle (isolée, tous murs exposés)', coefficient: 1.0 },
    mitoyenne: { label: 'Maison mitoyenne (partage 1 ou 2 murs avec voisins)', coefficient: 0.9 }
  }

  const calculerKW = () => {
    const surfaceNum = parseFloat(surface)
    const hauteurNum = parseFloat(hauteur)

    if (!surfaceNum || surfaceNum <= 0) {
      alert('Veuillez entrer une surface valide')
      return
    }

    if (!codePostal || !zoneDetectee) {
      alert('Veuillez entrer un code postal ou département valide')
      return
    }

    // Volume en m³
    const volume = surfaceNum * hauteurNum

    // Calcul de base : 40 W/m³ pour une température de -7°C
    // Coefficient d'isolation
    const coefIsolation = isolations[isolation].coefficient
    // Coefficient de zone détectée
    const coefZone = zones[zoneDetectee].coefficient
    // Coefficient type d'habitation
    const coefTypeHabitation = typesHabitation[typeHabitation].coefficient

    // Puissance nécessaire pour le chauffage en W
    const puissanceChauffageW = volume * 40 * coefIsolation * coefZone * coefTypeHabitation

    // Puissance pour l'eau chaude sanitaire (ECS) si nécessaire
    // Environ 0.5 kW par personne pour l'ECS
    let puissanceECSW = 0
    if (ecs === 'oui') {
      const nbOccupants = parseInt(nombreOccupants) || 4
      puissanceECSW = nbOccupants * 500 // 0.5 kW par personne
    }

    // Puissance totale en W
    const puissanceTotaleW = puissanceChauffageW + puissanceECSW

    // Conversion en kW avec une marge de sécurité de 20%
    const puissanceKW = (puissanceTotaleW / 1000) * 1.2
    const puissanceChauffageKW = puissanceChauffageW / 1000

    setResultat({
      puissance: puissanceKW.toFixed(1),
      volume: volume.toFixed(1),
      puissanceChauffage: puissanceChauffageKW.toFixed(1),
      puissanceECS: ecs === 'oui' ? (puissanceECSW / 1000).toFixed(1) : '0',
      puissanceBase: (puissanceTotaleW / 1000).toFixed(1),
      zone: zones[zoneDetectee].label
    })
  }

  const reset = () => {
    setSurface('')
    setHauteur('2.5')
    setIsolation('rt2000')
    setCodePostal('')
    setZoneDetectee(null)
    setTypeHabitation('maison')
    setEcs('non')
    setNombreOccupants('4')
    setResultat(null)
  }

  return (
    <div className="app">
      <div className="container">
        <div className="logo-gle">
          <img 
            src="https://pub-d5f5fa5c86b54c3aba8810c57b646cee.r2.dev/logo-gle-chauffage-_3_.webp" 
            alt="Gle chauffage - Chauffage et confort de l'habitat" 
            className="logo-image"
          />
        </div>
        <h1 className="titre">Simulateur kW PAC</h1>
        <p className="sous-titre">Calculez la puissance nécessaire pour votre pompe à chaleur</p>

        <div className="formulaire">
          <div className="champ">
            <label htmlFor="surface">Surface habitable (m²)</label>
            <input
              id="surface"
              type="number"
              value={surface}
              onChange={(e) => setSurface(e.target.value)}
              placeholder="Ex: 100"
              min="1"
              step="0.1"
            />
          </div>

          <div className="champ">
            <label htmlFor="hauteur">Hauteur sous plafond (m)</label>
            <input
              id="hauteur"
              type="number"
              value={hauteur}
              onChange={(e) => setHauteur(e.target.value)}
              placeholder="2.5"
              min="2"
              max="4"
              step="0.1"
            />
          </div>

          <div className="champ">
            <label htmlFor="isolation">Niveau d'isolation</label>
            <select
              id="isolation"
              value={isolation}
              onChange={(e) => setIsolation(e.target.value)}
            >
              {Object.entries(isolations).map(([key, value]) => (
                <option key={key} value={key}>
                  {value.label}
                </option>
              ))}
            </select>
          </div>

          <div className="champ">
            <label htmlFor="codePostal">Code postal ou Département</label>
            <input
              id="codePostal"
              type="text"
              value={codePostal}
              onChange={(e) => handleCodePostalChange(e.target.value)}
              placeholder="Ex: 75001 ou 75"
              maxLength="5"
              pattern="[0-9]{2,5}"
            />
            {zoneDetectee && (
              <span className="zone-indicator">
                Zone détectée : <strong>{zones[zoneDetectee].label}</strong>
              </span>
            )}
          </div>

          <div className="parametres-avances">
            <button
              type="button"
              className="btn-avances"
              onClick={() => setParametresAvances(!parametresAvances)}
            >
              {parametresAvances ? '▼' : '▶'} Paramètres avancés
            </button>

            {parametresAvances && (
              <div className="contenu-avances">
                <div className="champ">
                  <label htmlFor="typeHabitation">Type d'habitation</label>
                  <select
                    id="typeHabitation"
                    value={typeHabitation}
                    onChange={(e) => setTypeHabitation(e.target.value)}
                  >
                    {Object.entries(typesHabitation).map(([key, value]) => (
                      <option key={key} value={key}>
                        {value.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="champ">
                  <label htmlFor="ecs">Production eau chaude sanitaire</label>
                  <select
                    id="ecs"
                    value={ecs}
                    onChange={(e) => setEcs(e.target.value)}
                  >
                    <option value="oui">Oui</option>
                    <option value="non">Non</option>
                  </select>
                </div>

                {ecs === 'oui' && (
                  <div className="champ">
                    <label htmlFor="nombreOccupants">Nombre d'occupants</label>
                    <input
                      id="nombreOccupants"
                      type="number"
                      value={nombreOccupants}
                      onChange={(e) => setNombreOccupants(e.target.value)}
                      placeholder="4"
                      min="1"
                      max="10"
                      step="1"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="actions">
            <button className="btn btn-primary" onClick={calculerKW}>
              Calculer
            </button>
            <button className="btn btn-secondary" onClick={reset}>
              Réinitialiser
            </button>
          </div>
        </div>

        {resultat && (
          <div className="resultat">
            <h2>Résultat du calcul</h2>
            <div className="resultat-card">
              <div className="resultat-item">
                <span className="label">Puissance recommandée</span>
                <span className="valeur principale">{resultat.puissance} kW</span>
              </div>
              <div className="resultat-details">
                <div className="resultat-item">
                  <span className="label">Zone climatique</span>
                  <span className="valeur">{resultat.zone}</span>
                </div>
                <div className="resultat-item">
                  <span className="label">Volume traité</span>
                  <span className="valeur">{resultat.volume} m³</span>
                </div>
                <div className="resultat-item">
                  <span className="label">Puissance chauffage</span>
                  <span className="valeur">{resultat.puissanceChauffage} kW</span>
                </div>
                {resultat.puissanceECS !== '0' && (
                  <div className="resultat-item">
                    <span className="label">Puissance ECS</span>
                    <span className="valeur">{resultat.puissanceECS} kW</span>
                  </div>
                )}
                <div className="resultat-item">
                  <span className="label">Puissance totale</span>
                  <span className="valeur">{resultat.puissanceBase} kW</span>
                </div>
              </div>
              <p className="info">
                * Marge de sécurité de 20% incluse pour garantir un fonctionnement optimal
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App

