// Additionne prix × quantité de chaque article, en partant de 0
export function calculerTotal (articles) {
  return articles.reduce((total, article) => total + article.prix * article.quantite, 0)
}