export interface Photo { src: string; alt: string; stock: boolean; width: number; height: number }
export interface Collection { slug: string; title: string; description: string; cover: Photo; photos: Photo[] }
const sizes: Record<number, [number,number]> = {1:[1500,1001],2:[1500,1000],3:[1000,1500],4:[1500,1001],6:[1500,1000],7:[1500,1000]}
const photo = (n: number, alt: string): Photo => ({width:sizes[n]![0],height:sizes[n]![1],src: `/portfolio-images/stock-${n}.webp`, alt, stock: true})
export const portrait: Photo = {src:'/portfolio-images/hero.webp',alt:'Retrato de mulher de vestido rosa em cenário de madeira e vegetação',stock:false,width:1800,height:1200}
export const collections: Collection[] = [
  {slug:'casamentos',title:'Casamentos',description:'Cerimônia, festa e detalhes.',cover:photo(1,'Noivos comemoram junto à piscina'),photos:[photo(1,'Noivos comemoram junto à piscina'),photo(4,'Arranjo de flores em arco de cerimônia'),photo(2,'Placa de madeira dos noivos')]},
  {slug:'ensaios',title:'Ensaios & retratos',description:'Retratos individuais, casais e famílias.',cover:portrait,photos:[portrait]},
  {slug:'eventos',title:'Festas & eventos',description:'Celebrações, cerimonial e decoração.',cover:photo(6,'Pessoas brindando com taças'),photos:[photo(6,'Pessoas brindando com taças'),photo(3,'Mesa decorada para festa'),photo(7,'Cadeiras ornamentadas em jardim')]}
]
export const legacySlugs: Record<string,string> = {
 'casamento-ana-pedro':'casamentos','casamento-juliana-marcos':'casamentos',
 'debutante-maria':'eventos','debutante-camila':'eventos',
 'ensaio-pre-wedding':'ensaios','ensaio-urbano':'ensaios','gestante-parque':'ensaios','gestante-praia':'ensaios'
}
export const whatsapp = 'https://wa.me/5567992803728'
export const instagram = 'https://www.instagram.com/machado_fotografias_eventos/'
