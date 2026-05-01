import { Menu, Search, ShoppingBag, Globe, Aperture, Link as LinkIcon } from 'lucide-react'

export function Overlay() {
  return (
    <div className="fixed inset-0 z-50 pointer-events-none p-8 md:p-12 flex flex-col justify-between">
      {/* Header */}
      <header className="flex justify-between items-center pointer-events-auto">
        <div className="flex items-center gap-12">
          <div className="group cursor-pointer">
            <Menu className="w-6 h-6 group-hover:text-red-600 transition-all duration-300 transform group-hover:scale-110" />
          </div>
          <nav className="hidden lg:flex gap-10 text-[10px] font-bold tracking-[0.3em] uppercase opacity-40 hover:opacity-100 transition-all duration-500">
            <a href="#" className="hover:text-red-600 transition-colors">The Experience</a>
            <a href="#" className="hover:text-red-600 transition-colors">Fashion Series</a>
            <a href="#" className="hover:text-red-600 transition-colors">Legacy</a>
          </nav>
        </div>
        
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
          <span className="text-3xl font-black italic tracking-tighter text-red-600 leading-none">
            DIET COKE
          </span>
          <span className="text-[8px] tracking-[0.5em] font-bold opacity-30 mt-1">EST. 1982</span>
        </div>

        <div className="flex items-center gap-8">
          <Search className="w-5 h-5 cursor-pointer hover:text-red-600 transition-colors hidden sm:block" />
          <button className="hidden sm:block text-[10px] font-bold tracking-widest uppercase border border-white/20 px-6 py-2 hover:bg-white hover:text-black transition-all">
            Find Near Me
          </button>
          <div className="relative cursor-pointer group">
            <ShoppingBag className="w-5 h-5 group-hover:text-red-600 transition-colors" />
            <span className="absolute -top-2 -right-2 bg-red-600 text-[10px] px-1.5 rounded-full text-white font-bold animate-pulse">2</span>
          </div>
        </div>
      </header>

      {/* Social Sidebar (Right) */}
      <div className="fixed right-12 top-1/2 -translate-y-1/2 flex flex-col gap-10 pointer-events-auto items-center opacity-40 hover:opacity-100 transition-opacity">
        <Aperture className="w-4 h-4 cursor-pointer hover:text-red-600 transition-colors" title="Instagram" />
        <Globe className="w-4 h-4 cursor-pointer hover:text-red-600 transition-colors" title="Twitter" />
        <LinkIcon className="w-4 h-4 cursor-pointer hover:text-red-600 transition-colors" title="Youtube" />
        <div className="w-px h-20 bg-white/20"></div>
      </div>

      {/* Footer */}
      <footer className="flex justify-between items-end pointer-events-auto">
        <div className="flex flex-col gap-2">
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-30 font-bold">Creative Direction</p>
          <p className="text-sm font-bold tracking-widest uppercase">Love What You Love</p>
        </div>

        <div className="text-right flex flex-col gap-2">
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-30 font-bold">Collection</p>
          <div className="flex gap-4 font-black italic text-xl">
             <span className="text-white">SILVER</span>
             <span className="text-red-600 underline">RED</span>
             <span className="text-white/20">BLACK</span>
          </div>
        </div>
      </footer>

      {/* Scroll Progress Indicator (Left side) */}
      <div className="fixed left-12 top-1/2 -translate-y-1/2 flex flex-col gap-6 pointer-events-auto">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="group relative flex items-center gap-4">
            <div className={`w-1 h-6 rounded-full transition-all duration-700 ${i === 0 ? 'bg-red-600 h-12' : 'bg-white/10 group-hover:bg-white/40'}`}></div>
            <span className={`text-[8px] font-bold tracking-widest transition-opacity duration-500 ${i === 0 ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'}`}>
              0{i + 1}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
