/**
 * All copy and the (indicative) price list live here so the client can review them in one place.
 * Names, prices and policies are PROPOSALS, to be confirmed with the client.
 */

export type Occasion = "fiancailles" | "henne" | "mariage" | "soiree";

export const occasions: { id: Occasion | "all"; label: string }[] = [
  { id: "all", label: "Toutes" },
  { id: "fiancailles", label: "Fiançailles" },
  { id: "henne", label: "Henné" },
  { id: "mariage", label: "Mariage" },
  { id: "soiree", label: "Soirée" },
];

export type Piece = {
  id: string;
  name: string;
  kind: string;
  occasion: Occasion;
  price: number; // MAD, per rental (3 days), indicative
  note: string;
  /** Path under /public once a product photo exists; null shows a fabric swatch. */
  photo: string | null;
  /** Swatch colours for the placeholder. */
  from: string;
  to: string;
};

export const pieces: Piece[] = [
  {
    id: "takchita-emeraude",
    name: "Émeraude",
    kind: "Takchita",
    occasion: "mariage",
    price: 1800,
    note: "Deux pièces, broderie fil d’or, ceinture assortie.",
    photo: "/photos/takchita-emeraude.webp",
    from: "#0e3a30",
    to: "#1f6b57",
  },
  {
    id: "caftan-ivoire",
    name: "Ivoire d’or",
    kind: "Caftan",
    occasion: "fiancailles",
    price: 950,
    note: "Soie ivoire, motifs dorés aux manches.",
    photo: "/photos/caftan-ivoire.webp",
    from: "#e9ddc8",
    to: "#c99a3e",
  },
  {
    id: "caftan-majorelle",
    name: "Bleu Majorelle",
    kind: "Caftan",
    occasion: "henne",
    price: 780,
    note: "Velours bleu profond, finitions sfifa.",
    photo: "/photos/caftan-majorelle.webp",
    from: "#1b3a8a",
    to: "#3a62c9",
  },
  {
    id: "takchita-grenat",
    name: "Grenat",
    kind: "Takchita",
    occasion: "mariage",
    price: 1600,
    note: "Seconde tenue de la mariée, perles et dentelle.",
    photo: "/photos/takchita-grenat.webp",
    from: "#6b1226",
    to: "#a62b45",
  },
  {
    id: "caftan-sauge",
    name: "Sauge",
    kind: "Caftan",
    occasion: "soiree",
    price: 700,
    note: "Crêpe fluide, col brodé, coupe droite.",
    photo: "/photos/caftan-sauge.webp",
    from: "#7d8f70",
    to: "#b5c4a4",
  },
  {
    id: "jabador-creme",
    name: "Crème",
    kind: "Jabador",
    occasion: "mariage",
    price: 520,
    note: "Tenue du marié, tissu léger, broderie discrète.",
    photo: "/photos/jabador-creme.webp",
    from: "#efe6d2",
    to: "#d8c9a8",
  },
];

export const steps = [
  {
    title: "Choisissez",
    text: "Composez votre sélection et indiquez la date de votre événement.",
  },
  {
    title: "Essayez",
    text: "Rendez-vous à l’atelier pour essayer vos pièces.",
  },
  { title: "Ajustez", text: "Retouches pour que la tenue tombe parfaitement." },
  {
    title: "Portez",
    text: "Vous récupérez la tenue avant le grand jour et la rendez après.",
  },
];

export const faq = [
  {
    q: "Combien de temps puis-je garder la tenue ?",
    a: "Le tarif affiché couvre une location de 3 jours autour de votre événement. À confirmer avec l’atelier.",
  },
  {
    q: "Y a-t-il une caution ?",
    a: "Une caution est demandée à la remise. Son montant dépend de la pièce et est confirmé par l’atelier.",
  },
  {
    q: "Les retouches sont-elles possibles ?",
    a: "Oui, des ajustements sont prévus lors de l’essayage. Écrivez-nous pour les détails.",
  },
];

/** Optional WhatsApp number (digits only, with country code). Set NEXT_PUBLIC_WHATSAPP_NUMBER to show the button. */
export const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
