import React, { useState } from 'react';
import { ArrowUpRight, Play, Mic, Headphones, Menu, X, Search, Pause } from 'lucide-react';
import { HERO_ARTICLE, LATEST_ARTICLES, PODCAST_EPISODE, SOCIAL_LINKS, CATEGORIES, DIGEST_IMAGE_URL } from '../constants';

interface GridItemProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

// A reusable grid item component with standardized hover effects and rounded corners
const GridItem: React.FC<GridItemProps> = ({ 
  children, 
  className = "", 
  onClick 
}) => (
  <div 
    onClick={onClick}
    className={`bg-uw-gray rounded-[2rem] overflow-hidden relative group hover:z-10 transition-all duration-300 ease-out border border-white/5 hover:border-white/20 ${className}`}
  >
    {children}
  </div>
);

const Tag = ({ text, className = "" }: { text: string, className?: string }) => (
  <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${className}`}>
    {text}
  </span>
);

export const BentoGrid: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen bg-uw-black text-white p-2 md:p-6 lg:p-8 font-sans selection:bg-uw-accent selection:text-black">
      
      {/* Mobile Navigation Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-uw-black z-[100] flex flex-col items-center justify-center space-y-8 animate-in fade-in duration-200">
           <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 p-4 rounded-full bg-white/5 hover:bg-white/10">
             <X size={24} />
           </button>
           <nav className="flex flex-col items-center space-y-6">
             {['Features', 'Music', 'Culture', 'Radio', 'Shop'].map((item, i) => (
               <a key={item} href="#" className="text-5xl md:text-7xl font-display font-bold hover:text-uw-accent hover:italic transition-all duration-300 tracking-tighter">
                 {item}
               </a>
             ))}
           </nav>
           <div className="absolute bottom-10 flex gap-6">
              {SOCIAL_LINKS.map(link => (
                <a key={link.platform} href={link.url} className="p-3 bg-white/5 rounded-full hover:bg-white hover:text-black transition-colors">
                  {link.icon}
                </a>
              ))}
           </div>
        </div>
      )}

      {/* Grid Container */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-3 md:gap-4 auto-rows-[minmax(160px,auto)]">

        {/* --- ROW 1 --- */}

        {/* 1. Brand / Header (Span 6 cols) */}
        <GridItem className="md:col-span-2 lg:col-span-6 row-span-1 bg-uw-black border-none flex flex-col justify-between p-2 md:p-0 min-h-[140px] md:min-h-auto order-1 md:order-none">
          <div className="flex justify-between items-start">
             <div>
                <h1 className="font-display font-bold text-4xl md:text-6xl tracking-tighter leading-[0.85]">
                  UNRECORDED<br />
                  <span className="text-uw-accent">WORLD</span>
                </h1>
                <div className="flex items-center gap-3 mt-4">
                  <span className="h-[1px] w-12 bg-white/30"></span>
                  <p className="text-xs font-mono uppercase text-gray-400 tracking-widest">Digital Mag & Entertainment</p>
                </div>
             </div>
             <div className="flex gap-2">
               <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors hidden md:block">
                 <Search size={20} />
               </button>
               <button onClick={() => setIsMenuOpen(true)} className="p-3 rounded-full bg-uw-accent text-black hover:bg-white transition-colors">
                 <Menu size={20} />
               </button>
             </div>
          </div>
        </GridItem>

        {/* 2. Navigation Pills (Span 3 cols) */}
        <GridItem className="md:col-span-2 lg:col-span-3 row-span-1 bg-uw-dark p-6 flex flex-col justify-center order-2 md:order-none">
            <div className="flex flex-wrap gap-2">
               {['FEATURES', 'PODCASTS', 'BTS', 'STORIES'].map(tag => (
                 <a key={tag} href="#" className="px-4 py-2 rounded-full border border-white/20 text-xs font-bold hover:bg-white hover:text-black transition-colors uppercase tracking-wider">
                   {tag}
                 </a>
               ))}
            </div>
            <div className="mt-4 flex items-center justify-between text-gray-400">
               <span className="text-xs font-mono">EST. 2024</span>
               <div className="h-1 w-1 bg-uw-accent rounded-full animate-pulse"></div>
            </div>
        </GridItem>

        {/* 3. Subscribe CTA (Span 3 cols) - Moved to order-5 on mobile */}
        <GridItem className="md:col-span-4 lg:col-span-3 row-span-1 bg-uw-accent text-black p-6 flex flex-col justify-between group cursor-pointer hover:scale-[1.02] relative overflow-hidden order-5 md:order-none">
           {/* Background Texture */}
           <img 
             src={DIGEST_IMAGE_URL} 
             alt="Digest Background" 
             className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay pointer-events-none"
           />
           
           <div className="relative z-10 flex justify-between items-start">
              <div className="bg-black/10 p-2 rounded-full backdrop-blur-sm">
                <ArrowUpRight size={20} />
              </div>
              <span className="font-mono text-xs font-bold border border-black/20 px-2 py-1 rounded-md backdrop-blur-sm">NEWSLETTER</span>
           </div>
           <div className="relative z-10">
              <h3 className="font-display font-bold text-2xl leading-none mb-1">THE DIGEST</h3>
              <p className="text-xs font-medium opacity-70">Join the culture. Weekly updates.</p>
           </div>
        </GridItem>


        {/* --- ROW 2 --- */}

        {/* 4. Hero Article (Span 6 cols, 2 rows) - Moved to order-3 on mobile */}
        <GridItem className="md:col-span-4 lg:col-span-6 row-span-2 min-h-[400px] relative group cursor-pointer order-3 md:order-none">
           <div className="absolute inset-0 overflow-hidden">
             <img 
               src={HERO_ARTICLE.imageUrl} 
               alt={HERO_ARTICLE.title}
               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:filter group-hover:grayscale-[0.3]"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
           </div>
           
           <div className="absolute top-6 left-6 flex gap-2">
              <Tag text="Cover Story" className="bg-uw-accent text-black" />
           </div>

           <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full">
              <h2 className="font-display font-bold text-4xl md:text-6xl mb-4 leading-[0.9] tracking-tight group-hover:text-uw-accent transition-colors duration-300">
                {HERO_ARTICLE.title}
              </h2>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t border-white/20 pt-4">
                 <p className="text-gray-200 max-w-md text-sm md:text-lg font-light leading-snug">
                   {HERO_ARTICLE.subtitle}
                 </p>
                 <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-gray-400">
                    <span>{HERO_ARTICLE.author}</span>
                    <span className="text-uw-accent">•</span>
                    <span>{HERO_ARTICLE.date}</span>
                 </div>
              </div>
           </div>
        </GridItem>

        {/* 5. Podcast (Span 3 cols, 2 rows) - Moved to order-4 on mobile */}
        <GridItem className="md:col-span-2 lg:col-span-3 row-span-2 bg-[#121212] flex flex-col p-1 group order-4 md:order-none">
           <div className="relative flex-1 overflow-hidden rounded-[1.5rem] bg-uw-gray">
             <img src={PODCAST_EPISODE.imageUrl} className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" alt="Podcast" />
             
             {/* Center Play Button */}
             <div className="absolute inset-0 flex items-center justify-center">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-16 h-16 rounded-full bg-uw-accent text-black flex items-center justify-center hover:scale-110 transition-transform duration-300 z-20"
                >
                  {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
                </button>
                {/* Ping animation behind button */}
                <div className="absolute w-16 h-16 rounded-full bg-uw-accent/50 animate-ping"></div>
             </div>
             
             {/* EQ Visualizer */}
             <div className="absolute bottom-4 left-0 right-0 flex justify-center items-end gap-1 h-12 px-8">
                {[...Array(12)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-1 bg-white rounded-t-full transition-all duration-300 ${isPlaying ? 'animate-pulse' : ''}`}
                    style={{ height: isPlaying ? `${Math.random() * 100}%` : '20%', animationDelay: `${i * 0.1}s` }} 
                  />
                ))}
             </div>
           </div>
           
           <div className="p-4">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                   <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">On Air</span>
                </div>
                <span className="text-xs font-mono text-gray-500">{PODCAST_EPISODE.duration}</span>
              </div>
              <h3 className="font-display font-bold text-xl leading-tight">{PODCAST_EPISODE.title}</h3>
              <p className="text-sm text-gray-400 mt-1">Guest: <span className="text-white">{PODCAST_EPISODE.guest}</span></p>
           </div>
        </GridItem>

        {/* 6. Trending List (Span 3 cols, 2 rows) - Order 6 */}
        <GridItem className="md:col-span-2 lg:col-span-3 row-span-2 bg-uw-gray p-6 flex flex-col relative overflow-hidden order-6 md:order-none">
           {/* Background Noise/Texture */}
           <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
           
           <div className="relative z-10 flex flex-col h-full">
             <h3 className="font-display font-bold text-2xl mb-6">LATEST DROPS</h3>
             <div className="flex-1 space-y-4 overflow-y-auto scrollbar-hide">
               {[1, 2, 3, 4].map((item, idx) => (
                 <div key={idx} className="group/item cursor-pointer border-b border-white/5 pb-4 last:border-0">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs text-uw-accent font-mono">0{item}</span>
                      <ArrowUpRight size={12} className="opacity-0 group-hover/item:opacity-100 transition-opacity text-uw-accent" />
                    </div>
                    <p className="font-medium text-sm md:text-base leading-tight text-gray-300 group-hover/item:text-white transition-colors">
                      {["Underground raving in Manchester returns", "Why film cameras are expensive again", "Top 5 independent magazines to read", "Interview: The future of UK Drill"][idx]}
                    </p>
                 </div>
               ))}
             </div>
             <button className="mt-4 w-full py-3 rounded-xl bg-white/5 hover:bg-white hover:text-black transition-colors text-xs font-bold uppercase tracking-widest">
                View Archive
             </button>
           </div>
        </GridItem>


        {/* --- ROW 3 --- */}

        {/* 7. Secondary Articles (Horizontal Scroll on Mobile, Grid on Desktop) - Order 7 */}
        {LATEST_ARTICLES.map((article, i) => (
          <GridItem key={article.id} className="md:col-span-2 lg:col-span-4 row-span-1 min-h-[240px] group cursor-pointer border-0 order-7 md:order-none">
             <img 
               src={article.imageUrl} 
               alt={article.title} 
               className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-50" 
             />
             <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors" />
             
             <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <Tag text={article.category} className="bg-white text-black mb-3" />
                  <h3 className="font-display font-bold text-2xl leading-none mb-2">{article.title}</h3>
                  <p className="text-xs font-mono text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                    READ STORY ->
                  </p>
                </div>
             </div>
          </GridItem>
        ))}

        {/* 8. Socials / Community Tile - Order 8 */}
        <GridItem className="md:col-span-2 lg:col-span-12 row-span-1 bg-uw-dark p-6 flex items-center justify-between order-8 md:order-none">
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 w-full">
               <h3 className="font-display font-bold text-xl md:text-3xl whitespace-nowrap">JOIN THE COMMUNITY</h3>
               <div className="h-[1px] bg-white/10 flex-1 hidden md:block"></div>
               <div className="flex gap-4">
                  {SOCIAL_LINKS.map(link => (
                    <a key={link.platform} href={link.url} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-uw-accent hover:text-black transition-all group/social">
                       {link.icon}
                       <span className="text-xs font-bold">{link.username}</span>
                    </a>
                  ))}
               </div>
            </div>
        </GridItem>

      </div>
      
      {/* Footer */}
      <footer className="max-w-[1400px] mx-auto mt-24 pb-12 px-2 border-t border-white/10 pt-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
           <div className="col-span-1 md:col-span-2">
             <h2 className="font-display font-bold text-3xl tracking-tighter">UNRECORDED<span className="text-uw-accent">WORLD</span></h2>
             <p className="mt-4 text-gray-500 text-sm max-w-sm">
               A digital platform documenting the unrecorded culture of our generation. Music, Style, Art, and Stories from the underground.
             </p>
           </div>
           <div>
             <h4 className="font-bold mb-4">PLATFORM</h4>
             <ul className="space-y-2 text-sm text-gray-400">
               <li><a href="#" className="hover:text-white">Latest Stories</a></li>
               <li><a href="#" className="hover:text-white">Podcasts</a></li>
               <li><a href="#" className="hover:text-white">Shop</a></li>
               <li><a href="#" className="hover:text-white">Submit Music</a></li>
             </ul>
           </div>
           <div>
             <h4 className="font-bold mb-4">INFO</h4>
             <ul className="space-y-2 text-sm text-gray-400">
               <li><a href="#" className="hover:text-white">About Us</a></li>
               <li><a href="#" className="hover:text-white">Careers</a></li>
               <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
               <li><a href="#" className="hover:text-white">Contact</a></li>
             </ul>
           </div>
        </div>
        <div className="mt-12 text-center text-[10px] text-gray-700 font-mono uppercase">
           © 2024 UNRECORDED WORLD LTD. LONDON, UK.
        </div>
      </footer>
    </div>
  );
};