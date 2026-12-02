'use client';

import { Suspense, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Info } from 'lucide-react';
import { SHOWS } from '@/data/shows';

type TicketType = 'full' | 'half';
const MAX_TICKETS = 4;

function formatBRL(value: number) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function ShowDetailsContent() {
    const params = useParams<{ id: string }>();
    const id = params?.id ?? '1';  /*observar qual parametro está usando */

    const show = SHOWS.find((item) => item.id === id) ?? SHOWS[0];

    const [selectedSectorId, setSelectedSectorId] = useState(show.sectors[0].id);
    const [ticketType, setTicketType] = useState<TicketType>('half');
    const [quantity, setQuantity] = useState(1);
    const [message, setMessage] = useState<string | null>(null);

    const selectedSector =
        show.sectors.find((s) => s.id === selectedSectorId) ?? show.sectors[0];

    const unitPrice =
        ticketType === 'full' ? selectedSector.fullPrice : selectedSector.halfPrice;

    const subtotal = unitPrice * quantity;

    return (
            <div className="min-h-screen bg-[#f8f8f8] text-zinc-900 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Botão Voltar */}
                    <div className="mb-6">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 bg-white border border-zinc-300 hover:bg-zinc-100 text-zinc-900 text-xs font-bold px-4 py-2.5 rounded-md uppercase"
                        >
                            <ArrowLeft size={14} />
                            <span>Voltar</span>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Coluna esquerda: card escuro do show */}
                        <aside className="lg:col-span-5 bg-[#121212] text-white rounded-2xl p-8 flex flex-col justify-between min-h-[400px]">
                            <div className="flex-1 flex items-center justify-center py-6">
                                <div className="w-32 h-32 rounded-full border-4 border-[#D31A38] flex items-center justify-center">
                                    <div className="w-10 h-10 rounded-full bg-[#D31A38]" />
                                </div>
                            </div>

                            <div>
                                <span className="text-[#D31A38] font-bold text-xs tracking-widest uppercase block mb-2">
                                    {show.tag}
                                </span>
                                <h1 className="text-3xl sm:text-4xl font-black uppercase mb-3">
                                    {show.title}
                                </h1>
                                <p className="text-sm font-semibold text-white mb-1">{show.date}</p>
                                <p className="text-xs text-zinc-400">{show.location}</p>
                            </div>
                        </aside>

                        {/* Coluna direita: passos de compra */}
                        <section className="lg:col-span-7 space-y-8">
                            {/* 1. Setor */}
                            <div>
                                <h2 className="text-lg font-extrabold mb-3">1. Escolha o setor</h2>
                                <div className="space-y-3">
                                    {show.sectors.map((sector) => {
                                        const active = sector.id === selectedSector.id;
                                        return (
                                            <button
                                                key={sector.id}
                                                type="button"
                                                onClick={() => {
                                                    setSelectedSectorId(sector.id);
                                                    setMessage(null);
                                                }}
                                                className={`w-full text-left bg-white rounded-xl p-4 flex items-center justify-between ${active
                                                    ? 'border-2 border-[#D31A38]'
                                                    : 'border border-zinc-200 hover:border-zinc-400'
                                                    }`}
                                            >
                                                <div>
                                                    <p className="font-bold">{sector.name}</p>
                                                    <p className="text-xs text-zinc-500">{sector.description}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-bold">{formatBRL(sector.fullPrice)}</p>
                                                    <p className="text-xs text-zinc-500">
                                                        meia {formatBRL(sector.halfPrice)} 
                                                    </p>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* 2. Tipo e 3. Quantidade */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <h2 className="text-lg font-extrabold mb-3">2. Tipo</h2>
                                    <div className="inline-flex rounded-lg border border-zinc-300 overflow-hidden bg-white">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setTicketType('full');
                                                setMessage(null);
                                            }}
                                            className={`px-5 py-2.5 text-sm font-bold ${ticketType === 'full' ? 'bg-[#121212] text-white' : 'text-zinc-900'
                                                }`}
                                        >
                                            Inteira
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setTicketType('half');
                                                setMessage(null);
                                            }}
                                            className={`px-5 py-2.5 text-sm font-bold ${ticketType === 'half' ? 'bg-[#121212] text-white' : 'text-zinc-900'
                                                }`}
                                        >
                                            Meia
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <h2 className="text-lg font-extrabold mb-3">3. Quantidade</h2>
                                    <div className="inline-flex items-center rounded-lg border border-zinc-300 bg-white overflow-hidden">
                                        <button
                                            type="button"
                                            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                            disabled={quantity <= 1}
                                            className="px-4 py-2.5 font-bold hover:bg-zinc-100 disabled:opacity-40"
                                        >
                                            -
                                        </button>
                                        <span className="px-5 py-2.5 text-sm font-bold border-x border-zinc-300">
                                            {quantity}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => setQuantity((q) => Math.min(MAX_TICKETS, q + 1))}
                                            disabled={quantity >= MAX_TICKETS}
                                            className="px-4 py-2.5 font-bold hover:bg-zinc-100 disabled:opacity-40"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Aviso */}
                            <div className="bg-blue-50 border border-blue-200 text-blue-900 rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm">
                                <Info size={18} className="text-blue-600 shrink-0 mt-0.5" />
                                <p>
                                    <strong>Informação:</strong> meia-entrada vale para estudantes, idosos, PcD e professores. Leve o documento no dia do show.
                                </p>
                            </div>

                            {/* Subtotal e Botão */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-lg font-extrabold">Subtotal</span>
                                    <span className="text-xl font-black">{formatBRL(subtotal)}</span>
                                </div>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setMessage(
                                            `${quantity}x ${selectedSector.name} (${ticketType === 'full' ? 'Inteira' : 'Meia'
                                            }) — ${formatBRL(subtotal)}`
                                        )
                                    }
                                    className="w-full bg-[#D31A38] hover:bg-red-700 text-white font-bold py-3.5 rounded-lg uppercase text-sm"
                                >
                                    Adicionar ao carrinho
                                </button>

                                {message && (
                                    <p className="text-xs sm:text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5">
                                        Selecionado: {message}
                                    </p>
                                )}

                                <p className="text-xs text-zinc-500">Limite de {MAX_TICKETS} ingressos por CPF.</p>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
    );
}

export default function ShowPage() {
    return (
        <Suspense fallback={<div className="p-8 text-sm text-zinc-500">Carregando show...</div>}>
            <ShowDetailsContent />
        </Suspense>
    );
}