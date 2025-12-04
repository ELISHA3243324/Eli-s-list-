import { useState, useMemo } from 'react';
import { 
  Gift, 
  Monitor, 
  Headphones, 
  Cable, 
  Gamepad2, 
  Circle, 
  Zap, 
  Battery, 
  Usb, 
  Shield, 
  Briefcase, 
  Flashlight, 
  Lightbulb, 
  Package, 
  CreditCard, 
  ShoppingBag, 
  Keyboard, 
  Mouse, 
  SquareStack, 
  Armchair, 
  Layers,
  Glasses,
  Watch,
  Smartphone,
  Video,
  Wrench,
  Lamp
} from 'lucide-react';

const items = [
  {
    id: 1,
    name: 'bbtac m83 full auto airsoft gun',
    icon: Gamepad2,
    color: 'from-red-500 to-pink-600',
    link: 'https://a.co/d/14yhS9G',
    category: 'tech'
  },
  {
    id: 2,
    name: 'Quest link cable',
    icon: Cable,
    color: 'from-blue-500 to-cyan-600',
    link: 'https://a.co/d/4DEMnN1',
    category: 'tech'
  },
  {
    id: 3,
    name: 'Real mic',
    icon: Headphones,
    color: 'from-purple-500 to-pink-600',
    link: 'https://a.co/d/bVgOEkh',
    category: 'tech'
  },
  {
    id: 4,
    name: 'PXN V99 PC Racing Wheel',
    icon: Circle,
    color: 'from-green-500 to-emerald-600',
    link: 'https://a.co/d/0MDA3j3',
    category: 'simracing'
  },
  {
    id: 5,
    name: 'FIFINE Wired Gaming Headset',
    icon: Headphones,
    color: 'from-orange-500 to-red-600',
    link: 'https://a.co/d/0iTtCqE',
    category: 'tech'
  },
  {
    id: 6,
    name: 'Desk L',
    icon: Monitor,
    color: 'from-indigo-500 to-purple-600',
    link: 'https://a.co/d/3EdLCWt',
    category: 'room'
  },
  {
    id: 7,
    name: 'Hoodies',
    icon: ShoppingBag,
    color: 'from-teal-500 to-cyan-600',
    link: 'https://www.amazon.com/boys-hoodies-14-16/s?k=boys+hoodies+14-16',
    category: 'clothing'
  },
  {
    id: 8,
    name: 'Sweat pants',
    icon: ShoppingBag,
    color: 'from-sky-500 to-blue-600',
    link: 'https://www.amazon.com/sweatpants-13-year-old-boys/s?k=sweatpants+for+13+year+old+boys',
    category: 'clothing'
  },
  {
    id: 9,
    name: 'Mini desk vacuum',
    icon: Zap,
    color: 'from-yellow-500 to-orange-600',
    link: 'https://www.amazon.com/ODISTAR-Endurance-Cordless-Rotatable-Keyboard/dp/B07Q128V6W',
    category: 'gear'
  },
  {
    id: 10,
    name: 'Power bank (10,000 mAh)',
    icon: Battery,
    color: 'from-lime-500 to-green-600',
    link: 'https://www.amazon.com/Anker-Portable-Charger-Charging-Battery/dp/B0CZ9M6X8Q',
    category: 'gear'
  },
  {
    id: 11,
    name: 'Usb hub',
    icon: Usb,
    color: 'from-violet-500 to-purple-600',
    link: 'https://www.amazon.com/Powered-intpw-Charging-Adapter-Aluminum/dp/B0DT6Z3R4F/ref=aclp_campaign-pg_ast_sto_dp_puis',
    category: 'gear'
  },
  {
    id: 12,
    name: 'Sim racing gloves (Small)',
    icon: Shield,
    color: 'from-slate-600 to-gray-800',
    link: 'https://www.amazon.com/SOLO-QUEEN-Sim-Racing-Steering-Simulators/dp/B0F54GJJNN',
    category: 'simracing'
  },
  {
    id: 13,
    name: 'Patrol gloves',
    icon: Shield,
    color: 'from-zinc-600 to-slate-800',
    link: 'https://www.amazon.com/First-Tactical/dp/B0768Q5NDW',
    category: 'gear'
  },
  {
    id: 14,
    name: 'Tactical backpack',
    icon: Briefcase,
    color: 'from-amber-500 to-orange-600',
    link: 'https://www.amazon.com/dp/B0DGG1FBLR/?th=1',
    category: 'gear'
  },
  {
    id: 15,
    name: 'Big flashlight',
    icon: Flashlight,
    color: 'from-yellow-400 to-amber-600',
    link: 'https://a.co/d/2pVco8n',
    category: 'gear'
  },
  {
    id: 16,
    name: 'LED light bar',
    icon: Lightbulb,
    color: 'from-pink-500 to-rose-600',
    link: 'https://www.amazon.com/Monitor-Gaming-Keyboard-Million-Wireless/dp/B0DNM4QRDF',
    category: 'room'
  },
  {
    id: 17,
    name: 'Cable-management',
    icon: Package,
    color: 'from-emerald-500 to-teal-600',
    link: 'https://a.co/d/imFjNhf',
    category: 'room'
  },
  {
    id: 18,
    name: 'Cleaning Gel Universal Dust Cleaner',
    icon: CreditCard,
    color: 'from-blue-600 to-indigo-700',
    link: 'https://a.co/d/0RYcFJn',
    category: 'other'
  },
  {
    id: 19,
    name: 'GTPLAYER Gaming Chair',
    icon: Armchair,
    color: 'from-red-600 to-rose-700',
    link: 'https://www.amazon.com/GTPLAYER-Computer-Armrests-Footrest-Ergonomic/dp/B0F9YFX3QN',
    category: 'room'
  },
  {
    id: 20,
    name: 'Mechanical gaming keyboard (RGB)',
    icon: Keyboard,
    color: 'from-cyan-500 to-blue-600',
    link: 'https://www.amazon.com/Snpurdiri-Keyboard-Ultra-Compact-Waterproof-Black-White/dp/B097T276QL',
    category: 'tech'
  },
  {
    id: 21,
    name: 'Logitech G502 HERO Gaming Mouse',
    icon: Mouse,
    color: 'from-fuchsia-500 to-pink-600',
    link: 'https://www.amazon.com/Logitech-LIGHTSPEED-Wireless-Gaming-Mouse/dp/B07CMS5Q6P',
    category: 'tech'
  },
  {
    id: 22,
    name: 'RGB mousepad (Large)',
    icon: SquareStack,
    color: 'from-violet-600 to-purple-700',
    link: 'https://www.amazon.com/LUXCOMS-Oversized-Extended-，Non-Slip-Mat，31-5X/dp/B07GSXJZSV',
    category: 'tech'
  },
  {
    id: 23,
    name: 'PXN A10 Sim Racing Rig Stand',
    icon: Layers,
    color: 'from-gray-700 to-slate-900',
    link: 'https://www.amazon.com/PXN-Racing-Wheel-Stand-PlayStation-4/dp/B0DHRZTK3C',
    category: 'simracing'
  },
  {
    id: 24,
    name: 'Monitor arm mount',
    icon: Monitor,
    color: 'from-blue-700 to-indigo-800',
    link: 'https://www.walmart.com/ip/SINGLE-SPRING-MNT/12903605466?wl13=269&selectedSellerId=0&wmlspartner',
    category: 'room'
  },
  {
    id: 25,
    name: 'RGB headset stand with USB hub',
    icon: Headphones,
    color: 'from-rose-500 to-red-600',
    link: 'https://www.amazon.com/Tilted-Nation-Gaming-Headset-Stand/dp/B088P7CP7T',
    category: 'tech'
  },
  {
    id: 26,
    name: 'Gaming Blue Light Glasses',
    icon: Glasses,
    color: 'from-sky-500 to-indigo-600',
    link: 'https://www.amazon.com/KLIM-Optics-Blocking-Glasses-Protection/dp/B0784GX9FM',
    category: 'tech'
  },
  {
    id: 29,
    name: 'Adjustable Phone & Tablet Stand',
    icon: Smartphone,
    color: 'from-gray-500 to-zinc-700',
    link: 'https://www.amazon.com/Lamicall-Phone-Stand-Adjustable-Holder/dp/B01HPI5AM2',
    category: 'tech'
  },
  {
    id: 30,
    name: '1080p Webcam with Microphone',
    icon: Video,
    color: 'from-red-500 to-orange-600',
    link: 'https://www.amazon.com/NexiGo-Microphone-Computer-110-degree-Conferencing/dp/B088TSR6YJ',
    category: 'tech'
  },
  {
    id: 31,
    name: 'Xbox Controller Charging Dock',
    icon: Gamepad2,
    color: 'from-green-600 to-lime-500',
    link: 'https://www.amazon.com/Controller-2x2550mAh-Rechargeable-Charging-Batteries/dp/B09MLSJHN2',
    category: 'tech'
  },
  {
    id: 32,
    name: 'Keyboard Wrist Rest Pad',
    icon: Keyboard,
    color: 'from-neutral-600 to-stone-700',
    link: 'https://www.amazon.com/HyperX-Wrist-Rest-Anti-Slip-Ergonomic/dp/B07GP7JXQY',
    category: 'tech'
  },
  {
    id: 33,
    name: 'EDC Multi-Tool Pocket Knife',
    icon: Wrench,
    color: 'from-stone-600 to-neutral-800',
    link: 'https://www.amazon.com/GERBER-Suspension-NXT-Multi-Tool-30-001364/dp/B07DD69QN3',
    category: 'gear'
  },
  {
    id: 34,
    name: 'Smart Watch',
    icon: Watch,
    color: 'from-blue-600 to-slate-700',
    link: 'https://a.co/d/i07KyJg',
    category: 'gear'
  },

  {
    id: 38,
    name: 'Winter Beanie Hat Scarf Gloves',
    icon: ShoppingBag,
    color: 'from-red-600 to-rose-700',
    link: 'https://a.co/d/5G185iP',
    category: 'clothing'
  },
  {
    id: 39,
    name: 'Gaming Chair Lumbar Pillow',
    icon: Armchair,
    color: 'from-purple-500 to-indigo-600',
    link: 'https://a.co/d/6ViKR8c',
    category: 'room'
  },
  {
    id: 40,
    name: 'Cable Clips Organizer',
    icon: Package,
    color: 'from-teal-500 to-cyan-600',
    link: 'https://a.co/d/3ho5Ltz',
    category: 'room'
  },
  {
    id: 46,
    name: 'Folding Pocket Knife',
    icon: Wrench,
    color: 'from-zinc-600 to-gray-800',
    link: 'https://www.amazon.com/Kershaw-Cryo-Folding-Knife-SpeedSafe/dp/B0074FI28Q',
    category: 'gear'
  },
  {
    id: 48,
    name: 'Race gloves (Small)',
    icon: Shield,
    color: 'from-blue-600 to-cyan-700',
    link: 'https://www.amazon.com/STRASSE-Racing-Simulator-Driving-Steering-Controller/dp/B0C6K1Y6CG',
    category: 'simracing'
  },
  {
    id: 50,
    name: 'Handbrake for Sim Racing',
    icon: Shield,
    color: 'from-red-600 to-pink-700',
    link: 'https://a.co/d/gGrZP2V',
    category: 'simracing'
  },

];

const categories = [
  { id: 'all', name: 'All Items', icon: Gift },
  { id: 'tech', name: 'Tech & Gaming', icon: Gamepad2 },
  { id: 'simracing', name: 'Sim Racing', icon: Circle },
  { id: 'clothing', name: 'Clothing', icon: ShoppingBag },
  { id: 'gear', name: 'Gear & Accessories', icon: Zap },
  { id: 'room', name: 'Room & Setup', icon: Monitor },
  { id: 'other', name: 'Other', icon: Gift }
];

function Snowflake({ style }) {
  return (
    <div
      className="absolute text-white text-2xl opacity-50 animate-pulse pointer-events-none"
      style={style}
    >
      *
    </div>
  );
}

function GiftCard({ item, isHovered, onHover, onLeave }) {
  const Icon = item.icon;
  
  return (
    <div
      className="group relative"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div className={`
        bg-white/10 backdrop-blur-lg rounded-3xl p-6 
        border-2 border-white/20 shadow-2xl
        transform transition-all duration-300 ease-out h-full
        ${isHovered ? 'scale-105 -rotate-1 border-yellow-300/50' : 'scale-100'}
        hover:shadow-yellow-300/30
      `}>
        <div className={`
          bg-gradient-to-br ${item.color} 
          w-16 h-16 rounded-2xl flex items-center justify-center mb-4
          transform transition-transform duration-300
          ${isHovered ? 'rotate-12 scale-110' : ''}
        `}>
          <Icon className="w-8 h-8 text-white" />
        </div>

        <h3 className="text-xl font-bold text-white mb-4 min-h-[3.5rem] leading-tight">
          {item.name}
        </h3>

        {item.link ? (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`
              block w-full py-3 px-4 rounded-xl font-bold text-center
              bg-gradient-to-r from-green-500 to-emerald-600
              text-white shadow-lg
              transform transition-all duration-300
              hover:scale-105 hover:shadow-green-500/50
              ${isHovered ? 'animate-pulse' : ''}
            `}
          >
            View Product
          </a>
        ) : (
          <div className="w-full py-3 px-4 rounded-xl font-semibold text-center bg-white/20 text-white/70 text-sm">
            No specific link
          </div>
        )}

        {isHovered && (
          <div className="absolute -top-3 -right-3 bg-yellow-400 text-red-900 font-bold px-3 py-1 rounded-full shadow-lg transform rotate-12 text-2xl animate-bounce">
            <Gift className="w-5 h-5" />
          </div>
        )}
      </div>
    </div>
  );
}

export default function ChristmasList() {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const snowflakes = useMemo(() => {
    const flakes = [];
    for (let i = 0; i < 30; i++) {
      flakes.push({
        key: i,
        style: {
          left: `${(i * 3.33) % 100}%`,
          top: `${(i * 7.77) % 100}%`,
          animationDelay: `${(i * 0.1) % 3}s`,
          animationDuration: `${2 + (i % 3)}s`
        }
      });
    }
    return flakes;
  }, []);

  const filteredItems = activeCategory === 'all' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-950 via-green-950 to-emerald-950 p-4 md:p-8">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {snowflakes.map((snowflake) => (
          <Snowflake key={snowflake.key} style={snowflake.style} />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <Gift className="w-16 h-16 md:w-24 md:h-24 text-yellow-300 animate-bounce" />
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4 drop-shadow-2xl">
            Eli's Christmas List
          </h1>
          <p className="text-lg md:text-xl text-green-200 font-light">
            {filteredItems.length} amazing items to make Eli's Christmas magical!
          </p>
          <div className="mt-6 h-1 w-64 mx-auto bg-gradient-to-r from-transparent via-yellow-300 to-transparent rounded-full"></div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => {
            const CategoryIcon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`
                  px-6 py-3 rounded-full font-semibold text-sm md:text-base
                  transform transition-all duration-300 flex items-center gap-2
                  ${activeCategory === cat.id 
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white scale-110 shadow-2xl' 
                    : 'bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:scale-105'
                  }
                `}
              >
                <CategoryIcon className="w-4 h-4" />
                {cat.name}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <GiftCard
              key={item.id}
              item={item}
              isHovered={hoveredItem === item.id}
              onHover={() => setHoveredItem(item.id)}
              onLeave={() => setHoveredItem(null)}
            />
          ))}
        </div>

        <div className="text-center mt-16 space-y-4">
          <p className="text-2xl md:text-3xl font-bold text-yellow-300 drop-shadow-lg">
            Ho Ho Ho! Merry Christmas!
          </p>
          <p className="text-base md:text-lg text-white/80 font-light">
            Click the green buttons to view products!
          </p>
        </div>
      </div>
    </div>
  );
}