export interface Sector {
  id: string;
  name: string;
  description: string;
  fullPrice: number;
  halfPrice: number;
}

export interface Show {
  id: string;
  tag: string;
  title: string;
  date: string;
  location: string;
  illustrationType: 'circle' | 'wave' | 'moon';
  sectors: Sector[];
}

export const SHOWS: Show[] = [
  {
    id: '1',
    tag: 'TURNÊ CÉU VERMELHO',
    title: 'HANEUL',
    date: 'Sáb, 14 nov 2026',
    location: 'Estádio do Morumbis · São Paulo',
    illustrationType: 'circle',
    sectors: [
      { id: 'pista', name: 'Pista', description: 'Em pé, próximo ao palco', fullPrice: 480, halfPrice: 240 },
      { id: 'cadeira', name: 'Cadeira', description: 'Assento numerado na arquibancada', fullPrice: 690, halfPrice: 345 },
      { id: 'camarote', name: 'Camarote', description: 'Área exclusiva com open bar', fullPrice: 1250, halfPrice: 625 },
    ],
  },
  {
    id: '2',
    tag: 'ROCK NACIONAL',
    title: 'Maré Vermelha',
    date: 'Sex, 4 dez 2026',
    location: 'Jeunesse Arena · Rio de Janeiro',
    illustrationType: 'wave',
    sectors: [
      { id: 'pista', name: 'Pista', description: 'Acesso geral à pista', fullPrice: 220, halfPrice: 110 },
      { id: 'cadeira', name: 'Cadeira Inferior', description: 'Visão privilegiada do palco', fullPrice: 340, halfPrice: 170 },
      { id: 'vip', name: 'Área VIP', description: 'Entrada antecipada e bar exclusivo', fullPrice: 580, halfPrice: 290 },
    ],
  },
  {
    id: '3',
    tag: 'INDIE POP',
    title: 'Os Lunares',
    date: 'Sáb, 23 jan 2027',
    location: 'Mineirão · Belo Horizonte',
    illustrationType: 'moon',
    sectors: [
      { id: 'pista', name: 'Pista', description: 'Em pé, pista comum', fullPrice: 180, halfPrice: 90 },
      { id: 'arquibancada', name: 'Arquibancada', description: 'Assento livre nas laterais', fullPrice: 260, halfPrice: 130 },
      { id: 'camarote', name: 'Camarote Lunar', description: 'Lounge elevado com vista frontal', fullPrice: 490, halfPrice: 245 },
    ],
  },
];