import type { GenderType, AgeExact, EthnicityType, HairType, HairColor, HairLength, HairStyle } from "./personne"

// Interface simplifiée pour les personnages dans les images
// Pour les images, on n'a besoin que des caractéristiques physiques visuelles

export interface ImageHairDetails {
  type?: HairType
  color?: HairColor
  length?: HairLength
  styleCut?: HairStyle
}

export interface ImageCharacter {
  id: string
  name: string
  gender?: GenderType
  age?: AgeExact
  ethnicity?: EthnicityType
  hair?: ImageHairDetails
  description?: string
  clothes?: string  // Texte simple décrivant les vêtements, pas l'objet complexe ClothingSet
}
