import { Product, Review } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'yugam-quantum-earbuds',
    name: 'Yugam Quantum Earbuds',
    tagline: 'Active AI Noise Cancellation & Neural Audio Sync',
    price: 6999,
    originalPrice: 9999,
    rating: 4.9,
    reviewCount: 1280,
    category: 'Audio',
    tags: ['Flagship', 'Best Seller', 'AI Audio'],
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?q=80&w=1000&auto=format&fit=crop'
    ],
    specs: {
      'Latency': '0.01ms Ultra-Low Sync',
      'Battery Life': '50 Hours Total (Case + ANC)',
      'Noise Cancellation': '52dB Hybrid Active AI ANC',
      'Drivers': '12mm Titanium Bionic Drivers',
      'Connectivity': 'Bluetooth 5.4 + Yugam Low-Latency Dongle',
      'Water Resistance': 'IPX8 Waterproof',
      'Origin': 'Designed & Assembled in India'
    },
    inStock: true,
    stockLeft: 14,
    isNew: true,
    description: 'Engineered in Bengaluru for audiophiles and gamers alike. The Yugam Quantum Earbuds utilize an onboard neural processor to dynamically isolate background noise while delivering spatial 360-degree high-definition audio.',
    features: [
      'Real-time AI voice isolation for crystal clear Indian bilingual phone calls',
      'Custom EQ tuning profiles via Yugam Sync App',
      'Wireless Qi Fast Charging (10 min charge = 6 hrs playback)',
      'Dual Device Seamless Pairing'
    ]
  },
  {
    id: 'yugam-vision-air',
    name: 'Yugam Vision Air',
    tagline: 'Next-Gen AR Smart Glasses with Micro-OLED HUD',
    price: 49999,
    originalPrice: 59999,
    rating: 4.8,
    reviewCount: 430,
    category: 'AR/VR',
    tags: ['Trending', 'Next-Gen', 'AR Tech'],
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1000&auto=format&fit=crop'
    ],
    specs: {
      'Display': 'Dual Sony Micro-OLED (120Hz 1080p per eye)',
      'Field of View': '50° Virtual 201-inch Screen',
      'Weight': 'Only 76 grams lightweight titanium frame',
      'Audio': 'Directional Acoustic Speakers',
      'Compatibility': 'Android, iOS, Steam Deck, Mac & Windows PC'
    },
    inStock: true,
    stockLeft: 8,
    isNew: true,
    description: 'Transform your everyday viewing experience into a massive 201-inch floating virtual cinema screen. Featherlight design with prescription lens support and anti-glare electrochromic dimming.',
    features: [
      'Electrochromic lens dimming for outdoors under bright Indian sunlight',
      'Yugam Spatial Anchor for multi-monitor desktop workspace',
      'TÜV Rheinland certified Low Blue Light & Flicker-Free display'
    ]
  },
  {
    id: 'yugam-apex-pro',
    name: 'Yugam Apex Pro',
    tagline: 'AI Magnetic Hall-Effect Mechanical Keyboard',
    price: 12499,
    originalPrice: 15999,
    rating: 4.9,
    reviewCount: 890,
    category: 'Peripherals',
    tags: ['Best Seller', 'Pro Gaming'],
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=1000&auto=format&fit=crop'
    ],
    specs: {
      'Switches': 'Yugam Magnetic Hall-Effect Rapid Trigger',
      'Actuation Point': '0.1mm - 4.0mm Dynamic Adjustable',
      'Polling Rate': '8000Hz (0.125ms response time)',
      'Keycaps': 'Double-shot PBT Matte Metallic Texture',
      'RGB Lighting': 'Per-Key Cyber Neon RGB Matrix'
    },
    inStock: true,
    stockLeft: 19,
    description: 'Dominate every game with millisecond-level precision. The Apex Pro features magnetic switches with Rapid Trigger capability, allowing instant key reset the moment you release pressure.',
    features: [
      'Dynamic Actuation tuning per key for customized typing and gaming modes',
      'Gasket mounted aerospace aluminum chassis',
      'Custom CNC volume dial and OLED status widget screen'
    ]
  },
  {
    id: 'yugam-stealth-pro',
    name: 'Yugam Stealth Pro',
    tagline: 'Ultralight 49g Tri-Mode Wireless Gaming Mouse',
    price: 4999,
    originalPrice: 6499,
    rating: 4.7,
    reviewCount: 650,
    category: 'Peripherals',
    tags: ['Popular', 'Esports Grade'],
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=1000&auto=format&fit=crop'
    ],
    specs: {
      'Weight': '49g Featherlight Carbon Composite Shell',
      'Sensor': 'PAW3395 Optical (32,000 DPI, 650 IPS)',
      'Polling Rate': '4000Hz Wireless Nano Dongle Included',
      'Battery Life': '110 Hours Constant Play',
      'Connection': '2.4GHz Wireless / Bluetooth 5.3 / USB-C Paracord'
    },
    inStock: true,
    stockLeft: 22,
    description: 'Engineered for competitive esports precision. Pure uncompromised ergonomics combined with 4000Hz hyper-polling rate wireless speed and zero mouse drag.',
    features: [
      '100% Pure PTFE Skates for liquid smooth glide',
      'Optical micro switches rated for 90 Million clicks with zero double-click issue',
      'Web-based Yugam Driver - setup without installing bulky software'
    ]
  },
  {
    id: 'yugam-neural-buds',
    name: 'Yugam Neural Buds',
    tagline: '24-Bit Hi-Res Lossless Audio with Spatial Head Tracking',
    price: 8999,
    originalPrice: 11999,
    rating: 4.8,
    reviewCount: 940,
    category: 'Audio',
    tags: ['New Launch', 'Hi-Res Audio'],
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1000&auto=format&fit=crop'
    ],
    specs: {
      'Audio Codec': 'LDAC / LHDC 5.0 Lossless Audio Transmit',
      'Drivers': 'Dual Coaxial Planar Magnetic + Dynamic Driver',
      'ANC': '48dB Adaptive Environmental Noise Control',
      'Microphones': '6 AI Beamforming Mics with Wind Guard'
    },
    inStock: true,
    stockLeft: 11,
    isNew: true,
    description: 'Immerse yourself in master studio quality sound with studio planar drivers and 3D spatial head tracking that adjusts soundstage in real time as you turn your head.',
    features: [
      '24-bit/96kHz Hi-Res Audio Wireless certification',
      'Custom audio hearing profile test in Yugam App',
      'Smart in-ear detection & swipe touch volume gesture controls'
    ]
  },
  {
    id: 'yugam-hyperbook-ultra',
    name: 'Yugam HyperBook Ultra',
    tagline: 'Dual 4K Touch OLED Creator Laptop with Neural NPU',
    price: 139999,
    originalPrice: 159999,
    rating: 4.9,
    reviewCount: 310,
    category: 'Laptops',
    tags: ['Pro Series', 'Dual Screen'],
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1000&auto=format&fit=crop'
    ],
    specs: {
      'Processor': 'Intel Core Ultra 9 185H with 45 TOPS NPU',
      'Graphics': 'NVIDIA GeForce RTX 4070 8GB GDDR6',
      'Display': 'Dual 14" 3K OLED 120Hz Touchscreen Monitors',
      'RAM': '32GB LPDDR5X 7467MHz',
      'Storage': '2TB PCIe Gen 4 NVMe SSD',
      'Battery': '99.9Whr with 140W GaN Fast Charger'
    },
    inStock: true,
    stockLeft: 5,
    description: 'The pinnacle of workstation versatility. Featuring dual seamless 120Hz touch OLED panels that fold out into a giant 19.8-inch virtual workstation canvas.',
    features: [
      'Detachable magnetic tactile Bluetooth keyboard',
      'Integrated Kickstand for portrait and landscape multi-tasking',
      'Thunderbolt 4 + HDMI 2.1 + SD Card Express Reader'
    ]
  },
  {
    id: 'yugam-pulse-matrix',
    name: 'Yugam Pulse Matrix',
    tagline: 'Holographic AMOLED Smartwatch with ECG & Stress AI',
    price: 14999,
    originalPrice: 18999,
    rating: 4.8,
    reviewCount: 780,
    category: 'Wearables',
    tags: ['Hot Seller', 'Health Tech'],
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop'
    ],
    specs: {
      'Display': '1.96" Ultra Bright 2000-nits Curved AMOLED',
      'Sensors': 'Medical-Grade ECG, SpO2, Continuous Heart Rate & Temperature',
      'Battery': 'Up to 14 Days Typical Usage',
      'GPS': 'Dual-Band L1+L5 6-Satellite Positioning',
      'Body Material': 'Titanium Alloy Bezel with Sapphire Crystal Glass'
    },
    inStock: true,
    stockLeft: 17,
    description: 'Track your health, outdoor adventures, and connected lifestyle with medical precision. Designed to withstand tough Indian weather conditions with 5ATM water resistance.',
    features: [
      'Built-in Speaker & Mic for Bluetooth HD Calling',
      '150+ Professional Sports Modes with AI Coach',
      'Always-on Display with 200+ customizable cyber watch faces'
    ]
  },
  {
    id: 'yugam-core-power-100w',
    name: 'Yugam Core Power 100W',
    tagline: 'GaN III Magnetic Wireless Power Bank & Hub (25,000mAh)',
    price: 3499,
    originalPrice: 4999,
    rating: 4.9,
    reviewCount: 1120,
    category: 'Accessories',
    tags: ['Essential', 'Power'],
    image: 'https://images.unsplash.com/photo-1609592424009-583f71c4c95d?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1609592424009-583f71c4c95d?q=80&w=1000&auto=format&fit=crop'
    ],
    specs: {
      'Capacity': '25,000mAh Flight-Approved Lithium Polymer',
      'Output': '100W Max USB-C PD 3.0 + 15W MagFast Wireless',
      'Display': 'Real-time Watts Output LED Smart HUD',
      'Ports': '2x USB-C PD, 1x USB-A QC 4.0'
    },
    inStock: true,
    stockLeft: 30,
    description: 'Charge your laptop, smartphone, and earbuds simultaneously at full turbo speed. High-grade aircraft aluminum heat dissipation keeps temperature safe.',
    features: [
      'Pass-through charging support',
      '15W Snap-on magnetic wireless charging for iPhone & Android',
      'Complies with Indian Bureau of Energy Efficiency (BEE) safety standards'
    ]
  }
];

export const SAMPLE_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    userName: 'Aarav Sharma',
    location: 'Bengaluru, KA',
    rating: 5,
    date: '18 July 2026',
    comment: 'The latency on the Quantum Earbuds while playing Valorant is practically nonexistent! Super proud to see an Indian brand producing hardware that outclasses global flagships.',
    verifiedPurchase: true
  },
  {
    id: 'rev-2',
    userName: 'Priya Sundaram',
    location: 'Chennai, TN',
    rating: 5,
    date: '12 July 2026',
    comment: 'Ordered the Vision Air AR Glasses and got it delivered in 2 days in Chennai! The screen clarity feels like sitting in an IMAX theater.',
    verifiedPurchase: true
  },
  {
    id: 'rev-3',
    userName: 'Vikramaditya Roy',
    location: 'Mumbai, MH',
    rating: 5,
    date: '04 July 2026',
    comment: 'Yugam Apex Pro keyboard is an absolute masterpiece. Rapid trigger feels surreal for fast counter-strafing. 10/10 build quality!',
    verifiedPurchase: true
  },
  {
    id: 'rev-4',
    userName: 'Neha Gupta',
    location: 'Delhi, DL',
    rating: 4,
    date: '28 June 2026',
    comment: 'Excellent packaging and the 2-Year Yugam Care warranty gives immense peace of mind. Customer support resolved my query on WhatsApp within 10 minutes.',
    verifiedPurchase: true
  }
];
