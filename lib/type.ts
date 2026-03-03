export interface Product {
  id: string
  nomProduit: string
  description: string
  quantité: string
  prix: number
  productUrl: string
  mediaUrl: string
  spProduit: Map<string, string>
}

export interface Commande {
  id: string;
  lieuLivraison: string;
  nomClient: string;
  nomProduit: string;
  numeroClient: string;
  prix: number;
  spProduit: { [key: string]: string };
  quantité: string;
  status: string;
}
