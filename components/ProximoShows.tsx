import Link from 'next/link'

interface ShowItem {
  id: number;
  category: string;
  title: string;
  date: string;
  location: string;
  price: string;
  illustrationType: 'circle' | 'wave' | 'moon';
}

const showsList: ShowItem[] = [
  {
    id: 1,
    category: 'K-POP · TURNÊ MUNDIAL',
    title: 'HANEUL',
    date: 'Sáb, 14 nov 2026',
    location: 'Estádio do Morumbis · São Paulo',
    price: 'A partir de R$ 240,00 (meia)',
    illustrationType: 'circle',
  },
  {
    id: 2,
    category: 'ROCK NACIONAL',
    title: 'Maré Vermelha',
    date: 'Sex, 4 dez 2026',
    location: 'Jeunesse Arena · Rio de Janeiro',
    price: 'A partir de R$ 110,00 (meia)',
    illustrationType: 'wave',
  },
  {
    id: 3,
    category: 'INDIE POP',
    title: 'Os Lunares',
    date: 'Sáb, 23 jan 2027',
    location: 'Mineirão · Belo Horizonte',
    price: 'A partir de R$ 90,00 (meia)',
    illustrationType: 'moon',
  },
];

export default function ProximoShows() {
  return (
    <section className="mt-12 mb-16">
      {/* Título da Seção */}
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-black tracking-tight text-zinc-900">
          Próximos shows
        </h2>
        <p className="text-xs md:text-sm text-zinc-500 mt-1">
          Protótipo: artistas, datas e valores fictícios.
        </p>
      </div>

      {/* Grid de Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {showsList.map((show) => (
          <div
            key={show.id}
            className="bg-white rounded-xl border border-zinc-200 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Bloco Superior (Card Escuro com a Arte) */}
            <div className="bg-[#121212] p-6 h-64 flex items-center justify-center relative overflow-hidden">
              {/* Renderização condicional da arte geométrica de acordo com o show */}
              {show.illustrationType === 'circle' && (
                <div className="w-32 h-32 rounded-full border-4 border-[#D31A38] flex items-center justify-center p-3">
                  <div className="w-20 h-20 rounded-full border-2 border-white flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-[#D31A38]" />
                  </div>
                </div>
              )}

              {show.illustrationType === 'wave' && (
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  <div className="absolute top-6 right-8 w-10 h-10 rounded-full bg-[#D31A38]" />
                  <div className="w-48 h-12 border-b-4 border-[#D31A38] rounded-[50%] absolute top-20" />
                  <div className="w-48 h-12 border-t-4 border-white rounded-[50%] absolute top-28" />
                </div>
              )}

              {show.illustrationType === 'moon' && (
                <div className="w-32 h-32 border-2 border-white flex items-center justify-center p-2">
                  <div className="w-24 h-24 bg-[#D31A38] rounded-full flex items-center justify-center overflow-hidden relative shadow-inner">
                    {/* Efeito de lua minguante/crescente */}
                    <div className="absolute w-20 h-20 bg-[#121212] rounded-full -left-6 -top-2" />
                  </div>
                </div>
              )}
            </div>

            {/* Informações do Show */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[#D31A38] font-bold text-[10px] md:text-xs tracking-widest uppercase block mb-1">
                  {show.category}
                </span>
                <h3 className="text-xl font-extrabold text-zinc-900 mb-2">
                  {show.title}
                </h3>
                <p className="text-xs md:text-sm font-semibold text-zinc-800 mb-1">
                  {show.date}
                </p>
                <p className="text-xs text-zinc-500 mb-4">
                  {show.location}
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-700 font-medium mb-4">
                  {show.price}
                </p>
                
                {/* Botão Ver Setores */}
                <Link
                  href={`/shows/${show.id}`}
                  className="w-full bg-[#121212] hover:bg-black text-white text-xs font-bold py-3 rounded-md uppercase tracking-wide block text-center transition-colors"
                >
                  Ver Setores
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}