export interface ProdutoAchado {
  id: string;
  titulo: string;
  descricao: string;
  loja: 'Shopee' | 'Mercado Livre' | 'Magalu' | 'AliExpress' | 'TikTok Shop';
  badge: string;
  precoDe?: string;
  precoPor: string;
  linkAfiliado: string;
  imagem: string;
}

export const ACHADOS_LISTA: ProdutoAchado[] = [
  {
    id: 'spray-oleo-cozinha',
    titulo: 'Spray Borrifador de Azeite e Óleo 2 em 1 (Vidro)',
    descricao: 'Controla a quantidade exata de óleo na airfryer e frigideira sem sujeira.',
    loja: 'Shopee',
    badge: 'Viral no TikTok',
    precoDe: 'R$ 39,90',
    precoPor: 'R$ 19,90',
    linkAfiliado: 'https://shopee.com.br',
    imagem: '/favicon.svg'
  },
  {
    id: 'mini-processador-sem-fio',
    titulo: 'Mini Processador Elétrico Portátil USB (250ml)',
    descricao: 'Tritura alho, cebola e temperos em 5 segundos sem precisar de tomada.',
    loja: 'Mercado Livre',
    badge: 'Mais Vendido',
    precoDe: 'R$ 54,90',
    precoPor: 'R$ 29,90',
    linkAfiliado: 'https://mercadolivre.com.br',
    imagem: '/favicon.svg'
  },
  {
    id: 'organizador-geladeira',
    titulo: 'Kit Organizador Empilhável Transparente Para Geladeira',
    descricao: 'Mantém frutas, verduras e bebidas organizados economizando espaço.',
    loja: 'Magalu',
    badge: 'Oferta do Dia',
    precoDe: 'R$ 89,90',
    precoPor: 'R$ 49,90',
    linkAfiliado: 'https://magazineluiza.com.br',
    imagem: '/favicon.svg'
  },
  {
    id: 'suporte-celular-carro',
    titulo: 'Suporte Veicular Magnético Giratório 360°',
    descricao: 'Fixação firme no painel ou saída de ar para usar GPS com segurança.',
    loja: 'AliExpress',
    badge: 'Escolha Choice',
    precoDe: 'R$ 45,00',
    precoPor: 'R$ 22,50',
    linkAfiliado: 'https://aliexpress.com',
    imagem: '/favicon.svg'
  }
];