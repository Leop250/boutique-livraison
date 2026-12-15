export function verifierStock (stock, produitId, quantite) {
  // La quantité doit être un entier supérieur ou égal à 1
  if (!Number.isInteger(quantite) || quantite <= 0) {
    throw new Error('Quantité invalide')
  }

  // La référence doit exister, même si son stock est à 0
  if (!Object.hasOwn(stock, produitId)) {
    throw new Error('Produit inconnu')
  }

  // true s'il y en a assez, false sinon
  return stock[produitId] >= quantite
}