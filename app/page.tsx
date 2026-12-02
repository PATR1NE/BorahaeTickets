import HeroBanner from '@/components/HeroBanner';
import ProximoShows from '@/components/ProximoShows'

export default function Home() {
  return (
    <div className="min-h-screen  bg-white text-black font-sans flex flex-col">
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <HeroBanner />
        <ProximoShows />
      </main>
    </div>
  );
}