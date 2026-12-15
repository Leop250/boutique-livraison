export const SEUIL_GRATUIT = 50
export const FRAIS_STANDARD = 4.9
export const FRAIS_EXPRESS = 9.9

export function calculerFrais (montantPanier, express = false) {
  // Refuse un montant non numérique ou négatif
  if (typeof montantPanier !== 'number' || montantPanier < 0) {
    throw new Error('Montant du panier invalide')
  }

  // Livraison express : 9,90 €, quel que soit le montant
  if (express) {
    return FRAIS_EXPRESS
  }

  // Livraison gratuite à partir de 50 € (50 inclus)
  if (montantPanier >= SEUIL_GRATUIT) {
    return 0
  }

  // Sinon : 4,90 €
  return FRAIS_STANDARD
}
// Retrait en magasin : gratuit
export function calculerFraisRetrait () {
  return 0
}
