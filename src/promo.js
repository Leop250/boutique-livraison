export function appliquerCodePromo (montant, code) {
  // Refuse ce qui n'est pas un nombre et les montants négatifs
  if (!Number.isFinite(montant) || montant < 0) {
    throw new Error('Montant invalide')
  }

  // Retire 10 %
  if (code === 'BIENVENUE10') {
    return montant * 0.9
  }

  // Retire 5 €, sans descendre sous 0
  if (code === 'MOINS5') {
    return Math.max(0, montant - 5)
  }

  // Tout autre code est refusé
  throw new Error('Code promo invalide')
}