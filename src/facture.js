import { calculerTotal } from './panier.js'
import { appliquerCodePromo } from './promo.js'
import { calculerFrais } from './livraison.js'

// Arrondit à 2 décimales
function arrondir (montant) {
  return Math.round(montant * 100) / 100
}

// options est facultatif : { code, express }
export function calculerFacture (articles, options = {}) {
  const { code, express = false } = options

  // 1. Total du panier
  const sousTotal = arrondir(calculerTotal(articles))

  // 2. Code promo, seulement s'il est fourni
  const apresRemise = code
    ? arrondir(appliquerCodePromo(sousTotal, code))
    : sousTotal

  // 3. Frais calculés sur le montant après remise
  const frais = calculerFrais(apresRemise, express)

  // 4. Total à payer
  const total = arrondir(apresRemise + frais)

  return { sousTotal, apresRemise, frais, total }
}