import React, { useState } from 'react';
import {
  Gamepad2,
  FolderOpen,
  Github,
  Globe,
  ExternalLink,
  Play,
  Film,
  Sparkles,
  Layers,
  Cpu,
  Trophy,
  Maximize2,
  X,
  Compass,
  CheckCircle2,
  ChevronRight,
  Filter,
  Monitor,
  Flame,
  Boxes,
  ShieldCheck,
  Building2,
  Lock,
  Info,
  Heart,
  Zap,
  Award,
  Timer,
  RefreshCw,
  PlayCircle,
  Skull,
  Activity,
  Fish,
} from 'lucide-react';
import realGameScreenshot from '../../assets/images/conveyor_realms_preview.png';

export interface LocalizedString {
  en: string;
  es: string;
}

export interface LocalizedArray {
  en: string[];
  es: string[];
}

export type WorkClassification = 'aaa-studio' | 'personal-rnd' | 'enterprise-client' | 'proprietary-platform';

export interface ProjectItem {
  id: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  category: 'all' | 'virtual-env' | 'aaa-games' | 'simulation' | 'art';
  categoryLabel: LocalizedString;
  workClassification: WorkClassification;
  year: string;
  engine: string;
  mediaType: 'video' | 'image' | 'external';
  mediaSrc?: string;
  youtubeId?: string;
  thumbnailSrc?: string;
  mediaNote?: LocalizedString;
  description: LocalizedString;
  highlights: LocalizedArray;
  techStack: string[];
  externalUrl?: string;
  externalLabel?: LocalizedString;
  channelUrl?: string;
  channelLabel?: LocalizedString;
  mobyGamesUrl?: string;
  galleryImages?: Array<{ src: string; caption?: LocalizedString }>;
  extraVideoSrc?: string;
  featured?: boolean;
}

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'tile-absorber-3d',
    title: {
      en: 'Conveyor Realms (Tile Absorber 3D)',
      es: 'Conveyor Realms (Tile Absorber 3D)',
    },
    subtitle: {
      en: 'Original Playable 3D Action-Puzzle Engine, Runners & Evolving Wildcard Architecture',
      es: 'Motor de Puzzle-Acción 3D Original Jugable, Runners y Arquitectura de Comodines',
    },
    category: 'virtual-env',
    categoryLabel: {
      en: 'Playable 3D Game & Engine',
      es: 'Videojuego 3D Jugable & Motor',
    },
    workClassification: 'personal-rnd',
    year: '2026',
    engine: 'Three.js / WebGL / TypeScript / React',
    mediaType: 'video',
    mediaSrc: '/assets/videos/conveyor-realms-gameplay.mp4',
    thumbnailSrc: realGameScreenshot,
    mediaNote: {
      en: 'Real gameplay video capture of Conveyor Realms (Tile Absorber 3D) engineered by Isaac Gómez Estrada in Three.js with orthogonal conveyor tracks, 3-tier wildcards, chain bombs/rainbows, and Supabase cloud leaderboards.',
      es: 'Video de gameplay real de Conveyor Realms (Tile Absorber 3D) desarrollado por Isaac Gómez Estrada en Three.js con pistas ortogonales, comodines de 3 tiers, fichas explosivas/arcoiris en cadena y rankings en Supabase.',
    },
    description: {
      en: 'A high-speed 3D spatial puzzle-action game designed, architected, and built from scratch. Features color-coded autonomous runners patrolling an isometric floating tile grid on elevated conveyor belts. Incorporates exposed-edge tile absorption algorithms, bomb & rainbow chain reactions, an evolving 3-tier wildcard system, 9 procedural WebGL biomes, and a 5-heart asynchronous life regeneration system.',
      es: 'Videojuego de puzzle-acción espacial en 3D diseñado, arquitecturado e implementado desde cero. Incluye runners autónomos por color sobre bandas transportadoras elevadas, absorción perimetral expuesta, detonaciones en cadena (bomba/arcoiris), comodines de 3 tiers, 9 biomas WebGL y economía de vidas con regeneración asíncrona.',
    },
    highlights: {
      en: [
        'Autonomous 3D Runners & Orthogonal Conveyor Loop: Directional path routing with color queue state machine and collision detection',
        'Exposed-Edge Tile Absorption Algorithm: Evaluates real-time obstruction masks so only unblocked outer-tier tiles can be absorbed',
        'Special Bomb & Rainbow Tiles + 3-Tier Wildcards: Explosive chain clearing and tactical trade-off skills',
        'Dynamic Streak XP & Star Ratings: Exponential combo multipliers, 3-star ratings, and 9 procedural WebGL biomes',
        '5-Heart Life & Death Economy: 5-slot queue overflow penalty, 20-minute regeneration clock, and emergency rescue',
        'Cloud Highscore & Session Caching: Supabase real-time leaderboard integration with localStorage session persistence',
      ],
      es: [
        'Runners 3D Autónomos y Circuito Ortogonal: Ruteo direccional con máquina de estados de cola y trazado de colisiones',
        'Algoritmo de Absorción Perimetral Expuesta: Evalúa obstrucciones en tiempo real para liberar piezas de afuera hacia adentro',
        'Fichas Bomba & Arcoiris + Comodines de 3 Tiers: Detonación en cadena y habilidades tácticas evolutivas',
        'XP Dinámica por Rachas y Estrellas: Multiplicadores de combo, evaluación de 1 a 3 estrellas y 9 biomas procedurales',
        'Economía de Vida y Muerte de 5 Corazones: Control de saturación de cola, regeneración de 20 min y rescate de emergencia',
        'Récord Global en Supabase y Caché Offline: Persistencia automática por nivel y ranking compartido',
      ],
    },
    techStack: [
      'Three.js',
      'WebGL',
      'TypeScript',
      'React 19',
      'Supabase Cloud',
      'Procedural Shaders',
      'Web Audio API',
      'Tailwind CSS',
    ],
    featured: true,
  },
  {
    id: 'fish-feeder-3d',
    title: {
      en: 'Fish Feeder 3D (Coral Cove Ocean Edition)',
      es: 'Fish Feeder 3D (Edición Oceánica Coral Cove)',
    },
    subtitle: {
      en: 'Procedural Marine Species, 3-Layer Pearl Shields & Aquatic Conveyor Mechanics',
      es: 'Especies Marinas Procedurales, Perlas con Escudos de 3 Capas y Mecánicas Oceánicas',
    },
    category: 'virtual-env',
    categoryLabel: {
      en: 'Playable 3D Marine Puzzle',
      es: 'Puzzle Marino 3D Jugable',
    },
    workClassification: 'personal-rnd',
    year: '2026',
    engine: 'Three.js / WebGL / Procedural Fauna',
    mediaType: 'video',
    mediaSrc: '/assets/videos/fish-feeder-gameplay.mp4',
    thumbnailSrc: '/assets/worlds/coral_cove.jpg',
    mediaNote: {
      en: 'Real gameplay video capture of Fish Feeder 3D: procedural swimming fish (Clownfish, Blue Tang, Angler, Axolotl, Puffer, Lionfish, Sea Turtle, Betta), 3-layer iridescent pearl shields, and aquatic power-ups.',
      es: 'Video de gameplay real de Fish Feeder 3D: peces procedurales en 3D (Payaso, Cirujano, Pez Rape, Ajolote, Globo, León, Tortuga, Betta), perlas iridiscentes con escudos de 3 capas y comodines acuáticos.',
    },
    description: {
      en: 'An aquatic companion edition built atop the custom Three.js conveyor engine. Players deploy color-coded 3D fish onto a luminous ocean reef current to devour exposed pearls, crack 3-layer protective sea-shields, trigger chain-reaction special pearls, and master underwater tempo.',
      es: 'Edición acuática construida sobre el motor personalizado en Three.js. Los jugadores despliegan peces 3D codificados por color sobre una corriente marina para absorber perlas expuestas, quebrar escudos de hasta 3 capas, activar perlas especiales en cadena y dominar el ritmo submarino.',
    },
    highlights: {
      en: [
        '8 Procedural 3D Marine Species: Individually sculpted geometries in FofMeshFactory with sinusoidal tail-wag locomotion',
        'Dynamic Pearls & 3-Layer Bubble Shields: Multi-hit protective shells that shatter progressively as outer pearls are fed',
        'Aquatic Power-Ups & Chain Pearls: Bubble-breaker shockwaves, sonar wave slowdown, and prismatic rainbow fish',
        'Ocean Day/Night Moods & Sound Synthesis: Real-time Web Audio underwater bubble effects and synchronized Supabase leaderboards',
      ],
      es: [
        '8 Especies Marinas Procedurales en 3D: Geometrías escultóricas en FofMeshFactory con nado sinusoidal en aleta y cola',
        'Perlas Dinámicas & Escudos de 3 Capas: Burbujas protectoras multicapa que se fracturan al despejar el perímetro',
        'Comodines Acuáticos & Perlas en Cadena: Pulso rompe-burbujas, calma oceánica y pez prismático universal',
        'Ambiente Día/Noche y Síntesis Sonora: Audio procedural de burbujas en tiempo real y récords sincronizados con Supabase',
      ],
    },
    techStack: [
      'Three.js',
      'Procedural 3D Fauna',
      'TypeScript',
      'Web Audio API',
      'Supabase Cloud',
      'React 19',
    ],
    featured: true,
  },
  {
    id: 'valdris-chronicle-last-relic',
    title: {
      en: 'Valdris Chronicle: Last Relic — Episode I (UE5 200-Player PvPvE)',
      es: 'Valdris Chronicle: Last Relic — Episodio I (PvPvE UE5 para 200 Jugadores)',
    },
    subtitle: {
      en: 'Dimpz Games Original IP · Tactical TPS Battle Royale & Dark Medieval Action (5-Act Match Loop, Decoupled Mastery, Zero P2W)',
      es: 'IP Original Dimpz Games · Battle Royale Táctico TPS y Acción Dark Medieval (Loop de 5 Actos, Maestría Desacoplada, Cero P2W)',
    },
    category: 'virtual-env',
    categoryLabel: {
      en: 'UE5 Action PvPvE & GDD',
      es: 'PvPvE UE5 & Game Design',
    },
    workClassification: 'personal-rnd',
    year: '2026',
    engine: 'Unreal Engine 5 (Replication Graph · Direct3D 12)',
    mediaType: 'video',
    mediaSrc: '/assets/aistudio/mp4_3de8bc9b.mp4',
    thumbnailSrc: '/assets/aistudio/image_c05930f7_b8d13f83.jpg',
    mediaNote: {
      en: "Playable UE5 64-bit prototype (VC_LastRelicPreview) paired with Dimpz Games' Master GDD: directional sword/shield Parry (1.60x Riposte), arcane Ether Seals, Black Bell Executioner & Catacomb Warden boss encounters, live minimap & 25m/70m/120m threat alerts, and Episode I relic gear sets.",
      es: 'Prototipo jugable en UE5 de 64 bits (VC_LastRelicPreview) junto al Master GDD de Dimpz Games: Parry/Riposte direccional (1.60x), Sellos de Éter, jefes Black Bell Executioner y Catacomb Warden, minimapa con alertas tácticas (25m/70m/120m) y sets del Episodio I.',
    },
    description: {
      en: 'Original IP by Dimpz Games designed for 200 concurrent players in Unreal Engine 5 (Replication Graph, Direct3D 12) across a 15–18 minute 5-Act match loop beneath The Abyssal Ash. Every player enters identically as a Warrior and forges their discipline (Sword, Club, Axe, Dual Hand-Crossbow Archer, Wizard, or Druid) through 3 isolated tracks—Attack Type, Defense Level, and Standalone Weapon Mastery—paired with 8 Ether Seals, 90 zero-stat cosmetic skins, and 4 strategic biomes with dynamic 3-month seasonal storms.',
      es: 'IP original de Dimpz Games diseñada en Unreal Engine 5 (Replication Graph, Direct3D 12) para 200 jugadores simultáneos en partidas de 5 Actos (15–18 min) bajo The Abyssal Ash. Todos comienzan idénticos como Warrior y forjan su disciplina (Sword, Club, Axe, Archer con ballestas duales, Wizard o Druid) mediante 3 ejes desacoplados —Attack Type, Defense Level y Weapon Mastery—, 8 Sellos de Éter, 90 skins cosméticas sin ventaja estadística (Cero Pay-to-Win) y 4 biomas estratégicos con tormentas estacionales de 3 meses.',
    },
    highlights: {
      en: [
        '200-Player 5-Act Match Loop (15–18 min): Oath Mode (Duos/Trios/Quads, 60s respawn in Acts I–III, Coronation hierarchy King/Captain/Colonel/Sergeant) & Wanderer Mode (1 vs 199 solo sudden death)',
        'Decoupled Progression & Zero Pay-to-Win: Separate Attack Type, Defense Level & Weapon Mastery tracks; 90 Episode I Transmog skins never touch server-authoritative hitboxes, parry frames, or i-frames',
        '6 Combat Disciplines & 8 Magic-Scaled Ether Seals: Sword/Club/Axe Warriors, Dual Hand-Crossbow Archer (1/hand), Wizard, and Druid wielding Bastion, Gravity, Execution, Cataclysm, Storm, Translation, Aegis & Restoration seals',
        '4 Biomes, PvE Difficulty Tiers & 4-Season World Cycle: The Citadel, Catacombs of the Nameless King, Miasma Marshes & Forest of Spires with Toxic Miasma, Glacial Ice, and Scorching Heat seasonal storms + holiday loot events',
        'Playable UE5 Milestone 0 + Publisher Vertical Slice Blueprint: Standalone 64-bit combat loop live (VC_LastRelicPreview) structured for a 10–15 min co-development Vertical Slice demo',
      ],
      es: [
        'Loop de 5 Actos para 200 Jugadores (15–18 min): Oath Mode (Dúos/Tríos/Escuadras con respawn 60s en Actos I–III y Coronación King/Captain/Colonel/Sergeant) y Wanderer Mode (1 vs 199 sin respawn)',
        'Progresión Desacoplada y Cero Pay-to-Win: 3 ejes aislados (Attack Type, Defense Level y Weapon Mastery); las 90 skins del Episodio I son puramente cosméticas con hitboxes, parry e i-frames invariantes en servidor',
        '6 Disciplinas de Combate y 8 Sellos de Éter: Sword, Club, Axe, Archer (ballestas duales 1 por mano), Wizard y Druid combinando Sellos (Bastion, Gravity, Execution, Cataclysm, Storm, Translation, Aegis y Restoration)',
        '4 Biomas, 4 Tiers PvE y Clima Estacional de 3 Meses: Ciudadela, Catacumbas del Rey Sin Nombre, Pantanos Miasma y Bosque de Agujas bajo Tormentas Tóxica, Glacial o Ígnea sin reconstruir geometría',
        'Prototipo UE5 Jugable + Plan Vertical Slice: Loop de combate en 64 bits activo (VC_LastRelicPreview) estructurado para demo Vertical Slice de 10–15 min y alianza de co-desarrollo con estudios de arte',
      ],
    },
    techStack: [
      'Unreal Engine 5',
      'Replication Graph (50–80m)',
      'Direct3D 12 · 200-Player PvPvE',
      'Parry/Riposte & Server Math',
      'Niagara 4-Season Weather VFX',
      'Master GDD & Vertical Slice',
    ],
    galleryImages: [
      {
        src: '/assets/aistudio/image_c05930f7_b8d13f83.jpg',
        caption: {
          en: 'Official Emblem: Valdris Chronicle — Last Relic (Episode I · Dimpz Games)',
          es: 'Emblema Oficial: Valdris Chronicle — Last Relic (Episodio I · Dimpz Games)',
        },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-19_at_12.36.41_PM_6c207091.jpg',
        caption: {
          en: '6 Forged Warrior Disciplines: Sword Warrior, Club Warrior, Dual Hand-Crossbow Archer, Wizard, Druid & Axe Warrior',
          es: 'Las 6 Disciplinas de Valdris: Sword Warrior, Club Warrior, Archer Dual, Wizard, Druid y Axe Warrior',
        },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-19_at_1.35.04_PM_285fe69f.jpg',
        caption: {
          en: 'World of Valdris Key Art: Warrior beneath The Abyssal Ash storm approaching The Citadel',
          es: 'Arte Clave de Valdris: Guerrero bajo la tormenta Abyssal Ash frente a las ruinas de La Ciudadela',
        },
      },
      {
        src: '/assets/aistudio/Gemini_Generated_Image_r6q2ekr6q2ekr6q2__1__ef5a908e.jpg',
        caption: {
          en: 'Catacombs of the Nameless King: Sealed Altar/Vault Guardian & Cursed Relic chest encounter',
          es: 'Catacumbas del Rey Sin Nombre: Guardián espectral custodiando cofres sellados y reliquias malditas',
        },
      },
      {
        src: '/assets/aistudio/set-sword-warrior-13_vestige_of_the_iron_crown_set_12642a72.jpg',
        caption: {
          en: 'Sword Warrior (Edge & Riposte 1.60x) — Vestige of the Iron Crown Set (Royal Gold Tier · Lv.88)',
          es: 'Sword Warrior (Parry & Riposte 1.60x) — Vestige of the Iron Crown Set (Tier Oro · Nv.88)',
        },
      },
      {
        src: '/assets/aistudio/set-axe-warrior-15_supreme_last_cleaver_set_67d4e615.jpg',
        caption: {
          en: 'Axe Warrior (Brutal Cleave Vanguard) — Supreme Last Cleaver Set (Royal Gold Tier · Lv.100)',
          es: 'Axe Warrior (Brutal Cleave Vanguard) — Supreme Last Cleaver Set (Tier Oro · Nv.100)',
        },
      },
      {
        src: '/assets/aistudio/set-club-warrior-15_sovereign_fortress_set_c68f4bfd.jpg',
        caption: {
          en: 'Club Warrior (Crushing Shock Juggernaut) — Sovereign Fortress Set (Royal Gold Tier · Lv.100)',
          es: 'Club Warrior (Crushing Shock Juggernaut) — Sovereign Fortress Set (Tier Oro · Nv.100)',
        },
      },
      {
        src: '/assets/aistudio/set-archer-15_supreme_eye_of_the_crown_set_ee26be4f.jpg',
        caption: {
          en: 'Archer (Dual Hand-Crossbows 1/Hand) — Supreme Eye of the Crown Set (Royal Gold Tier · Lv.100)',
          es: 'Archer (Ballestas Duales 1/Mano) — Supreme Eye of the Crown Set (Tier Oro · Nv.100)',
        },
      },
      {
        src: '/assets/aistudio/set-wizard-12_cursed_tempest_set_47b78609.jpg',
        caption: {
          en: 'Wizard (Offensive Arcane & Ether Seals) — Cursed Tempest Set (Cursed Relic Purple · Lv.80)',
          es: 'Wizard (Hechicería Arcana & Sellos de Éter) — Cursed Tempest Set (Reliquia Púrpura · Nv.80)',
        },
      },
    ],
    externalUrl: 'https://github.com/Orb-lite/Game-Design-document',
    externalLabel: {
      en: 'Read Master GDD (GitHub)',
      es: 'Ver Master GDD (GitHub)',
    },
    featured: true,
  },
  {
    id: 'shipped-aaa-titles',
    title: {
      en: 'EA Sports College Football 25',
      es: 'EA Sports College Football 25',
    },
    subtitle: {
      en: 'Shipped AAA Sports Title (MobyGames Verified Credit)',
      es: 'Título Deportivo AAA Lanzado (Crédito Verificado en MobyGames)',
    },
    category: 'aaa-games',
    categoryLabel: {
      en: 'AAA Games & Co-Dev',
      es: 'Videojuegos AAA & Co-Desarrollo',
    },
    workClassification: 'aaa-studio',
    year: '2024',
    engine: 'Frostbite Engine',
    mediaType: 'video',
    youtubeId: 'ubRvxZC4jGI',
    thumbnailSrc: 'https://img.youtube.com/vi/ubRvxZC4jGI/maxresdefault.jpg',
    mediaNote: {
      en: 'Shipped AAA console title co-developed under studio NDA at DEVBOT for EA Sports. Publicly demonstrated via official EA gameplay showcase and verified MobyGames credits.',
      es: 'Título AAA de consola co-desarrollado bajo estricto acuerdo de confidencialidad (NDA) en DEVBOT para EA Sports. Demostrado mediante gameplay oficial de EA y créditos verificados en MobyGames.',
    },
    description: {
      en: 'Verified public credit on MobyGames for flagship sports release EA Sports College Football 25. Co-developed at DEVBOT for premier global publisher Electronic Arts (EA Sports). Provided critical Technical Art and QA support across UI/UX systems, Frostbite engine pipelines, initial playable build performance, and console certification for PlayStation 5 and Xbox Series X/S.',
      es: 'Crédito público verificado en MobyGames para el lanzamiento deportivo insignia EA Sports College Football 25. Co-desarrollado en DEVBOT para el publisher líder global Electronic Arts (EA Sports). Soporte crítico como Artista Técnico y QA en sistemas de UI/UX, pipelines en Frostbite Engine, rendimiento en builds jugables iniciales y certificación de consola para PlayStation 5 y Xbox Series X/S.',
    },
    highlights: {
      en: [
        'Publicly verified credits on MobyGames database for Isaac Gómez',
        'Engineered & validated initial playable build ensuring steady 60+ FPS performance',
        'Interactive UI/UX implementation in proprietary Frostbite Engine',
        'Large-scale source control with Perforce (Helix Core) and automated Jenkins CI/CD',
      ],
      es: [
        'Crédito verificado públicamente en la base de datos de MobyGames para Isaac Gómez',
        'Ingeniería y validación del primer build jugable asegurando rendimiento sostenido a 60+ FPS',
        'Implementación de sistemas de UI/UX interactiva en el motor propietario Frostbite',
        'Control de versiones a gran escala con Perforce (Helix Core) y automatización CI/CD con Jenkins',
      ],
    },
    techStack: ['Frostbite Engine', 'Perforce Helix Core', 'Jenkins CI', 'C++', 'UI/UX', 'PS5', 'Xbox Series X/S'],
    externalUrl: 'https://www.mobygames.com/person/1727096/isaac-gomez/portfolio/',
    externalLabel: {
      en: 'View Verified MobyGames Credits',
      es: 'Ver Créditos Verificados en MobyGames',
    },
    mobyGamesUrl: 'https://www.mobygames.com/person/1727096/isaac-gomez/portfolio/',
    featured: true,
  },
  {
    id: 'watercolor-sim',
    title: {
      en: 'Acuarela — Unreal Engine Stylized NPR Shader Study (Drive Archive)',
      es: 'Acuarela — Estudio Estilizado NPR en Unreal Engine (Archivo Drive)',
    },
    subtitle: {
      en: 'Real-Time Non-Photorealistic Rendering (NPR) & Custom HLSL Post-Process',
      es: 'Renderizado No Fotorrealista (NPR) en Tiempo Real y Post-Proceso HLSL',
    },
    category: 'virtual-env',
    categoryLabel: {
      en: 'Shader R&D Archive',
      es: 'I+D Shaders (Archivo)',
    },
    workClassification: 'personal-rnd',
    year: '2022',
    engine: 'Unreal Engine (PCD3D_SM5 · HLSL)',
    mediaType: 'external',
    mediaNote: {
      en: 'Full uncompressed Unreal Engine shader capture archived in Google Drive portfolio folder.',
      es: 'Captura original sin compresión del shader en Unreal Engine disponible en la carpeta Drive del portafolio.',
    },
    externalUrl: 'https://drive.google.com/drive/folders/1LKf87mfVzE8CNmOU7AsXl2hRKJkLWtZN?usp=sharing',
    externalLabel: {
      en: 'Open Acuarela in Drive Archive',
      es: 'Ver Acuarela en Carpeta Drive',
    },
    description: {
      en: 'Exploratory interactive 3D environment in Unreal Engine featuring custom stylized HLSL post-processing shaders mimicking traditional watercolor edge bleed and canvas grain at 60+ FPS.',
      es: 'Entorno virtual 3D exploratorio en Unreal Engine con shaders de post-procesamiento HLSL personalizados que emulan acuarela tradicional, dispersión de pigmento y textura de papel a 60+ FPS.',
    },
    highlights: {
      en: [
        'Custom HLSL post-process material with Sobel edge detection & watercolor pigment bleed',
        'Real-time dynamic lighting & atmospheric depth cues at 60+ FPS',
      ],
      es: [
        'Material de post-proceso HLSL con detección de bordes Sobel y dispersión de pigmentos',
        'Iluminación dinámica y profundidad atmosférica en tiempo real a 60+ FPS',
      ],
    },
    techStack: ['Unreal Engine', 'HLSL / Shaders', 'Post-Process Materials', 'NPR Rendering'],
  },
  {
    id: 'scores-sports-sim',
    title: {
      en: 'EA Sports College Football 25 — Broadcast & Scoreboard UI Pipeline',
      es: 'EA Sports College Football 25 — Pipeline de Scoreboard y Broadcast UI',
    },
    subtitle: {
      en: 'ActionScript, C++ & Frostbite Engine Broadcast Scorebug Architecture',
      es: 'Arquitectura de Scorebug Televisivo en ActionScript, C++ y Frostbite Engine',
    },
    category: 'aaa-games',
    categoryLabel: {
      en: 'AAA Games & Co-Dev',
      es: 'Videojuegos AAA & Co-Desarrollo',
    },
    workClassification: 'aaa-studio',
    year: '2022 - 2024',
    engine: 'Frostbite Engine',
    mediaType: 'video',
    youtubeId: '3Rkj6FlMcLU',
    thumbnailSrc: 'https://img.youtube.com/vi/3Rkj6FlMcLU/maxresdefault.jpg',
    mediaNote: {
      en: 'Official EA Sports broadcast footage (studio workstation UI captures are omitted to comply with strict EA / DEVBOT NDA rules). Verified MobyGames credits for Isaac Gómez.',
      es: 'Transmisión oficial de EA Sports (no se publican capturas internas de estación por estrictos acuerdos NDA con EA / DEVBOT). Créditos verificados en MobyGames para Isaac Gómez.',
    },
    description: {
      en: 'Real-time sports broadcast scoreboard and HUD system engineered using ActionScript integrated with high-performance C++ runtime on Frostbite Engine for EA Sports College Football 25 pipelines. Features sub-frame responsive scorebug state machines, live clock synchronization, and broadcast visual transitions.',
      es: 'Sistema de marcador y HUD de transmisión deportiva en tiempo real desarrollado en ActionScript integrado con C++ sobre Frostbite Engine para EA Sports College Football 25. Incluye máquinas de estados de scorebug cuadro a cuadro, sincronización de reloj en vivo y transiciones televisivas.',
    },
    highlights: {
      en: [
        'Engineered in ActionScript integrated with C++ runtime on Frostbite Engine architecture',
        'Sub-frame responsive scorebug state machine handling quarters, points, and play clocks',
        'Broadcast-grade typography, dynamic score tracking, and team branding theming',
        'Engineered for EA Sports AAA game presentation pipelines and console certification',
      ],
      es: [
        'Desarrollado en ActionScript integrado con runtime C++ sobre Frostbite Engine',
        'Máquina de estados de scorebug con respuesta instantánea para cuartos, puntos y reloj de jugada',
        'Tipografía con estándares televisivos, control dinámico de marcador y paletas de equipo',
        'Diseñado para pipelines AAA de EA Sports y certificación en consolas',
      ],
    },
    techStack: ['ActionScript', 'C++', 'Frostbite Engine', 'EA Sports UI/HUD', 'Perforce Helix Core', 'Broadcast Graphics'],
    externalUrl: 'https://www.mobygames.com/person/1727096/isaac-gomez/portfolio/',
    externalLabel: {
      en: 'View Verified MobyGames Credits',
      es: 'Ver Créditos Verificados en MobyGames',
    },
    mobyGamesUrl: 'https://www.mobygames.com/person/1727096/isaac-gomez/portfolio/',
    featured: true,
  },
  {
    id: 'goblins-castle',
    title: {
      en: 'Goblins Castle — Dark Fantasy Action-RPG (Unreal Engine)',
      es: 'Goblins Castle — RPG de Acción Dark Fantasy (Unreal Engine)',
    },
    subtitle: {
      en: 'Dimpz Games Original Prototype · Torchlit Dungeon Corridors, Sword Combat, HUD & EXP Progression',
      es: 'Prototipo Original Dimpz Games · Mazmorras con Antorchas, Combate con Espada, HUD y Progresión EXP',
    },
    category: 'virtual-env',
    categoryLabel: {
      en: 'Dimpz Games Prototype',
      es: 'Prototipo Dimpz Games',
    },
    workClassification: 'personal-rnd',
    year: '2022',
    engine: 'Unreal Engine (64-bit PCD3D_SM5)',
    mediaType: 'video',
    mediaSrc: '/portfolio_assets/goblins-castle-topdown-prototype.mp4',
    mediaNote: {
      en: 'Restored original Unreal Engine gameplay capture (Goblins_Castle 64-bit PCD3D_SM5, 1m 28s): Third-person Action-RPG inside torchlit stone dungeon halls showcasing sword-wielding combat, Health & Mana HUD bars, live EXP leveling ("Exp to level 3 / 4"), and objective tracking ("Kill them all enemies").',
      es: 'Captura original restaurada en Unreal Engine (Goblins_Castle 64-bit PCD3D_SM5, 1m 28s): Gameplay RPG de acción en tercera persona dentro de corredores de piedra iluminados con antorchas, combate con espada, barras HUD de Salud/Maná, subida de nivel por experiencia ("Exp to level 3 / 4") y objetivo de combate ("Kill them all enemies").',
    },
    description: {
      en: 'Third-person dark medieval Action-RPG developed under Dimpz Games in Unreal Engine (64-bit PCD3D_SM5). Set inside atmospheric torchlit stone dungeon corridors, it implements real-time melee sword combat, dynamic HP & Mana HUD gauges, real-time experience & level progression ("Exp to level 3 → 4"), enemy wave encounter objectives ("Kill them all enemies"), and volumetric fire VFX lighting.',
      es: 'Videojuego RPG de acción dark medieval en tercera persona desarrollado bajo Dimpz Games en Unreal Engine (64-bit PCD3D_SM5). Ambientado en corredores de mazmorra con iluminación dinámica de antorchas, implementa combate cuerpo a cuerpo con espada, medidores HUD de Salud y Maná, progresión de experiencia en vivo ("Exp to level 3 → 4"), objetivo de eliminación de oleadas ("Kill them all enemies") e iluminación atmosférica en tiempo real.',
    },
    highlights: {
      en: [
        'Third-Person Melee Action-RPG: Responsive sword combat animations, enemy tracking, and dungeon hall traversal',
        'RPG HUD & Progression Loop: Real-time Health & Mana bars, live XP threshold counters, and objective state tracking ("Kill them all enemies")',
        'Atmospheric Torchlit Castle Lighting: Warm firelight contrasting against damp blue stone dungeon masonry in PCD3D_SM5',
      ],
      es: [
        'RPG de Acción en Tercera Persona: Combate cuerpo a cuerpo con espada, locomoción fluida y recorrido de mazmorra',
        'HUD de Combate y Progresión RPG: Barras en tiempo real de Salud y Maná, contadores de EXP y objetivos dinámicos ("Kill them all enemies")',
        'Iluminación Atmosférica de Castillo: Contraste entre luz cálida de antorchas y piedra azulada en PCD3D_SM5',
      ],
    },
    techStack: ['Unreal Engine', 'Third-Person Action-RPG', 'HUD & EXP System', 'Melee Combat', 'PCD3D_SM5 Lighting', 'Blueprints'],
    externalUrl: 'https://drive.google.com/drive/folders/1LKf87mfVzE8CNmOU7AsXl2hRKJkLWtZN?usp=sharing',
    externalLabel: {
      en: 'View in Drive Portfolio Folder',
      es: 'Ver en Carpeta Drive de Portafolio',
    },
    featured: true,
  },
  {
    id: 'vdb-vistas-del-bosque',
    title: {
      en: 'VDB — Vistas Del Bosque (Zapopan 3D Architectural Simulation)',
      es: 'VDB — Vistas Del Bosque (Simulación Arquitectónica 3D en Zapopan)',
    },
    subtitle: {
      en: 'Real-Time Tower, Zapopan Avenues & Plazas, Day/Night Solar Cycle, Weather & Live SQL Availability',
      es: 'Torre Departamental, Vialidades y Plazas de Zapopan, Ciclo Día/Noche, Clima y Disponibilidad SQL',
    },
    category: 'simulation',
    categoryLabel: {
      en: '3D Simulation & ArchViz',
      es: 'Simulación 3D & ArchViz',
    },
    workClassification: 'personal-rnd',
    year: '2021 - 2022',
    engine: 'Unreal Engine 4 (Final Zapopan Release)',
    mediaType: 'video',
    mediaSrc: '/portfolio_assets/vistas-del-bosque-vdb-showroom.mp4',
    mediaNote: {
      en: 'Restored final Unreal Engine capture of VDB (Vistas Del Bosque, Zapopan): Photorealistic tower & surrounding city context showing exact Zapopan avenues (Av. Patria, Av. Universidad, Av. Acueducto, Av. Paseo Royal Country, Periférico Norte), landmarks (Andares, The Landmark, Palacio de Hierro, Bosque Los Colomos, Hospital Puerta de Hierro, UAG), ALREDEDORES POI panels, Day-to-Night solar slider with glowing traffic trails, plus Raining / Sunny or Cleared weather controls in the delivered final build.',
      es: 'Captura final restaurada en Unreal Engine de VDB (Vistas Del Bosque, Zapopan): Simulación fotorrealista de la torre y entorno urbano exacto con avenidas (Av. Patria, Av. Universidad, Av. Acueducto, Av. Paseo Royal Country, Periférico Norte), hitos (Andares, The Landmark, Palacio de Hierro, Bosque Los Colomos, Hospital Puerta de Hierro, UAG), paneles ALREDEDORES, ciclo solar Día/Noche con estelas viales y control de clima (Raining / Sunny or Cleared) en la entrega final.',
    },
    description: {
      en: 'Exact real-time 3D architectural and urban context simulation for the Vistas Del Bosque apartment tower in Zapopan, Jalisco. Faithfully models the tower alongside surrounding plazas, streets, landscaping, and major roadways (Av. Patria, Av. Universidad, Av. Acueducto, Paseo Royal Country, Av. Juan Palomar y Arias, Periférico Norte) and 3D landmarks (Andares, The Landmark, Palacio de Hierro, Bosque Los Colomos, Hospital Puerta de Hierro, UAG). Features Day & Night solar cycle control, categorized POI panels (Educación, Compras, Salud, Servicios, Vialidad), live SQL unit availability (65–210 m², Tipo A–PG), and Weather switching (Raining / Sunny or Cleared) in the final release.',
      es: 'Simulación arquitectónica y urbana 3D exacta para la torre departamental Vistas Del Bosque en Zapopan, Jalisco. Modela fielmente la torre y su entorno de plazas, calles, paisajismo y vialidades principales (Av. Patria, Av. Universidad, Av. Acueducto, Av. Paseo Royal Country, Av. Juan Palomar y Arias, Periférico Norte) además de hitos como Andares, The Landmark, Palacio de Hierro, Bosque Los Colomos, Hospital Puerta de Hierro y UAG. Incluye ciclo solar Día/Noche con cielo estrellado y estelas viales, paneles POI (Educación, Compras, Salud, Servicios, Vialidad), filtros de disponibilidad (65–210 m², Tipo A–PG) y control de clima (Raining / Sunny or Cleared) en la entrega final.',
    },
    highlights: {
      en: [
        'Exact Zapopan Surroundings & Roadways: Full-scale Av. Patria, Av. Universidad, Av. Acueducto, Paseo Royal Country, Periférico Norte, Bosque Los Colomos, Andares, The Landmark & Palacio de Hierro',
        'Day & Night Solar Cycle + Final Weather Control: Interactive time-of-day slider with compass (N/NE/SW/W) transitioning from golden sunset to starry night with glowing avenue light trails, plus Raining / Sunny or Cleared weather switching',
        'Categorized Surrounding POIs & Inventory UI: Alrededores panels (Educación, Compras, Salud, Servicios, Vialidad) and Disponibilidad SQL filtering (65–210 m², Tipo A–PG, Disponible/Vendido/Apartado)',
        'Complete Interactive Navigation: Seamless switching across Master Plan, Amenidades, Disponibilidad, Alrededores, and Galería',
      ],
      es: [
        'Entorno y Vialidades Exactas de Zapopan: Modelado a escala de Av. Patria, Av. Universidad, Av. Acueducto, Av. Paseo Royal Country, Periférico Norte, Bosque Los Colomos, Andares, The Landmark y Palacio de Hierro',
        'Ciclo Día/Noche y Clima en Versión Final: Slider solar con brújula que transiciona del atardecer a la noche estrellada con estelas de tráfico en avenidas, y selector climático (Raining / Sunny or Cleared)',
        'POIs de Alrededores y Disponibilidad SQL: Módulos de Educación, Compras, Salud, Servicios y Vialidad más filtros en tiempo real (65–210 m², Tipo A–PG, Disponible/Vendido/Apartado)',
        'Suite de Navegación Completa: Conmutación fluida entre Master Plan, Amenidades, Disponibilidad, Alrededores y Galería',
      ],
    },
    techStack: ['Unreal Engine 4', 'Zapopan 3D Urban Sim', 'Day/Night & Weather', 'SQL Inventory UI', 'Interactive ArchViz'],
    externalUrl: 'https://drive.google.com/drive/folders/1LKf87mfVzE8CNmOU7AsXl2hRKJkLWtZN?usp=sharing',
    externalLabel: {
      en: 'View in Drive Portfolio Folder',
      es: 'Ver en Carpeta Drive de Portafolio',
    },
    featured: true,
  },
  {
    id: 'bethesda-ai-bootcamp',
    title: {
      en: 'Bethesda Game AI Bootcamp — Autonomous Agent & Spatial Grid Prototype',
      es: 'Bethesda Game AI Bootcamp — Prototipo de Agentes Autónomos y Grilla IA',
    },
    subtitle: {
      en: 'NetMode Standalone 64-bit Windows AI Navigation & Obstacle Avoidance Capture',
      es: 'Captura Standalone 64 bits de Navegación IA y Evasión de Obstáculos',
    },
    category: 'virtual-env',
    categoryLabel: {
      en: 'Game AI & Bootcamp R&D',
      es: 'IA de Videojuegos & Bootcamp',
    },
    workClassification: 'personal-rnd',
    year: '2021',
    engine: 'Unreal Engine (Standalone 64-bit)',
    mediaType: 'video',
    mediaSrc: '/portfolio_assets/bethesda-ai-bootcamp-preview.mp4',
    mediaNote: {
      en: 'Recovered Standalone Unreal Engine screen capture (BethesdaTest Preview [NetMode: Standalone] 64-bit Windows): Autonomous white agent traversing a modular 3D test chamber while navigating around dynamic red obstacle volumes during Isaac’s 2021 Bethesda Game AI Bootcamp internship.',
      es: 'Captura Standalone recuperada de Unreal Engine (BethesdaTest Preview [NetMode: Standalone] Windows 64 bits): Agente autónomo recorriendo una cámara modular de pruebas evitando obstáculos dinámicos rojos, desarrollado durante el Bootcamp Internship de IA con Bethesda en 2021.',
    },
    description: {
      en: 'Practical AI behavior and spatial pathfinding sandbox built during the 2021 Bethesda Game AI Bootcamp internship (Apr–Aug 2021). Packages as a 64-bit Windows Standalone build testing autonomous agent navigation, real-time red obstacle avoidance, and bounded grid steering inside Unreal Engine.',
      es: 'Laboratorio práctico de IA y pathfinding espacial creado durante el Bootcamp Internship de IA de Bethesda (abr–ago 2021). Empaquetado como ejecutable Standalone de 64 bits en Unreal Engine para probar navegación autónoma, evasión de obstáculos rojos en tiempo real y desplazamiento sobre grilla.',
    },
    highlights: {
      en: [
        'Bethesda Game AI Internship (2021): Applied Behavior Trees, dynamic pathfinding, and agent state logic in Unreal Engine',
        'Standalone 64-bit Execution: Real-time evaluation of agent steering around crimson dynamic obstacle volumes',
        'Clean Telemetry Testbed: High-contrast tiled spatial grid calibrated to inspect NPC acceleration and turn radii',
      ],
      es: [
        'Internship de IA con Bethesda (2021): Implementación de Behavior Trees, pathfinding y lógica de agentes en Unreal Engine',
        'Ejecución Standalone 64 bits: Validación en tiempo real de navegación autónoma alrededor de obstáculos dinámicos',
        'Cámara de Pruebas Espacial: Grilla modular de alto contraste para verificar aceleración, giros y colisiones de NPCs',
      ],
    },
    techStack: ['Unreal Engine', 'Game AI Bootcamp', 'Behavior Trees', 'Pathfinding & Steering', 'Standalone 64-bit'],
    featured: true,
  },
  {
    id: 'class-sim',
    title: {
      en: 'ClassSim — Interactive 3D Educational Classroom Simulation',
      es: 'ClassSim — Simulación Educativa 3D Interactiva de Aulas',
    },
    subtitle: {
      en: 'NetMode Standalone 64-bit Windows: In-World Video Board & Holographic 3D Biology Models',
      es: 'Build Standalone 64 bits: Pizarrón con Video en Tiempo Real y Modelos 3D Holográficos',
    },
    category: 'virtual-env',
    categoryLabel: {
      en: 'Interactive Virtual Environments',
      es: 'Entornos Virtuales Interactivos',
    },
    workClassification: 'personal-rnd',
    year: '2020',
    engine: 'Unreal Engine (Standalone NetMode)',
    mediaType: 'video',
    mediaSrc: '/portfolio_assets/class-sim-preview.mp4',
    thumbnailSrc: '/portfolio_assets/class-sim-thumb.jpg',
    mediaNote: {
      en: 'Direct screen recording (ClassSim Preview [NetMode: Standalone] 64-bit Windows, 4m 06s): First-person virtual classroom with a live multimedia lesson streaming on the blackboard and floating translucent 3D biological cellular models suspended above desks.',
      es: 'Grabación directa de pantalla (ClassSim Preview [NetMode: Standalone] Windows 64 bits, 4m 06s): Aula virtual en primera persona con proyección multimedia en vivo sobre el pizarrón y modelos biológicos celulares en 3D translúcido flotando sobre los pupitres.',
    },
    externalUrl: 'https://drive.google.com/drive/folders/1LKf87mfVzE8CNmOU7AsXl2hRKJkLWtZN?usp=sharing',
    externalLabel: {
      en: 'View Project in Drive Archive',
      es: 'Ver Proyecto en Carpeta Drive',
    },
    description: {
      en: 'Interactive 3D virtual classroom built in Unreal Engine (Standalone 64-bit Windows) designed for spatial educational walkthroughs, combining first-person navigation with a synchronized media player blackboard and floating translucent 3D holographic cellular biology models hovering above student desks.',
      es: 'Aula virtual 3D interactiva desarrollada en Unreal Engine (Standalone 64 bits) para recorridos educativos espaciales, integrando navegación en primera persona con un pizarrón multimedia sincronizado y modelos holográficos translúcidos en 3D de biología celular suspendidos sobre los pupitres.',
    },
    highlights: {
      en: [
        'In-World Media Blackboard: Synchronized video lesson playback rendered directly onto the classroom chalkboard surface',
        'Translucent 3D Holographic Exhibits: Floating cellular division & reproduction specimens positioned above individual desks',
        'Standalone 64-bit Windows Build: Lightweight executable distribution for accessible remote/offline educational inspection',
      ],
      es: [
        'Pizarrón Multimedia en Espacio 3D: Reproducción de videoclase sincronizada directamente sobre la superficie del pizarrón',
        'Modelos Holográficos Translúcidos en 3D: Especímenes flotantes de división celular y reproducción sobre los pupitres',
        'Build Standalone 64 bits: Empaquetado ejecutable ligero para exploración educativa offline y accesible',
      ],
    },
    techStack: ['Unreal Engine', 'Media Texture Blackboard', '3D Holographic UI', 'Educational Simulation', 'Standalone Build'],
  },
  {
    id: 'unreal-editor-multiplayer',
    title: {
      en: 'Unreal Engine Dedicated Server FPS Multiplayer & Fire VFX Preview',
      es: 'Servidor Dedicado Multijugador FPS & VFX de Fuego en Unreal Engine',
    },
    subtitle: {
      en: '64-bit Server NetMode: Replicated Projectiles, Rigid-Body Physics & Impact Fire Particles',
      es: 'Vista Preliminar Server 64-bit: Proyectiles Replicados, Físicas de Cubos y Partículas de Fuego',
    },
    category: 'virtual-env',
    categoryLabel: {
      en: 'Multiplayer & VFX R&D',
      es: 'Multijugador & VFX',
    },
    workClassification: 'personal-rnd',
    year: '2020',
    engine: 'Unreal Engine (Server 64-bit PCD3D_SM5)',
    mediaType: 'video',
    mediaSrc: '/portfolio_assets/ue-multiplayer-fps-fire-vfx.mp4',
    mediaNote: {
      en: 'Direct screen capture (MyProject3 Vista preliminar del juego Server 64-bit/PCD3D_SM5): First-person multiplayer arena running on dedicated Server NetMode testing replicated projectile impulses against dynamic cubes and real-time fire/smoke explosion particle effects.',
      es: 'Grabación directa (MyProject3 Vista preliminar del juego Server 64-bit/PCD3D_SM5): Arena First-Person ejecutándose en modo Server dedicado para validar proyectiles replicados, físicas dinámicas de bloques y detonaciones con partículas de fuego y humo en tiempo real.',
    },
    description: {
      en: 'Dedicated server multiplayer testbed (MyProject3 Server Preview, 64-bit PCD3D_SM5) verifying client-to-server projectile replication, authoritative cube impulse physics, remote peer synchronization, and real-time fire/explosion particle bursts on impact inside Unreal Engine.',
      es: 'Entorno de pruebas multijugador con servidor dedicado en Unreal Engine (MyProject3 Server Preview, 64-bit PCD3D_SM5) validando replicación cliente-servidor de proyectiles, físicas autoritativas de bloques rígidos, sincronización de jugadores y sistemas de partículas de fuego en impactos.',
    },
    highlights: {
      en: [
        'Dedicated Server NetMode: Server-authoritative projectile spawning, impulse propagation, and actor replication',
        'Real-Time Fire & Smoke VFX: Layered volumetric flame and ash emitters triggered by ballistic impacts',
        'Peer Synchronization: Simultaneous networked character movement and multi-client state validation',
      ],
      es: [
        'Modo Server Dedicado: Generación autoritativa de proyectiles, propagación de impulsos y replicación de actores',
        'VFX de Fuego y Humo en Tiempo Real: Emisores volumétricos de flama y humo disparados al impacto',
        'Sincronización de Pares: Movimiento de personaje en red y validación multi-cliente simultánea',
      ],
    },
    techStack: ['Unreal Engine', 'Multiplayer Server', 'Replication / RPCs', 'Fire & Smoke VFX', 'Rigid-Body Physics'],
  },
  {
    id: 'industrial-digital-twins',
    title: {
      en: 'Industrial Manufacturing Digital Twins (Flex)',
      es: 'Gemelos Digitales de Manufactura Industrial (Flex)',
    },
    subtitle: {
      en: 'Assembly Line Simulation & VR Training for Fortune 500 Enterprises',
      es: 'Simulación de Líneas de Ensamble y Capacitación VR para Clientes Fortune 500',
    },
    category: 'simulation',
    categoryLabel: {
      en: '3D Simulation & VFX',
      es: 'Simulación 3D & Gemelos Digitales',
    },
    workClassification: 'enterprise-client',
    year: '2024 - 2026',
    engine: 'Unreal Engine 5 & FlexSim',
    mediaType: 'video',
    mediaSrc: '/portfolio_assets/digital-twin-campus-standalone.mp4',
    thumbnailSrc: '/portfolio_assets/digital-twin-campus-thumb.jpg',
    mediaNote: {
      en: "Enterprise digital twin screen capture from Isaac's 64-bit D3D Shader Model 6 Standalone build at Flex: Real-time Guadalajara North campus navigation, building B29 monitoring, machine line telemetry, failure list triage, and live power consumption dashboards.",
      es: 'Grabación de pantalla del gemelo digital corporativo desde el build Standalone de 64 bits (D3D Shader Model 6) de Isaac en Flex: Navegación del campus Guadalajara Norte, monitoreo del edificio B29, telemetría de líneas de producción, lista de fallas y dashboards de consumo energético en tiempo real.',
    },
    description: {
      en: 'High-precision real-time 3D Digital Twin of industrial manufacturing facilities engineered with Unreal Engine 5, D3D Shader Model 6, and Arch FlexSim. Features interactive campus navigation (Guadalajara North campus), building-level telemetry (B29), real-time machine utilization dashboards, line failure alerts (AOI Zenith, Vitrox, Heller Reflow Oven), throughput tracking, yield metrics, and power consumption monitoring for Fortune 500 enterprise operations.',
      es: 'Gemelo Digital 3D en tiempo real de alta precisión para instalaciones de manufactura industrial desarrollado con Unreal Engine 5, D3D Shader Model 6 y Arch FlexSim. Incluye navegación interactiva de campus (Campus Guadalajara Norte), telemetría a nivel de edificio (B29), tableros de utilización de maquinaria en tiempo real, alertas y triage de fallas (AOI Zenith, Vitrox, Horno de Reflujo Heller), seguimiento de rendimiento de producción (Yield, Throughput) y monitoreo de consumo eléctrico para operaciones corporativas Fortune 500.',
    },
    highlights: {
      en: [
        'Standalone 64-bit D3D Shader Model 6 executable build running interactive campus flythrough',
        'Live IoT telematics integration: Temperature, Humidity, Energy, Water & Nitrogen consumption tracking',
        'Machine-level inspection (SIPLACE, AOI Zenith, Vitrox, Heller Reflow Oven) with live yield & failure triage',
        'Real-time power consumption gauge dashboard and workstation multi-monitor telemetry center setup',
        'Automated bottleneck detection & predictive simulation of automated lines prior to physical deployment',
      ],
      es: [
        'Build ejecutable Standalone de 64 bits en D3D Shader Model 6 con navegación interactiva por todo el campus',
        'Integración telemática de sensores IoT en vivo: temperatura, humedad, energía, agua y nitrógeno',
        'Inspección detallada de maquinaria (SIPLACE, AOI Zenith, Vitrox, Horno Heller) con yield y reporte de fallas en vivo',
        'Dashboard de consumo de energía con indicadores en tiempo real y estación de trabajo multi-monitor de telemetría',
        'Detección predictiva de cuellos de botella y simulación de líneas automatizadas antes de su despliegue físico',
      ],
    },
    techStack: [
      'Unreal Engine 5',
      'Arch FlexSim',
      'D3D Shader Model 6',
      'Industrial IoT',
      'Digital Twins',
      'Real-Time Telemetry',
      'C++ / Blueprints',
      'VR Simulation',
    ],
    galleryImages: [
      {
        src: '/portfolio_assets/digital-twin-workstation-setup.jpg',
        caption: {
          en: 'Engineering workstation setup: Real-time building power consumption meters, thermal heatmap, and live 3D production line viewport in Unreal Engine.',
          es: 'Estación de trabajo de ingeniería: Medidores de consumo eléctrico en tiempo real, mapa de calor térmico y viewport 3D de la línea de producción en Unreal Engine.',
        },
      },
      {
        src: '/portfolio_assets/digital-twin-campus-thumb.jpg',
        caption: {
          en: 'Guadalajara North Campus 3D overview with building markers (B-1, B-28, B-29) and interactive view controls.',
          es: 'Vista general 3D del Campus Guadalajara Norte con marcadores de edificios (B-1, B-28, B-29) y controles de navegación interactiva.',
        },
      },
    ],
    externalUrl: 'https://drive.google.com/drive/folders/1LKf87mfVzE8CNmOU7AsXl2hRKJkLWtZN?usp=sharing',
    externalLabel: {
      en: 'View Portfolio Drive Folder',
      es: 'Ver Carpeta de Portafolio en Drive',
    },
    featured: true,
  },
  {
    id: 'orblite-platform',
    title: {
      en: 'Orblite - SaaS Telematics & Vehicle Management Platform',
      es: 'Orblite - Plataforma SaaS de Telemática y Gestión Vehicular',
    },
    subtitle: {
      en: 'Full-Stack Fleet Monitoring, Sensor Telemetry & Internal ERP/CRM',
      es: 'Monitoreo de Flotas Full-Stack, Telemetría de Sensores y ERP/CRM Interno',
    },
    category: 'simulation',
    categoryLabel: {
      en: '3D Simulation & VFX',
      es: 'Arquitectura de Software & Telemática',
    },
    workClassification: 'proprietary-platform',
    year: '2026',
    engine: 'React / TypeScript / Leaflet / Supabase',
    mediaType: 'image',
    mediaSrc: '/portfolio_assets/orblite-rastreo-rutas-2.png',
    thumbnailSrc: '/portfolio_assets/orblite-rastreo-dashboard-1.png',
    mediaNote: {
      en: "Completed proprietary project (orb-lite.com): Full-stack satellite GPS tracking system across Mexico & US, 30 active units, 15 Wialon resources, Swarm APIs integration, and Smart Route Planner (Planificador Inteligente) with street-level route optimization.",
      es: 'Proyecto terminado de plataforma propietaria (orb-lite.com - sin restricciones de confidencialidad): Sistema de rastreo satelital GPS en tiempo real para México y EE. UU., 30 unidades satelitales activas, 15 recursos Wialon, integración Swarm APIs y Planificador Inteligente de rutas optimizadas por calles.',
    },
    description: {
      en: "Completed full-stack SaaS telematics platform designed and built by Isaac Gómez Estrada as a finished turnkey project for real-time fleet GPS tracking, telemetry streaming, and automated street routing. Features live multi-point Leaflet GIS maps, the Smart Route Planner (Planificador Inteligente) with multi-stop street routing optimization, geofences, unit telemetry inspection, and Wialon Lite protocol synchronization.",
      es: 'Plataforma SaaS de telemática desarrollada y finalizada como proyecto terminado por Isaac Gómez Estrada para rastreo satelital GPS de flotas en tiempo real, transmisión de telemetría y ruteo automatizado. Incluye mapas interactivos Leaflet GIS, el Planificador Inteligente con optimización de rutas por calles punto a punto, geocercas, telemetría de unidades en vivo y sincronización con protocolos Wialon Lite.',
    },
    highlights: {
      en: [
        'Completed full-stack proprietary project (orb-lite.com) — zero client NDA constraints',
        'Interactive real-time GPS tracking dashboard with Leaflet GIS mapping covering Mexico and USA',
        'Smart Route Planner (Planificador Inteligente) with address geocoding and return-to-origin optimization',
        'Integration with Wialon Lite protocols and custom Swarm APIs for high-frequency telemetry data',
        'Multi-client route resource management (15 client resources, 30 active satellite units)',
        'Full-stack architecture with TypeScript, React, Tailwind CSS, and Supabase database backend',
      ],
      es: [
        'Proyecto terminado de plataforma propia (orb-lite.com) — 100% de propiedad directa, sin restricciones de NDA',
        'Dashboard interactivo de rastreo satelital GPS en tiempo real con mapeo Leaflet GIS para México y EE. UU.',
        'Planificador Inteligente con geocodificación de direcciones y optimización de rutas con retorno a origen',
        'Integración con protocolos Wialon Lite y Swarm APIs propietarias para telemetría de alta frecuencia',
        'Gestión de recursos de rutas por cliente (15 recursos en Wialon, 30 unidades satelitales activas)',
        'Arquitectura full-stack con TypeScript, React, Tailwind CSS y base de datos Supabase',
      ],
    },
    techStack: [
      'TypeScript',
      'React',
      'Leaflet GIS',
      'Swarm APIs',
      'Wialon Protocols',
      'Tailwind CSS',
      'Supabase SQL',
      'Fleet Telematics',
    ],
    galleryImages: [
      {
        src: '/portfolio_assets/orblite-rastreo-rutas-2.png',
        caption: {
          en: 'Production Interface: Planificador Inteligente (Smart Route Planner) with street-level optimization and Leaflet GIS mapping.',
          es: 'Interfaz en Producción: Planificador Inteligente con optimización de rutas por calles y mapa Leaflet GIS.',
        },
      },
      {
        src: '/portfolio_assets/orblite-rastreo-dashboard-1.png',
        caption: {
          en: 'Real-time Satellite Tracking Dashboard: 30 units across Mexico & US, Wialon Lite synchronization, and Swarm APIs.',
          es: 'Panel de Rastreo Satelital en Tiempo Real: 30 unidades en México y EE. UU., sincronización Wialon Lite y Swarm APIs.',
        },
      },
    ],
    externalUrl: 'https://orb-lite.com',
    externalLabel: {
      en: 'Visit orb-lite.com',
      es: 'Visitar orb-lite.com',
    },
    featured: true,
  },
  {
    id: 'the-last-pick-ai-video',
    title: {
      en: 'The Last Pick — NBA Playoffs, MLB & NFL Minicamps (AI Episode)',
      es: 'The Last Pick — NBA Playoffs, MLB caliente y NFL minicamps',
    },
    subtitle: {
      en: 'YouTube Channel @TheLastpick-t6r · 100% AI Video from Authored Scripts, Data & Picks',
      es: 'Canal @TheLastpick-t6r · Video 100% con IA desde Guiones, Datos y Picks Propios',
    },
    category: 'art',
    categoryLabel: {
      en: 'AI-First Video Production',
      es: 'Producción Audiovisual AI-First',
    },
    workClassification: 'personal-rnd',
    year: '2026',
    engine: 'Gemini + Runway AI',
    mediaType: 'video',
    youtubeId: '4FY9chz2anI',
    thumbnailSrc: 'https://img.youtube.com/vi/4FY9chz2anI/hqdefault.jpg',
    mediaNote: {
      en: 'Channel @TheLastpick-t6r (created & directed by Isaac): Isaac authored the complete scripts, curated sports stats, and Power Picks; 100% of visual scenes & video synthesis were produced with Gemini and Runway.',
      es: 'Canal @TheLastpick-t6r (creado y dirigido por Isaac): Isaac escribió los guiones, curó los datos y definió los Power Picks; 100% de la producción audiovisual fue generada con Gemini y Runway.',
    },
    description: {
      en: 'Full episode on Isaac’s AI-first sports media channel @TheLastpick-t6r covering NBA Playoffs (Wembanyama/Spurs, Thunder/Shai), Arsenal vs PSG, MLB (Yankees, Cubs, Dodgers), NFL minicamps, and weekly player parlays—directed solely from human-authored scripts and datasets into Gemini & Runway.',
      es: 'Episodio del canal AI-First de Isaac (@TheLastpick-t6r) sobre NBA Playoffs (Wembanyama/Spurs, Thunder/Shai), Arsenal vs PSG, MLB (Yankees, Cubs, Dodgers), NFL minicamps y Power Picks de la semana, generado íntegramente con Gemini y Runway a partir de guiones y datos de autor.',
    },
    highlights: {
      en: [
        'Script, Data & Picks Authorship: Directed narrative scripts, statistical breakdowns, and Power Picks featured in the episode',
        '100% AI Audiovisual Pipeline: Synthesized scenes, motion visuals, and broadcast pacing using Gemini and Runway',
        'Solo Channel Creation: Concept, sports data research, and automated YouTube publishing on @TheLastpick-t6r',
      ],
      es: [
        'Autoría de Guiones, Datos y Picks: Redacción de guiones, análisis estadístico y selección de Power Picks del capítulo',
        'Pipeline Audiovisual 100% con IA: Síntesis visual, movimiento, ritmo narrativo y edición generados con Gemini y Runway',
        'Creación Autónoma del Canal: Concepto, curación deportiva y publicación continua en @TheLastpick-t6r',
      ],
    },
    techStack: ['Gemini', 'Runway AI', 'AI-First Video', 'Script & Data Direction', 'YouTube Channel'],
    externalUrl: 'https://www.youtube.com/watch?v=4FY9chz2anI',
    externalLabel: {
      en: 'Watch Episode on YouTube',
      es: 'Ver Episodio en YouTube',
    },
    channelUrl: 'https://www.youtube.com/@TheLastpick-t6r',
    channelLabel: {
      en: 'Channel: @TheLastpick-t6r',
      es: 'Canal: @TheLastpick-t6r',
    },
    featured: true,
  },
  {
    id: 'the-last-pick-mlb-parlay',
    title: {
      en: 'The Last Pick — Weekly MLB Parlay (AI Video Production)',
      es: 'Parlay MLB de la Semana | The Last Pick (Video IA)',
    },
    subtitle: {
      en: 'YouTube Channel @TheLastpick-t6r · MLB Picks & Stats Directed via Gemini & Runway',
      es: 'Canal @TheLastpick-t6r · Boleta MLB, Datos y Picks Producidos con Gemini y Runway',
    },
    category: 'art',
    categoryLabel: {
      en: 'AI-First Video Production',
      es: 'Producción Audiovisual AI-First',
    },
    workClassification: 'personal-rnd',
    year: '2026',
    engine: 'Gemini + Runway AI',
    mediaType: 'video',
    youtubeId: 'APexCCnLgXk',
    thumbnailSrc: 'https://img.youtube.com/vi/APexCCnLgXk/hqdefault.jpg',
    mediaNote: {
      en: 'Channel @TheLastpick-t6r: Isaac curated MLB batting metrics, lineups, and offensive picks (Aaron Judge, José Ramírez, Vladimir Guerrero Jr.) while Gemini and Runway generated the full video presentation.',
      es: 'Canal @TheLastpick-t6r: Isaac curó las métricas ofensivas, alineaciones y picks MLB (Aaron Judge, José Ramírez, Vladimir Guerrero Jr.) mientras Gemini y Runway generaron toda la producción en video.',
    },
    description: {
      en: 'Focused MLB weekly slate breakdown on Isaac’s @TheLastpick-t6r YouTube channel built from structured contact/volume analytics and authored scripts rendered into motion visuals using Gemini and Runway.',
      es: 'Cápsula semanal de parlay MLB en el canal @TheLastpick-t6r de Isaac, basada en análisis de volumen ofensivo, contacto y alineaciones traducidas a video completo con Gemini y Runway.',
    },
    highlights: {
      en: [
        'Data-Driven Sports Picks: Offensive production analysis for Aaron Judge, José Ramírez, and Vladimir Guerrero Jr.',
        'End-to-End AI Synthesis: Script and stats turned into broadcast-ready visuals with Gemini and Runway',
        'Part of @TheLastpick-t6r Sports Analytics AI Channel created by Isaac Gómez Estrada',
      ],
      es: [
        'Picks Basados en Datos: Análisis ofensivo de Aaron Judge, José Ramírez y Vladimir Guerrero Jr. por volumen y contacto',
        'Síntesis Audiovisual con IA: Transformación directa de guion y estadísticas a video final con Gemini y Runway',
        'Parte del canal deportivo AI-First @TheLastpick-t6r creado íntegramente por Isaac Gómez Estrada',
      ],
    },
    techStack: ['Gemini', 'Runway AI', 'MLB Data Curation', 'AI-First Workflows', 'YouTube Channel'],
    externalUrl: 'https://www.youtube.com/watch?v=APexCCnLgXk',
    externalLabel: {
      en: 'Watch MLB Episode',
      es: 'Ver Video MLB en YouTube',
    },
    channelUrl: 'https://www.youtube.com/@TheLastpick-t6r',
    channelLabel: {
      en: 'Channel: @TheLastpick-t6r',
      es: 'Canal: @TheLastpick-t6r',
    },
    featured: true,
  },
  {
    id: 'the-last-pick-ep01',
    title: {
      en: 'The Last Pick EP 01 — NBA, Liga MX, MLB, NFL & Parlays',
      es: 'The Last Pick EP 01 — NBA, Liga MX, MLB, NFL y Parlays',
    },
    subtitle: {
      en: 'YouTube Channel @TheLastpick-t6r · Series Premiere Produced 100% with AI',
      es: 'Canal @TheLastpick-t6r · Episodio 01 Producido 100% con Gemini y Runway',
    },
    category: 'art',
    categoryLabel: {
      en: 'AI-First Video Production',
      es: 'Producción Audiovisual AI-First',
    },
    workClassification: 'personal-rnd',
    year: '2026',
    engine: 'Gemini + Runway AI',
    mediaType: 'video',
    youtubeId: 'PWnzY4qSO7M',
    thumbnailSrc: 'https://img.youtube.com/vi/PWnzY4qSO7M/hqdefault.jpg',
    mediaNote: {
      en: 'Inaugural episode (EP 01) of Isaac’s YouTube channel @TheLastpick-t6r, created by supplying custom scripts, multi-league sports data, and odds/picks directly into Gemini & Runway workflows.',
      es: 'Episodio inaugural (EP 01) del canal @TheLastpick-t6r de Isaac, creado aportando guiones propios, datos multideporte y momios/picks directamente en flujos de Gemini y Runway.',
    },
    description: {
      en: 'Debut episode of The Last Pick (@TheLastpick-t6r) covering NBA Playoffs, Liga MX Liguilla, Champions League, Concachampions, MLB, and NFL Draft alongside curated odds and daily parlays—all visual production generated with Gemini and Runway.',
      es: 'Primer capítulo de The Last Pick (@TheLastpick-t6r) cubriendo NBA Playoffs, Liguilla Liga MX, Champions League, Concachampions, MLB y NFL Draft con momios y boleta del día, producido visualmente con Gemini y Runway.',
    },
    highlights: {
      en: [
        'Multi-League Script & Odds Direction: NBA, Liga MX, UEFA Champions League, Concachampions, MLB, and NFL Draft',
        'AI-First Broadcast Pipeline: Automated scene generation and visual storytelling powered by Gemini and Runway',
        'Channel Launch Milestone: Founded and published @TheLastpick-t6r as an AI-first personal creative showcase',
      ],
      es: [
        'Dirección de Guion Multideporte: Cobertura de NBA, Liga MX, Champions League, Concachampions, MLB y NFL Draft',
        'Pipeline Broadcast AI-First: Generación visual y narrativa completa impulsada por Gemini y Runway',
        'Lanzamiento del Canal: Creación y publicación integral de @TheLastpick-t6r como proyecto personal AI-First',
      ],
    },
    techStack: ['Gemini', 'Runway AI', 'Sports Analytics', 'AI-First Media', 'YouTube Channel'],
    externalUrl: 'https://www.youtube.com/watch?v=PWnzY4qSO7M',
    externalLabel: {
      en: 'Watch EP 01 on YouTube',
      es: 'Ver EP 01 en YouTube',
    },
    channelUrl: 'https://www.youtube.com/@TheLastpick-t6r',
    channelLabel: {
      en: 'Channel: @TheLastpick-t6r',
      es: 'Canal: @TheLastpick-t6r',
    },
    featured: true,
  },
  {
    id: 'concept-artworks',
    title: {
      en: 'Dimpz VFX/GFX & Cinema 4D Visual Identity Artworks',
      es: 'Arte Visual Dimpz VFX/GFX y Modelado en Cinema 4D',
    },
    subtitle: {
      en: 'Brand Key Art, 3D Metallic Typography & Digital Composites (Photoshop + C4D)',
      es: 'Arte Clave de Estudio, Tipografía 3D Metálica y Composición Digital (Photoshop + C4D)',
    },
    category: 'art',
    categoryLabel: {
      en: 'Concept Art & Visual Dev',
      es: 'Arte Conceptual & Diseño 3D',
    },
    workClassification: 'personal-rnd',
    year: '2018 - 2022',
    engine: 'Cinema 4D / Adobe Photoshop',
    mediaType: 'image',
    mediaSrc: '/portfolio_assets/concept-artwork-1.png',
    thumbnailSrc: '/portfolio_assets/concept-artwork-1.png',
    mediaNote: {
      en: 'Includes 3 original branding & visual design pieces from Isaac’s archive: Dimpz VFX/GFX Mountain Key Art, Synergy Editor 3D Cracked Stone/Ember Typography, and Dimpultionz Designs Photoshop + Cinema 4D showcase.',
      es: 'Incluye 3 piezas originales de diseño visual del archivo de Isaac: Emblema de Montaña Dimpz VFX/GFX, Tipografía 3D Synergy Editor y Banner Dimpultionz Designs en Photoshop + Cinema 4D.',
    },
    description: {
      en: 'Collection of original studio branding key art, 3D extruded metallic/stone typography in Cinema 4D, and atmospheric digital compositing created in Adobe Photoshop.',
      es: 'Colección de piezas originales de identidad visual de estudio, tipografía 3D extruida en Cinema 4D y composición digital atmosférica en Adobe Photoshop.',
    },
    highlights: {
      en: [
        'Dimpz VFX/GFX Brand Emblem framed over atmospheric alpine matte compositing',
        '3D textured lettering and ember vein lighting sculpted with Cinema 4D and Photoshop',
        'Foundational visual aesthetic that evolved into the Dimpz Games studio identity',
      ],
      es: [
        'Emblema de estudio Dimpz VFX/GFX integrado sobre composición atmosférica de montaña',
        'Tipografía 3D texturizada con iluminación de vetas incandescentes en Cinema 4D y Photoshop',
        'Estética visual fundacional que dio origen a la marca actual de Dimpz Games',
      ],
    },
    techStack: ['Cinema 4D', 'Adobe Photoshop', 'Dimpz Brand Identity', 'Digital Compositing'],
  },
  {
    id: 'gamejam-devbot-castle',
    title: {
      en: 'DevBot Game Jam — Standalone Dungeon Boss Encounter',
      es: 'DevBot Game Jam — Encuentro de Jefe en Mazmorra (Standalone)',
    },
    subtitle: {
      en: 'NetMode Standalone 64-bit Windows · Rapid Game Jam Action Prototype in Unreal Engine',
      es: 'NetMode Standalone 64 bits · Prototipo Rápido de Acción Game Jam en Unreal Engine',
    },
    category: 'virtual-env',
    categoryLabel: {
      en: 'Game Jam & Combat R&D',
      es: 'Game Jam & Combate 3D',
    },
    workClassification: 'personal-rnd',
    year: '2022',
    engine: 'Unreal Engine (Standalone 64-bit)',
    mediaType: 'video',
    mediaSrc: '/portfolio_assets/gamejam-devbot-castle.mp4',
    mediaNote: {
      en: 'Restored Standalone capture (GameJam_DevBot Preview [NetMode: Standalone] 64-bit Windows): Fast-paced dungeon sprint & melee boss encounter built under game jam time constraints.',
      es: 'Captura Standalone restaurada (GameJam_DevBot Preview [NetMode: Standalone] Windows 64 bits): Recorrido de mazmorra y enfrentamiento contra jefe con aura verde construido bajo formato Game Jam.',
    },
    description: {
      en: 'Rapid-iteration Game Jam prototype built inside Unreal Engine and packaged in 64-bit Standalone mode, featuring third-person sprint locomotion through torchlit castle arches toward an AI-guarded spectral boss encounter.',
      es: 'Prototipo de Game Jam de rápida iteración desarrollado en Unreal Engine en modo Standalone 64 bits, con locomoción en tercera persona por arcos de piedra iluminados con antorchas hacia un jefe espectral custodiado por IA.',
    },
    highlights: {
      en: [
        'Game Jam Rapid Prototyping: Complete character controller, boss trigger state, and castle corridor lighting in tight sprint turnaround',
        'Standalone 64-bit Build: Verified runtime execution outside editor viewport',
      ],
      es: [
        'Prototipado Ágil Game Jam: Controlador de personaje, estado de jefe y ambientación medieval en ciclo corto',
        'Build Standalone 64 bits: Ejecución directa fuera del viewport del editor',
      ],
    },
    techStack: ['Unreal Engine', 'Game Jam Sprint', 'Boss AI Encounter', 'Standalone 64-bit'],
  },
  {
    id: 'iwg-studios-motion',
    title: {
      en: 'IWG Studios — 3D Metallic Crest & Fractured Emissive Gold VFX',
      es: 'IWG Studios — Emblema 3D Metálico y VFX de Fractura Emisiva',
    },
    subtitle: {
      en: '1080p 60 FPS Motion Graphics, Rigid-Body Fracture & Glowing Vein Shader Sequence',
      es: 'Motion Graphics a 1080p 60 FPS, Fractura de Cuerpos Rígidos y Shader Emisivo Dorado',
    },
    category: 'art',
    categoryLabel: {
      en: '3D Motion & VFX',
      es: 'Motion Graphics & VFX 3D',
    },
    workClassification: 'personal-rnd',
    year: '2020',
    engine: 'Cinema 4D / After Effects (60 FPS)',
    mediaType: 'video',
    mediaSrc: '/portfolio_assets/emissive-globe-vfx.mp4',
    mediaNote: {
      en: 'Restored 1080p 60 FPS studio motion reel: Procedural gold magma seam dissolve, Voronoi shard fragmentation, and metallic IWG Studios circular seal reveal.',
      es: 'Reel de motion graphics 1080p a 60 FPS restaurado: Disolución procedural con vetas incandescentes doradas, fragmentación rígida y revelación metálica del sello IWG Studios.',
    },
    description: {
      en: 'Full HD 60 FPS studio motion graphics sequence showcasing rigid-body Voronoi shattering, glowing ember fissure shaders, and metallic bevel compositing for Isaac’s IWG Studios emblem.',
      es: 'Secuencia de motion graphics Full HD a 60 FPS que combina fractura rígida tipo Voronoi, shaders de fisuras incandescentes y composición metálica en bisel para el emblema de IWG Studios.',
    },
    highlights: {
      en: [
        'Rigid-Body Fracture Simulation: Multi-shard particle dispersion and controlled reverse/forward timing',
        'Emissive Glow & Metallic Compositing: High-contrast obsidian backdrop with crisp 60 FPS frame cadence',
      ],
      es: [
        'Simulación de Fractura Rígida: Dispersión controlada de fragmentos 3D con shaders de borde incandescente',
        'Composición Metálica a 60 FPS: Acabado limpio en alto contraste sobre fondo oscuro',
      ],
    },
    techStack: ['Cinema 4D', 'Rigid-Body Fracture', '60 FPS Motion Reel', 'Emissive Shaders'],
  },
];

interface PortfolioViewProps {
  language?: 'es' | 'en';
  onSwitchToCv: () => void;
  onSwitchToAbout: () => void;
  onSwitchToGame?: () => void;
  onSwitchToFishFeeder?: () => void;
}

export function PortfolioView({
  language = 'es',
  onSwitchToCv,
  onSwitchToAbout,
  onSwitchToGame,
  onSwitchToFishFeeder,
}: PortfolioViewProps) {
  const isEn = language === 'en';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);
  const [selectedArtIndex, setSelectedArtIndex] = useState<number>(0);
  const [selectedValdrisArtIndex, setSelectedValdrisArtIndex] = useState<number>(0);
  const [videoErrors, setVideoErrors] = useState<Record<string, boolean>>({});
  const [modalVideoError, setModalVideoError] = useState<boolean>(false);

  const openProjectModal = (project: ProjectItem) => {
    setModalVideoError(false);
    setActiveModalProject(project);
  };

  const categories = [
    {
      id: 'all',
      label: isEn ? 'All Works' : 'Todos los Trabajos',
      icon: Layers,
    },
    {
      id: 'aaa-studio',
      label: isEn ? 'AAA Studio Titles (NDA)' : 'Títulos AAA de Estudio (NDA)',
      icon: Trophy,
    },
    {
      id: 'personal-rnd',
      label: isEn ? 'Personal R&D Screen Captures' : 'I+D Personal (Screen Recordings)',
      icon: Monitor,
    },
    {
      id: 'virtual-env',
      label: isEn ? 'Interactive Environments' : 'Entornos Interactivos',
      icon: Compass,
    },
    {
      id: 'simulation',
      label: isEn ? '3D Simulation & Digital Twins' : 'Simulación & Gemelos Digitales',
      icon: Boxes,
    },
    {
      id: 'art',
      label: isEn ? 'Visual Art & AI Video' : 'Arte Visual & Video IA',
      icon: Film,
    },
  ];

  const filteredProjects = PORTFOLIO_PROJECTS.filter((p) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'aaa-studio') return p.workClassification === 'aaa-studio';
    if (selectedCategory === 'personal-rnd') return p.workClassification === 'personal-rnd';
    return p.category === selectedCategory;
  });

  return (
    <div className="w-full flex flex-col space-y-8 animate-fade-in pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white p-6 sm:p-8 md:p-10 border border-slate-700/80 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>
              {isEn
                ? 'Interactive Virtual Environments & AAA Real-Time 3D'
                : 'Entornos Virtuales Interactivos & 3D en Tiempo Real'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            Isaac Gómez Estrada
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            {isEn ? (
              <>
                <span className="text-amber-400 font-semibold">32-year-old engineer</span> dedicated since{' '}
                <span className="text-sky-300 font-semibold">2018</span> to creating interactive virtual environments,
                Unreal Engine simulations, and high-performance 3D graphics. Credited on shipped AAA sports titles verified
                on MobyGames.
              </>
            ) : (
              <>
                <span className="text-amber-400 font-semibold">Ingeniero de 32 años</span> dedicado desde{' '}
                <span className="text-sky-300 font-semibold">2018</span> a la creación de entornos virtuales interactivos,
                simulaciones en Unreal Engine y gráficos 3D de alto rendimiento. Acreditado en títulos deportivos AAA lanzados
                al mercado y verificados en MobyGames.
              </>
            )}
          </p>

          {/* Quick Hub Links */}
          <div className="pt-2 flex flex-wrap items-center gap-2.5 text-xs">
            <a
              href="https://github.com/Orb-lite/Portafolio.git"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-white font-medium border border-slate-600/70 shadow-xs transition-all hover:scale-[1.02]"
            >
              <Github className="w-4 h-4 text-slate-200" />
              <span>GitHub: Portafolio</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>

            <a
              href="https://www.mobygames.com/person/1727096/isaac-gomez/portfolio/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-semibold border border-amber-500/40 shadow-xs transition-all hover:scale-[1.02]"
            >
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>MobyGames ({isEn ? 'Shipped Credits' : 'Créditos AAA'})</span>
              <ExternalLink className="w-3 h-3 text-amber-400" />
            </a>

            <a
              href="https://drive.google.com/drive/folders/1LKf87mfVzE8CNmOU7AsXl2hRKJkLWtZN?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-white font-medium border border-slate-600/70 shadow-xs transition-all hover:scale-[1.02]"
            >
              <FolderOpen className="w-4 h-4 text-amber-400" />
              <span>{isEn ? 'Drive Portfolio Folder' : 'Carpeta de Portafolio en Drive'}</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>

            <a
              href="https://orb-lite.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-cyan-300 font-medium border border-slate-600/70 shadow-xs transition-all hover:scale-[1.02]"
            >
              <Globe className="w-4 h-4 text-cyan-400" />
              <span>orb-lite.com</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>

            <a
              href="https://www.youtube.com/@TheLastpick-t6r"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-red-200 font-medium border border-red-500/35 shadow-xs transition-all hover:scale-[1.02]"
            >
              <Film className="w-4 h-4 text-red-400" />
              <span>{isEn ? 'YouTube: The Last Pick' : 'YouTube: The Last Pick'}</span>
              <ExternalLink className="w-3 h-3 text-red-300" />
            </a>

            <button
              type="button"
              onClick={onSwitchToAbout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600/70 hover:bg-indigo-600 text-white font-semibold transition-all hover:scale-[1.02]"
            >
              <Flame className="w-4 h-4 text-amber-300" />
              <span>{isEn ? 'My Passions & Bio' : 'Mis Pasiones & Historia'}</span>
              <ChevronRight className="w-3 h-3" />
            </button>

            {onSwitchToGame && (
              <button
                type="button"
                onClick={onSwitchToGame}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold transition-all hover:scale-[1.02] shadow-sm shadow-cyan-950/40"
              >
                <Gamepad2 className="w-4 h-4 text-cyan-300" />
                <span>{isEn ? '🎮 Play Conveyor Realms' : '🎮 Jugar Conveyor Realms'}</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            )}

            {onSwitchToFishFeeder && (
              <button
                type="button"
                onClick={onSwitchToFishFeeder}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-bold transition-all hover:scale-[1.02] shadow-sm shadow-teal-950/40"
              >
                <Fish className="w-4 h-4 text-emerald-200" />
                <span>{isEn ? '🐟 Play Fish Feeder' : '🐟 Jugar Fish Feeder'}</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Verified Shipped AAA Highlight Banner */}
      <section className="bg-gradient-to-r from-amber-500/15 via-slate-900 to-slate-900 border border-amber-500/35 rounded-2xl p-5 sm:p-6 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-md">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base sm:text-lg font-bold text-white">
                {isEn ? 'Shipped AAA Titles in Public Credits' : 'Títulos AAA Lanzados con Crédito Público'}
              </h2>
              <span className="text-xs bg-amber-500/20 text-amber-300 font-semibold px-2 py-0.5 rounded-full border border-amber-500/40">
                {isEn ? 'Verified on MobyGames' : 'Verificado en MobyGames'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              {isEn ? (
                <>
                  Isaac Gómez Estrada is officially credited on <strong>EA Sports College Football 25</strong> (PS5, Xbox
                  Series X/S, 2024) developed in Frostbite Engine via co-development studio DEVBOT.
                </>
              ) : (
                <>
                  Isaac Gómez Estrada cuenta con crédito oficial en <strong>EA Sports College Football 25</strong> (PS5, Xbox
                  Series X/S, 2024) desarrollado con el motor Frostbite a través del estudio de co-desarrollo DEVBOT.
                </>
              )}
            </p>
          </div>
        </div>

        <a
          href="https://www.mobygames.com/person/1727096/isaac-gomez/portfolio/"
          target="_blank"
          rel="noreferrer"
          className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all hover:scale-105"
        >
          <span>{isEn ? 'Open MobyGames Profile' : 'Ver Perfil en MobyGames'}</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </section>

      {/* Media Attribution & Studio NDA Disclosure Banner */}
      <section className="bg-slate-900/95 text-white border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0 border border-sky-500/30">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-xs sm:text-sm font-bold text-white">
                {isEn ? 'Media Attribution & Studio Non-Disclosure Policies' : 'Atribución de Medios y Política de Confidencialidad (NDA)'}
              </h3>
              <span className="text-[10px] bg-slate-800 text-sky-300 font-semibold px-2 py-0.5 rounded border border-slate-700 font-mono">
                {isEn ? 'Verified Credits & Personal R&D' : 'Créditos Verificados & I+D Personal'}
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
              {isEn ? (
                <>
                  <span className="text-amber-300 font-semibold">AAA Studio & Client Projects (EA Sports / DEVBOT / Flex):</span> Protected by strict corporate NDAs. Internal workstation screen recordings are not published. Shipped game systems are demonstrated through authorized official broadcasts and verified MobyGames credits.
                  <br />
                  <span className="text-sky-300 font-semibold">Screen Recording Videos:</span> The direct viewport recordings in this portfolio showcase Isaac&apos;s personal technical R&amp;D and independent Unreal Engine experiments (dungeon Action-RPG combat, Zapopan ArchViz, dedicated server multiplayer networking, and standalone AI prototypes).
                </>
              ) : (
                <>
                  <span className="text-amber-300 font-semibold">Títulos AAA y Proyectos de Estudio (EA Sports / DEVBOT / Flex):</span> Protegidos por estrictos acuerdos de confidencialidad (NDA). Las grabaciones de pantalla de estaciones internas de estudio no se divulgan. Los sistemas lanzados se demuestran con transmisiones oficiales y créditos verificados en MobyGames.
                  <br />
                  <span className="text-sky-300 font-semibold">Videos de Grabación de Pantalla (Screen):</span> Las grabaciones de pantalla directa corresponden exclusivamente al I+D técnico personal e independiente de Isaac en Unreal Engine (combate RPG en mazmorras, ArchViz urbano en Zapopan, servidor dedicado multijugador y prototipos IA standalone).
                </>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================
          DEDICATED STUDIO SECTION: DIMPZ GAMES (Original IP & Game Catalog)
          Flagship Crown Jewel: Valdris Chronicle: Last Relic — Episode I
          Featured Catalog: Conveyor Realms · Fish Feeder 3D · Goblins Castle
      ======================================================================== */}
      {(() => {
        const valdrisProject = PORTFOLIO_PROJECTS.find((p) => p.id === 'valdris-chronicle-last-relic');
        const conveyorProject = PORTFOLIO_PROJECTS.find((p) => p.id === 'tile-absorber-3d');
        const fishProject = PORTFOLIO_PROJECTS.find((p) => p.id === 'fish-feeder-3d');
        const goblinsProject = PORTFOLIO_PROJECTS.find((p) => p.id === 'goblins-castle');
        const valdrisGallery = valdrisProject?.galleryImages || [];
        const activeValdrisArt = valdrisGallery[selectedValdrisArtIndex] || valdrisGallery[0];

        return (
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-stone-950 to-amber-950/30 text-white border-2 border-amber-500/45 p-6 sm:p-8 md:p-10 shadow-2xl space-y-10">
            <div className="absolute top-0 right-1/4 -mt-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* STUDIO HEADER: DIMPZ GAMES */}
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-amber-500/25 pb-6">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-2 border-amber-400/50 bg-slate-900 shrink-0 shadow-lg">
                  <img
                    src="/portfolio_assets/concept-artwork-1.png"
                    alt="Dimpz Games Crest"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-[11px] font-bold uppercase tracking-widest">
                    <Flame className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isEn ? 'Independent Game Studio & Original IP Label' : 'Estudio Independiente & Sello de IPs Originales'}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
                    Dimpz Games
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                    {isEn
                      ? 'Original game development studio created by Isaac Gómez Estrada—spanning UE5 200-player tactical combat, browser-native Three.js WebGL puzzle-action games, and Unreal Engine gameplay prototypes.'
                      : 'Estudio de desarrollo de videojuegos originales fundado por Isaac Gómez Estrada: desde combate táctico PvPvE para 200 jugadores en Unreal Engine 5 hasta juegos WebGL jugables en navegador y prototipos en UE.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href="https://github.com/Orb-lite/Game-Design-document"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-amber-300 font-bold text-xs transition-all cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                  <span>{isEn ? 'Valdris Master GDD' : 'Master GDD de Valdris'}</span>
                </a>
                {onSwitchToGame && (
                  <button
                    type="button"
                    onClick={onSwitchToGame}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-black text-xs shadow-lg transition-all hover:scale-105 cursor-pointer"
                  >
                    <Gamepad2 className="w-4 h-4 text-slate-950" />
                    <span>{isEn ? 'Play Conveyor Realms' : 'Jugar Conveyor Realms'}</span>
                  </button>
                )}
                {onSwitchToFishFeeder && (
                  <button
                    type="button"
                    onClick={onSwitchToFishFeeder}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-400 to-emerald-500 hover:from-teal-300 hover:to-emerald-400 text-slate-950 font-black text-xs shadow-lg transition-all hover:scale-105 cursor-pointer"
                  >
                    <Fish className="w-4 h-4 text-slate-950" />
                    <span>{isEn ? 'Play Fish Feeder' : 'Jugar Fish Feeder'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* CROWN JEWEL / LA JOYA PRINCIPAL: VALDRIS CHRONICLE: LAST RELIC EPISODE I */}
            <div className="relative z-10 rounded-2xl bg-slate-900/55 border border-amber-500/35 p-5 sm:p-7 space-y-6 shadow-inner">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-amber-900/50 pb-5">
                <div className="space-y-2 max-w-3xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/25 to-orange-500/20 border border-amber-400/50 text-amber-200 text-xs font-black uppercase tracking-wider">
                    <Trophy className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isEn ? 'Studio Crown Jewel · Flagship Original IP' : 'Joya Principal del Estudio · IP Insignia'}</span>
                    <span className="text-white/30">•</span>
                    <span className="text-amber-300 font-mono text-[10px]">UE5 · 200-Player PvPvE</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-3 flex-wrap">
                    <span>Valdris Chronicle: Last Relic — Episode I</span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono">
                      {isEn ? 'Playable Prototype + Master GDD' : 'Prototipo Jugable + Master GDD'}
                    </span>
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {isEn ? (
                      <>
                        Tactical TPS Battle Royale &amp; Dark Medieval Action PvPvE for <strong>200 players</strong> in Unreal Engine 5
                        (Replication Graph, Direct3D 12). Across a <strong>5-Act match loop (15–18 min)</strong> beneath The Abyssal Ash, every player starts identically as a Warrior and forges their discipline across 6 combat archetypes, <strong>8 Ether Seals</strong>, 4 biomes, and 90 zero-stat cosmetic skins until <strong>Black Bell Sudden Death</strong> in the Throne Hall.
                      </>
                    ) : (
                      <>
                        Battle Royale táctico TPS y Acción Dark Medieval PvPvE para <strong>200 jugadores</strong> en Unreal Engine 5
                        (Replication Graph, Direct3D 12). En partidas de <strong>5 Actos (15–18 min)</strong> bajo The Abyssal Ash, todos inician idénticos como Warrior y forjan su disciplina (6 arquetipos y <strong>8 Sellos de Éter</strong>) con 90 skins cosméticas Cero Pay-to-Win rumbo a <strong>The Black Bell</strong> en el Salón del Trono.
                      </>
                    )}
                  </p>
                </div>

                {valdrisProject && (
                  <button
                    type="button"
                    onClick={() => openProjectModal(valdrisProject)}
                    className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs sm:text-sm shadow-xl shadow-amber-950/60 transition-all hover:scale-105 cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4 text-slate-950" />
                    <span>{isEn ? 'Full Specs & 9 Artworks' : 'Ficha Técnica y 9 Artes'}</span>
                  </button>
                )}
              </div>

              {/* Valdris Main Media Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <div className="relative aspect-video rounded-2xl overflow-hidden border-2 border-amber-500/45 shadow-2xl bg-slate-950">
                    <video
                      src="/assets/aistudio/mp4_3de8bc9b.mp4"
                      poster="/assets/aistudio/image_c05930f7_b8d13f83.jpg"
                      autoPlay
                      loop
                      muted
                      playsInline
                      controls
                      preload="metadata"
                      className="w-full h-full object-contain bg-slate-950"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2 pointer-events-none">
                      <span className="text-[11px] font-mono font-bold bg-slate-900/90 text-amber-300 px-3 py-1 rounded-full border border-amber-500/35 backdrop-blur-md flex items-center gap-1.5">
                        <Play className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span>{isEn ? 'VC_LastRelicPreview · UE5 Combat Loop' : 'VC_LastRelicPreview · Combate UE5'}</span>
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
                    <div className="bg-slate-950/80 border border-amber-900/50 rounded-xl p-2.5">
                      <p className="text-[10px] uppercase font-bold text-slate-400">{isEn ? 'Match Scale' : 'Escala'}</p>
                      <p className="text-white font-bold font-mono mt-0.5">200 Players</p>
                    </div>
                    <div className="bg-slate-950/80 border border-amber-900/50 rounded-xl p-2.5">
                      <p className="text-[10px] uppercase font-bold text-slate-400">{isEn ? '5-Act Loop' : 'Loop 5 Actos'}</p>
                      <p className="text-amber-300 font-bold font-mono mt-0.5">15–18 Minutes</p>
                    </div>
                    <div className="bg-slate-950/80 border border-amber-900/50 rounded-xl p-2.5">
                      <p className="text-[10px] uppercase font-bold text-slate-400">{isEn ? 'Gold Cap' : 'Tope Oro'}</p>
                      <p className="text-orange-300 font-bold font-mono mt-0.5">35% → 50% Lv.100</p>
                    </div>
                    <div className="bg-slate-950/80 border border-amber-900/50 rounded-xl p-2.5">
                      <p className="text-[10px] uppercase font-bold text-slate-400">{isEn ? 'UE5 Netcode' : 'Red UE5'}</p>
                      <p className="text-emerald-300 font-bold font-mono mt-0.5">RepGraph 50–80m</p>
                    </div>
                  </div>
                </div>

                {/* Right: 9-Artwork Class & Relic Selector */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="bg-slate-950/90 border border-amber-500/30 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-amber-300 flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-amber-400" />
                        <span>{isEn ? 'Disciplines, Relic Sets & Key Art' : 'Disciplinas, Sets Reliquia & Arte'}</span>
                      </h4>
                      <span className="text-[11px] font-mono text-slate-400">
                        {selectedValdrisArtIndex + 1} / {valdrisGallery.length}
                      </span>
                    </div>

                    {activeValdrisArt && (
                      <div className="space-y-2">
                        <div
                          className="w-full h-56 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center cursor-pointer"
                          onClick={() => valdrisProject && openProjectModal(valdrisProject)}
                        >
                          <img
                            src={activeValdrisArt.src}
                            alt={activeValdrisArt.caption ? activeValdrisArt.caption[language] : 'Valdris Chronicle'}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        {activeValdrisArt.caption && (
                          <p className="text-xs text-slate-200 font-medium leading-snug">
                            {activeValdrisArt.caption[language] || activeValdrisArt.caption.en}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-5 gap-1.5 pt-1">
                      {valdrisGallery.map((art, idx) => (
                        <button
                          key={art.src}
                          type="button"
                          onClick={() => setSelectedValdrisArtIndex(idx)}
                          className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all bg-slate-950 ${
                            selectedValdrisArtIndex === idx
                              ? 'border-amber-400 ring-2 ring-amber-400/40 scale-105'
                              : 'border-slate-700/80 opacity-75 hover:opacity-100'
                          }`}
                          title={art.caption ? art.caption[language] : `Art ${idx + 1}`}
                        >
                          <img src={art.src} alt="" className="w-full h-full object-cover object-top" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Three Master GDD Pillars */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-amber-900/40">
                <div className="rounded-xl bg-slate-950/75 border border-amber-500/25 p-4 space-y-2">
                  <h4 className="text-xs sm:text-sm font-bold text-amber-300">
                    {isEn ? '1. Oath & Wanderer Modes · 5 Acts' : '1. Modos Oath & Wanderer · 5 Actos'}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {isEn
                      ? 'From Act I: The Landfall through Act III: The Siege and Act IV: The Black Bell (permanent death, Catacombs seal, Ash Herald Tier IV) to Act V Throne Hall Sudden Death—crowning Oath squads as King, Captain, Colonel & Sergeant or 1 Wanderer victor.'
                      : 'Desde el Acto I (The Landfall) hasta el Acto IV (Black Bell: fin de respawns y sello de catacumbas) y el Acto V en el Salón del Trono—coronando al equipo ganador en Oath Mode (King, Captain, Colonel, Sergeant) o a 1 sobreviviente en Wanderer.'}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-950/75 border border-orange-500/25 p-4 space-y-2">
                  <h4 className="text-xs sm:text-sm font-bold text-orange-300">
                    {isEn ? '2. Decoupled Mastery & Zero P2W' : '2. Maestría Desacoplada & Cero P2W'}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {isEn
                      ? '3 separate axes (Attack Type, Defense Level, Standalone Weapon Mastery) plus 8 magic-scaled Ether Seals. All 90 launch skins swap visual meshes & Niagara VFX only—canonical hitboxes, 1.60x Riposte parry frames, and MM_Index lobbies stay strictly fair.'
                      : '3 ejes independientes (Attack Type, Defense Level y Weapon Mastery) y 8 Sellos de Éter. Las 90 skins solo cambian mallas/Niagara mientras hitboxes, ventanas de Parry/Riposte (1.60x) y el matchmaking MM_Index garantizan Cero Pay-to-Win.'}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-950/75 border border-purple-500/25 p-4 space-y-2">
                  <h4 className="text-xs sm:text-sm font-bold text-purple-300">
                    {isEn ? '3. 4 Biomes, 4-Season Storms & UE5' : '3. 4 Biomas, Clima Estacional & UE5'}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {isEn
                      ? 'The Citadel, Catacombs of the Nameless King, Miasma Marshes, and Forest of Spires shift across 3-month storms (Toxic Miasma, Glacial Ice, Scorching Heat) with zero map geometry rebuilds, backed by 50–80m Replication Graph and anti-ESP occlusion culling.'
                      : 'Ciudadela, Catacumbas del Rey Sin Nombre, Pantanos Miasma y Bosque de Agujas rotan entre tormentas de 3 meses (Gas Miasma, Tormenta Glacial y Ola de Calor) sin reconstruir geometría, sobre UE5 Replication Graph (50–80m) y anti-ESP.'}
                  </p>
                </div>
              </div>
            </div>

            {/* DIMPZ GAMES STUDIO LINEUP: Conveyor Realms · Fish Feeder 3D · Goblins Castle */}
            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  <Gamepad2 className="w-5 h-5 text-cyan-400" />
                  <span>
                    {isEn
                      ? 'Dimpz Games Titles: Playable 3D WebGL & Unreal Engine Lineup'
                      : 'Catálogo Dimpz Games: Títulos WebGL Jugables & Prototipos Unreal Engine'}
                  </span>
                </h3>
                <span className="text-xs text-slate-400 font-mono">
                  Conveyor Realms · Fish Feeder 3D · Goblins Castle
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* 1. Conveyor Realms */}
                <div className="rounded-2xl bg-slate-900/90 border border-cyan-500/35 overflow-hidden flex flex-col justify-between shadow-xl hover:border-cyan-400 transition-all">
                  <div>
                    <div className="relative aspect-video bg-slate-950">
                      <video
                        src="/assets/videos/conveyor-realms-gameplay.mp4"
                        poster={realGameScreenshot}
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls
                        preload="metadata"
                        className="w-full h-full object-contain bg-slate-950"
                      />
                      <span className="absolute top-2.5 left-2.5 text-[10px] font-mono font-bold bg-cyan-500 text-slate-950 px-2 py-0.5 rounded shadow pointer-events-none">
                        Three.js · WebGL
                      </span>
                    </div>
                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-base font-black text-white">Conveyor Realms</h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-emerald-300">
                          {isEn ? 'Playable Live' : 'Jugable'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {isEn
                          ? '3D spatial puzzle-action engine with autonomous perimeter runners, orthogonal conveyor tracks, 3-tier tactical wildcards, 9 procedural WebGL biomes, 5-heart regeneration economy, and Supabase cloud leaderboards.'
                          : 'Motor 3D de puzzle-acción con runners autónomos, pistas ortogonales, comodines de 3 tiers, 9 biomas procedurales WebGL, economía de 5 corazones y rankings globales en Supabase.'}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-2 flex items-center gap-2 border-t border-slate-800/80">
                    {onSwitchToGame && (
                      <button
                        type="button"
                        onClick={onSwitchToGame}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-black text-xs transition-all cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-slate-950" />
                        <span>{isEn ? 'Play Now' : 'Jugar'}</span>
                      </button>
                    )}
                    {conveyorProject && (
                      <button
                        type="button"
                        onClick={() => openProjectModal(conveyorProject)}
                        className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 cursor-pointer"
                      >
                        {isEn ? 'Specs' : 'Ficha'}
                      </button>
                    )}
                  </div>
                </div>

                {/* 2. Fish Feeder 3D */}
                <div className="rounded-2xl bg-slate-900/90 border border-teal-500/35 overflow-hidden flex flex-col justify-between shadow-xl hover:border-teal-400 transition-all">
                  <div>
                    <div className="relative aspect-video bg-slate-950">
                      <video
                        src="/assets/videos/fish-feeder-gameplay.mp4"
                        poster="/assets/worlds/coral_cove.jpg"
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls
                        preload="metadata"
                        className="w-full h-full object-contain bg-slate-950"
                      />
                      <span className="absolute top-2.5 left-2.5 text-[10px] font-mono font-bold bg-teal-400 text-slate-950 px-2 py-0.5 rounded shadow pointer-events-none">
                        Coral Cove · Fauna 3D
                      </span>
                    </div>
                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-base font-black text-white">Fish Feeder 3D</h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-400/40 text-cyan-200">
                          {isEn ? 'Playable Live' : 'Jugable'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {isEn
                          ? 'Marine 3D edition featuring 8 procedurally sculpted swimming fish species, 3-layer iridescent pearl bubble shields, chain bombs, ocean power-ups, and Web Audio underwater sound synthesis.'
                          : 'Edición marina 3D con 8 especies de peces procedurales animadas por nado sinusoidal, perlas iridiscentes con escudos de 3 capas, comodines oceánicos y síntesis de audio submarina.'}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-2 flex items-center gap-2 border-t border-slate-800/80">
                    {onSwitchToFishFeeder && (
                      <button
                        type="button"
                        onClick={onSwitchToFishFeeder}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-teal-400 to-cyan-400 hover:from-teal-300 hover:to-cyan-300 text-slate-950 font-black text-xs transition-all cursor-pointer"
                      >
                        <Fish className="w-3.5 h-3.5 text-slate-950" />
                        <span>{isEn ? 'Play Now' : 'Jugar'}</span>
                      </button>
                    )}
                    {fishProject && (
                      <button
                        type="button"
                        onClick={() => openProjectModal(fishProject)}
                        className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 cursor-pointer"
                      >
                        {isEn ? 'Specs' : 'Ficha'}
                      </button>
                    )}
                  </div>
                </div>

                {/* 3. Goblins Castle */}
                <div className="rounded-2xl bg-slate-900/90 border border-indigo-500/35 overflow-hidden flex flex-col justify-between shadow-xl hover:border-indigo-400 transition-all">
                  <div>
                    <div className="relative aspect-video bg-slate-950">
                      <video
                        src="/portfolio_assets/goblins-castle-topdown-prototype.mp4"
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls
                        preload="metadata"
                        className="w-full h-full object-contain bg-slate-950"
                      />
                      <span className="absolute top-2.5 left-2.5 text-[10px] font-mono font-bold bg-indigo-400 text-slate-950 px-2 py-0.5 rounded shadow pointer-events-none">
                        UE · Action-RPG Dungeon
                      </span>
                    </div>
                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-base font-black text-white">Goblins Castle</h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-400/40 text-indigo-200 font-mono">
                          UE Action-RPG · 2022
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {isEn
                          ? 'Dark medieval third-person Action-RPG in Unreal Engine featuring sword-wielding combat inside torchlit stone dungeon halls, live Health/Mana HUD bars, XP leveling progression, and enemy wave objectives.'
                          : 'RPG de acción dark medieval en tercera persona en Unreal Engine con combate a espada por corredores con antorchas, barras HUD de Salud/Maná, subida de nivel por experiencia y oleadas de enemigos.'}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-2 flex items-center gap-2 border-t border-slate-800/80">
                    {goblinsProject && (
                      <button
                        type="button"
                        onClick={() => openProjectModal(goblinsProject)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-black text-xs transition-all cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-slate-950" />
                        <span>{isEn ? 'Watch & Inspect Specs' : 'Ver Captura & Ficha'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })()}

      {/* Category Filter Controls */}
      <div className="flex items-center justify-between flex-wrap gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 text-xs">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all shrink-0 ${
                  active
                    ? 'bg-sky-500 text-slate-950 shadow-md font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800 bg-slate-900 border border-slate-800'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-slate-950' : 'text-sky-400'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-xs text-slate-400 font-medium">
          {isEn ? (
            <>Showing <strong className="text-white">{filteredProjects.length}</strong> project showcases</>
          ) : (
            <>Mostrando <strong className="text-white">{filteredProjects.length}</strong> proyectos</>
          )}
        </span>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => {
          const title = project.title[language] || project.title.en;
          const subtitle = project.subtitle[language] || project.subtitle.en;
          const categoryLabel = project.categoryLabel[language] || project.categoryLabel.en;
          const description = project.description[language] || project.description.en;

          const isAaa = project.workClassification === 'aaa-studio';
          const isPersonalRnd = project.workClassification === 'personal-rnd';
          const isEnterprise = project.workClassification === 'enterprise-client';
          const isProprietary = project.workClassification === 'proprietary-platform';

          const badgeLabel = isAaa
            ? (isEn ? 'AAA Studio (NDA)' : 'Estudio AAA (NDA)')
            : isPersonalRnd
            ? (isEn ? 'Personal R&D' : 'I+D Personal')
            : isProprietary
            ? (isEn ? 'Proprietary Platform' : 'Plataforma Propia')
            : (isEn ? 'Enterprise (NDA)' : 'Corporativo (NDA)');

          const mediaBadgeText = project.youtubeId
            ? isPersonalRnd
              ? (isEn ? 'AI Video Production (YouTube)' : 'Video IA (YouTube)')
              : (isEn ? 'Official Gameplay Broadcast' : 'Transmisión Oficial AAA')
            : isProprietary
            ? (isEn ? 'Live Production SaaS' : 'Producción en Vivo (SaaS)')
            : project.mediaSrc
            ? (isEn ? "Isaac's Screen Recording" : 'Grabación de Pantalla (Isaac)')
            : (isEn ? 'Project Showcase' : 'Muestra del Proyecto');

          return (
            <div
              key={project.id}
              className="group bg-slate-900/95 rounded-2xl border border-slate-800 hover:border-sky-500/70 shadow-lg hover:shadow-sky-950/30 transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Project Media Preview Area */}
              <div className="relative aspect-video bg-slate-950 flex items-center justify-center overflow-hidden">
                {project.mediaType === 'video' && (project.mediaSrc || project.youtubeId) ? (
                  <div
                    className="w-full h-full relative cursor-pointer bg-slate-950"
                    onClick={() => openProjectModal(project)}
                  >
                    {project.mediaSrc && !videoErrors[project.id] ? (
                      <video
                        src={encodeURI(project.mediaSrc)}
                        autoPlay
                        muted
                        playsInline
                        loop
                        preload="metadata"
                        onError={() => setVideoErrors((prev) => ({ ...prev, [project.id]: true }))}
                        className="w-full h-full object-contain bg-slate-950 opacity-90 group-hover:opacity-100 transition-opacity"
                      />
                    ) : project.youtubeId ? (
                      <div className="w-full h-full relative overflow-hidden">
                        <img
                          src={project.thumbnailSrc || `https://img.youtube.com/vi/${project.youtubeId}/hqdefault.jpg`}
                          alt={title}
                          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
                          onError={(e) => {
                            if (project.youtubeId && !e.currentTarget.src.includes('hqdefault')) {
                              e.currentTarget.src = `https://img.youtube.com/vi/${project.youtubeId}/hqdefault.jpg`;
                            }
                          }}
                        />
                      </div>
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col items-center justify-center p-4 text-center">
                        <div className="w-11 h-11 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-400 mb-2">
                          <Film className="w-5 h-5" />
                        </div>
                        <span className="text-white text-xs font-bold line-clamp-1">{title}</span>
                        <span className="text-sky-300 text-[10px] font-mono mt-0.5 line-clamp-1">
                          {project.mediaSrc ? project.mediaSrc.split('/').pop() : project.engine}
                        </span>
                      </div>
                    )}

                    {/* Classification overlay pill */}
                    <div
                      className={`absolute top-2.5 left-3 z-10 flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider shadow ${
                        isAaa
                          ? 'bg-amber-500 text-slate-950'
                          : isPersonalRnd
                          ? 'bg-sky-500 text-slate-950'
                          : isProprietary
                          ? 'bg-cyan-400 text-slate-950'
                          : 'bg-emerald-500 text-slate-950'
                      }`}
                    >
                      {isAaa && <Trophy className="w-3 h-3" />}
                      {isPersonalRnd && <Monitor className="w-3 h-3" />}
                      {isProprietary && <Globe className="w-3 h-3" />}
                      {isEnterprise && <Building2 className="w-3 h-3" />}
                      <span>{mediaBadgeText}</span>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-12 h-12 rounded-full bg-sky-600/90 text-white flex items-center justify-center shadow-lg group-hover:bg-sky-500 group-hover:scale-110 transition-all">
                        <Play className="w-5 h-5 ml-0.5" />
                      </div>
                    </div>
                    <span className="absolute bottom-2.5 left-3 text-[11px] font-medium text-white/90 bg-slate-900/80 px-2 py-0.5 rounded backdrop-blur-xs flex items-center gap-1 pointer-events-none">
                      <Film className="w-3 h-3 text-sky-400" />
                      <span>
                        {project.youtubeId
                          ? isPersonalRnd
                            ? (isEn ? 'Watch AI Video on YouTube' : 'Ver Video IA en YouTube')
                            : (isEn ? 'Watch Official Video' : 'Ver Transmisión Oficial')
                          : (isEn ? 'Watch Screen Recording' : 'Ver Grabación de Pantalla')}
                      </span>
                    </span>
                  </div>
                ) : project.mediaType === 'image' && project.mediaSrc ? (
                  <div
                    className="w-full h-full relative cursor-pointer group-hover:scale-105 transition-transform duration-500 bg-slate-950 flex items-center justify-center overflow-hidden"
                    onClick={() => openProjectModal(project)}
                  >
                    <img
                      src={project.mediaSrc}
                      alt={title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className={`absolute top-2.5 left-3 z-10 flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider shadow ${
                        isProprietary
                          ? 'bg-cyan-400 text-slate-950'
                          : isEnterprise
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-pink-500 text-slate-950'
                      }`}
                    >
                      {isProprietary || isEnterprise ? <Globe className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                      <span>
                        {isProprietary
                          ? isEn
                            ? 'Live Production SaaS'
                            : 'Plataforma en Vivo (SaaS)'
                          : isEnterprise
                          ? isEn
                            ? 'Live Platform UI'
                            : 'Interfaz en Vivo'
                          : isEn
                          ? 'Visual Art'
                          : 'Arte Visual'}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute bottom-2.5 left-3 text-[11px] font-medium text-white/90 bg-slate-900/80 px-2 py-0.5 rounded backdrop-blur-xs flex items-center gap-1 pointer-events-none">
                      <ExternalLink className="w-3 h-3 text-sky-400" />
                      <span>{isEn ? 'View Platform Showcase' : 'Ver Interfaz & Detalles'}</span>
                    </span>
                  </div>
                ) : (
                  <div
                    className="w-full h-full relative flex flex-col items-center justify-center p-6 text-center cursor-pointer bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900"
                    onClick={() => openProjectModal(project)}
                  >
                    {isAaa ? (
                      <Trophy className="w-12 h-12 text-amber-400 mb-2 animate-bounce" />
                    ) : (
                      <Globe className="w-12 h-12 text-sky-400 mb-2" />
                    )}
                    <h3 className="text-white font-bold text-sm">{title}</h3>
                    <p className="text-xs text-slate-300 mt-1">{project.engine}</p>
                    <span className="mt-3 text-[11px] font-semibold text-sky-300 underline decoration-sky-400">
                      {isEn ? 'Explore Details & Verification' : 'Explorar Detalles y Créditos'}
                    </span>
                  </div>
                )}

                {/* Engine Badge on top-right */}
                <div className="absolute top-2.5 right-2.5 z-10">
                  <span className="text-[10px] font-bold text-white bg-slate-900/90 backdrop-blur-xs px-2 py-1 rounded-md border border-slate-700/80">
                    {project.engine}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-sky-400">{categoryLabel}</span>
                      <span className="text-slate-600">•</span>
                      <span
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          isAaa
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            : isPersonalRnd
                            ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                            : isProprietary
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        }`}
                      >
                        {isAaa && <ShieldCheck className="w-2.5 h-2.5" />}
                        {isPersonalRnd && <Monitor className="w-2.5 h-2.5" />}
                        {isProprietary && <Globe className="w-2.5 h-2.5" />}
                        {isEnterprise && <Building2 className="w-2.5 h-2.5" />}
                        <span>{badgeLabel}</span>
                      </span>
                    </div>
                    <span className="font-mono text-slate-400">{project.year}</span>
                  </div>

                  <h3
                    onClick={() => openProjectModal(project)}
                    className="text-base font-bold text-white group-hover:text-sky-400 transition-colors cursor-pointer leading-snug"
                  >
                    {title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {description}
                  </p>

                  {project.mediaNote && (
                    <p className="text-[11px] text-slate-400 italic border-l-2 pl-2 border-slate-700 leading-normal line-clamp-3">
                      {project.mediaNote[language] || project.mediaNote.en}
                    </p>
                  )}
                </div>

                {/* Tech Stack Pills */}
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-slate-800 text-slate-200 border border-slate-700/70 font-medium px-2 py-0.5 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="text-[10px] text-slate-400 font-medium px-1">
                        +{project.techStack.length - 4} {isEn ? 'more' : 'más'}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      className="text-xs font-bold text-sky-400 hover:text-sky-300 flex items-center gap-1 transition-colors"
                    >
                      <span>{isEn ? 'View Showcase' : 'Ver Detalles'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>

                    {project.externalUrl && (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
                      >
                        <span>{isEn ? 'External' : 'Enlace'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Callout to CV and About Me */}
      <section className="bg-slate-900/95 rounded-2xl border border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1 text-center md:text-left">
          <h2 className="text-lg sm:text-xl font-bold text-white">
            {isEn
              ? 'Need the comprehensive Curriculum Vitae or Personal Bio?'
              : '¿Deseas ver el Currículum Vitae completo o la historia personal?'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            {isEn
              ? "Explore Isaac's detailed experience timeline, education, 2-page print-ready PDF export, or read his story and passions in the About Me section."
              : 'Explora la trayectoria profesional detallada, educación, exportación a PDF de 2 páginas o conoce sus motivaciones y pasiones en la sección Sobre Mí.'}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onSwitchToCv}
            className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs shadow-md transition-all hover:scale-105"
          >
            {isEn ? 'Go to CV / Resume' : 'Ver Currículum Vitae'}
          </button>
          <button
            type="button"
            onClick={onSwitchToAbout}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-xs shadow-md transition-all hover:scale-105"
          >
            {isEn ? 'Read About Me' : 'Leer Sobre Mí'}
          </button>
        </div>
      </section>

      {/* Media Detail Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 text-slate-100 w-full max-w-4xl max-h-[92vh] rounded-2xl shadow-2xl border border-slate-700/80 flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="px-5 py-4 bg-slate-950 text-white flex items-start justify-between gap-4 border-b border-slate-800">
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-semibold text-sky-300 bg-sky-950/80 border border-sky-800 px-2 py-0.5 rounded">
                    {activeModalProject.engine}
                  </span>
                  <span
                    className={`text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded flex items-center gap-1 ${
                      activeModalProject.workClassification === 'aaa-studio'
                        ? 'bg-amber-500 text-slate-950'
                        : activeModalProject.workClassification === 'personal-rnd'
                        ? 'bg-sky-500 text-slate-950'
                        : activeModalProject.workClassification === 'proprietary-platform'
                        ? 'bg-cyan-400 text-slate-950'
                        : 'bg-emerald-500 text-slate-950'
                    }`}
                  >
                    {activeModalProject.workClassification === 'aaa-studio' && <Trophy className="w-3 h-3" />}
                    {activeModalProject.workClassification === 'personal-rnd' && <Monitor className="w-3 h-3" />}
                    {activeModalProject.workClassification === 'proprietary-platform' && <Globe className="w-3 h-3" />}
                    {activeModalProject.workClassification === 'enterprise-client' && <Building2 className="w-3 h-3" />}
                    <span>
                      {activeModalProject.workClassification === 'aaa-studio'
                        ? (isEn ? 'AAA Studio Work (NDA)' : 'Estudio AAA (NDA)')
                        : activeModalProject.workClassification === 'personal-rnd'
                        ? (isEn ? 'Personal R&D' : 'I+D Personal')
                        : activeModalProject.workClassification === 'proprietary-platform'
                        ? (isEn ? 'Completed Project' : 'Proyecto Terminado')
                        : (isEn ? 'Enterprise Client (NDA)' : 'Corporativo (NDA)')}
                    </span>
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">
                    {activeModalProject.year}
                  </span>
                </div>
                <h3 className="font-black text-base sm:text-lg text-white leading-snug">
                  {activeModalProject.title[language] || activeModalProject.title.en}
                </h3>
                {activeModalProject.subtitle && (
                  <p className="text-xs text-slate-300 leading-snug">
                    {activeModalProject.subtitle[language] || activeModalProject.subtitle.en}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
                aria-label={isEn ? 'Close modal' : 'Cerrar modal'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
              {/* Media Attribution & NDA Disclosure Note */}
              {activeModalProject.mediaNote && (
                <div
                  className={`p-3.5 sm:p-4 rounded-xl border flex items-start gap-3 text-xs leading-relaxed ${
                    activeModalProject.workClassification === 'aaa-studio'
                      ? 'bg-amber-950/40 border-amber-500/35 text-amber-100'
                      : activeModalProject.workClassification === 'personal-rnd'
                      ? 'bg-sky-950/40 border-sky-500/35 text-sky-100'
                      : activeModalProject.workClassification === 'proprietary-platform'
                      ? 'bg-cyan-950/40 border-cyan-500/35 text-cyan-100'
                      : 'bg-emerald-950/40 border-emerald-500/35 text-emerald-100'
                  }`}
                >
                  <div
                    className={`p-1.5 rounded-lg shrink-0 ${
                      activeModalProject.workClassification === 'aaa-studio'
                        ? 'bg-amber-500 text-slate-950'
                        : activeModalProject.workClassification === 'personal-rnd'
                        ? 'bg-sky-500 text-slate-950'
                        : activeModalProject.workClassification === 'proprietary-platform'
                        ? 'bg-cyan-400 text-slate-950'
                        : 'bg-emerald-500 text-slate-950'
                    }`}
                  >
                    {activeModalProject.workClassification === 'aaa-studio' && <ShieldCheck className="w-4 h-4" />}
                    {activeModalProject.workClassification === 'personal-rnd' && <Monitor className="w-4 h-4" />}
                    {activeModalProject.workClassification === 'proprietary-platform' && <Globe className="w-4 h-4" />}
                    {activeModalProject.workClassification === 'enterprise-client' && <Building2 className="w-4 h-4" />}
                  </div>
                  <div className="space-y-0.5">
                    <span className="font-bold text-white block">
                      {activeModalProject.workClassification === 'aaa-studio'
                        ? (isEn ? 'Studio NDA & Official Verification Disclosure' : 'Aviso de Confidencialidad (NDA) de Estudio y Verificación')
                        : activeModalProject.workClassification === 'personal-rnd'
                        ? (isEn ? "Isaac Gómez's Personal Workstation Screen Recording" : 'Grabación de Pantalla de I+D Personal de Isaac Gómez')
                        : activeModalProject.workClassification === 'proprietary-platform'
                        ? (isEn ? 'Completed Showcase Project (Direct Production Capture)' : 'Proyecto Terminado (Captura Directa de Plataforma)')
                        : (isEn ? 'Enterprise Client Confidentiality Notice' : 'Aviso de Confidencialidad de Cliente Corporativo')}
                    </span>
                    <p className="text-slate-300">
                      {activeModalProject.mediaNote[language] || activeModalProject.mediaNote.en}
                    </p>
                  </div>
                </div>
              )}

              {/* Media Player / Viewer */}
              {activeModalProject.mediaType === 'video' && (activeModalProject.mediaSrc || activeModalProject.youtubeId) ? (
                <div className="space-y-2">
                  <div className="w-full bg-slate-950 rounded-xl overflow-hidden shadow-inner aspect-video relative group flex items-center justify-center border border-slate-800">
                    {activeModalProject.youtubeId ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${activeModalProject.youtubeId}?autoplay=1&rel=0`}
                        title={activeModalProject.title[language] || activeModalProject.title.en}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : activeModalProject.mediaSrc && !modalVideoError ? (
                      <video
                        key={activeModalProject.mediaSrc}
                        src={encodeURI(activeModalProject.mediaSrc)}
                        controls
                        autoPlay
                        muted
                        playsInline
                        preload="auto"
                        onError={() => setModalVideoError(true)}
                        className="w-full h-full object-contain bg-slate-950"
                      >
                        <source src={encodeURI(activeModalProject.mediaSrc)} type="video/mp4" />
                        {isEn
                          ? 'Your browser does not support HTML5 video streaming.'
                          : 'Tu navegador no soporta reproducción de video HTML5.'}
                      </video>
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 flex flex-col items-center justify-center p-6 text-center space-y-3">
                        <div className="w-14 h-14 rounded-2xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-400 shadow-lg">
                          <Film className="w-7 h-7" />
                        </div>
                        <div>
                          <h4 className="text-white font-bold text-base">
                            {activeModalProject.title[language] || activeModalProject.title.en}
                          </h4>
                          <p className="text-sky-300 text-xs font-mono mt-1">
                            {activeModalProject.mediaSrc?.split('/').pop()}
                          </p>
                        </div>
                        <p className="text-slate-300 text-xs max-w-md">
                          {isEn
                            ? 'Video clip indexed in Isaac Gómez Estrada portfolio archive. View direct media recordings, project files, and uncompressed footage in Google Drive.'
                            : 'Clip de video catalogado en el portafolio de Isaac Gómez Estrada. Puedes ver el archivo multimedia, grabaciones originales y proyectos completos en Google Drive.'}
                        </p>
                        <a
                          href={activeModalProject.externalUrl || 'https://drive.google.com/drive/folders/1LKf87mfVzE8CNmOU7AsXl2hRKJkLWtZN?usp=sharing'}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs shadow-md transition-all hover:scale-105"
                        >
                          <FolderOpen className="w-4 h-4" />
                          <span>{isEn ? 'Open Project in Google Drive' : 'Abrir Proyecto en Google Drive'}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-slate-400 px-1">
                    <span className="flex items-center gap-1.5">
                      <Film className="w-3.5 h-3.5 text-sky-400" />
                      <span>
                        {activeModalProject.youtubeId
                          ? activeModalProject.workClassification === 'personal-rnd'
                            ? isEn
                              ? 'Personal AI video production created with Gemini & Runway from author-supplied scripts, data, and picks.'
                              : 'Producción personal de video con IA creada con Gemini y Runway a partir de guiones, datos y picks propios.'
                            : isEn
                            ? 'Official broadcast presentation & gameplay stream (shipped title credits on MobyGames).'
                            : 'Transmisión oficial de jugabilidad y presentación broadcast (créditos lanzados en MobyGames).'
                          : isEn
                          ? "Isaac's personal screen recording (MP4). Toggle unmute in player controls for audio."
                          : 'Grabación de pantalla personal de Isaac (MP4). Activa el sonido en la barra de control.'}
                      </span>
                    </span>
                    {activeModalProject.youtubeId ? (
                      <a
                        href={`https://www.youtube.com/watch?v=${activeModalProject.youtubeId}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-red-400 hover:text-red-300 font-bold inline-flex items-center gap-1 underline underline-offset-2"
                      >
                        <span>{isEn ? 'Watch on YouTube' : 'Ver en YouTube'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : activeModalProject.mediaSrc ? (
                      <a
                        href={encodeURI(activeModalProject.mediaSrc)}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sky-400 hover:text-sky-300 font-medium inline-flex items-center gap-1 underline underline-offset-2"
                      >
                        <span>{isEn ? 'Open video directly' : 'Abrir video directamente'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : activeModalProject.mediaType === 'image' ? (
                <div className="w-full bg-slate-950 rounded-xl overflow-hidden flex flex-col items-center justify-center p-3 sm:p-5 space-y-4 border border-slate-800">
                  {activeModalProject.id === 'concept-artworks' ? (
                    <>
                      <img
                        src={`/portfolio_assets/concept-artwork-${selectedArtIndex + 1}.png`}
                        alt={`${activeModalProject.title[language] || activeModalProject.title.en} ${selectedArtIndex + 1}`}
                        className="max-h-[520px] w-auto max-w-full object-contain rounded-lg shadow-xl"
                      />
                      <div className="flex items-center gap-2 pt-2">
                        {[0, 1, 2].map((idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setSelectedArtIndex(idx)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
                              selectedArtIndex === idx
                                ? 'bg-sky-500 text-slate-950 shadow-md'
                                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                            }`}
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{isEn ? `Artwork #${idx + 1}` : `Ilustración #${idx + 1}`}</span>
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="w-full flex flex-col items-center space-y-2">
                      <div className="w-full rounded-lg overflow-hidden border border-slate-800 shadow-2xl bg-slate-900">
                        <img
                          src={activeModalProject.mediaSrc || activeModalProject.thumbnailSrc}
                          alt={activeModalProject.title[language] || activeModalProject.title.en}
                          className="w-full h-auto max-h-[560px] object-contain mx-auto"
                        />
                      </div>
                      <div className="w-full flex items-center justify-between text-xs text-slate-400 px-1 pt-1">
                        <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                          <Globe className="w-3.5 h-3.5" />
                          <span>{isEn ? 'Production Telematics UI Interface' : 'Interfaz de Producción en Vivo'}</span>
                        </span>
                        {activeModalProject.externalUrl && (
                          <a
                            href={activeModalProject.externalUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-sky-400 hover:text-sky-300 font-semibold inline-flex items-center gap-1 underline underline-offset-2"
                          >
                            <span>{isEn ? 'Launch Platform Live' : 'Abrir Plataforma en Vivo'}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : null}

              {/* Gallery Images Strip */}
              {activeModalProject.galleryImages && activeModalProject.galleryImages.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 flex items-center gap-2">
                    <Monitor className="w-4 h-4 text-sky-400" />
                    <span>{isEn ? 'Production Workstation & Setup Visuals' : 'Capturas y Estación de Trabajo en Vivo'}</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeModalProject.galleryImages.map((img, i) => (
                      <div key={i} className="group/gal relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-sm flex flex-col">
                        <img
                          src={img.src}
                          alt={`Gallery ${i + 1}`}
                          className="w-full h-64 object-contain bg-slate-950 group-hover/gal:scale-[1.02] transition-transform duration-300"
                        />
                        {img.caption && (
                          <div className="p-3 bg-slate-950 text-slate-300 text-xs leading-relaxed border-t border-slate-800">
                            {img.caption[language] || img.caption.en}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Description & Specs */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400">
                    {isEn ? 'Project Overview' : 'Descripción del Proyecto'}
                  </h4>
                  <p className="text-sm text-slate-200 leading-relaxed mt-1">
                    {activeModalProject.description[language] || activeModalProject.description.en}
                  </p>
                </div>

                {/* Highlights */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400">
                    {isEn ? 'Technical Highlights' : 'Puntos Técnicos Destacados'}
                  </h4>
                  <ul className="mt-2 space-y-2 text-xs text-slate-300 leading-relaxed">
                    {(activeModalProject.highlights[language] || activeModalProject.highlights.en).map((h, i) => {
                      const colonIdx = h.indexOf(':');
                      const hasPrefix = colonIdx > 0 && colonIdx < 60;
                      return (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>
                            {hasPrefix ? (
                              <>
                                <strong className="font-semibold text-white">{h.slice(0, colonIdx + 1)}</strong>
                                {h.slice(colonIdx + 1)}
                              </>
                            ) : (
                              h
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400">
                    {isEn ? 'Tech Stack & Tools' : 'Stack Tecnológico y Herramientas'}
                  </h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {activeModalProject.techStack.map((t, i) => (
                      <span
                        key={i}
                        className="text-xs font-semibold bg-slate-800 text-slate-200 px-2.5 py-1 rounded-md border border-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* External Action Links */}
                <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    {(activeModalProject.id === 'tile-absorber-3d' || activeModalProject.id === 'fish-feeder-3d') && onSwitchToGame && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveModalProject(null);
                          onSwitchToGame();
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-black text-xs shadow-md transition-all hover:scale-105"
                      >
                        <Gamepad2 className="w-3.5 h-3.5" />
                        <span>{isEn ? 'Play Conveyor Realms' : 'Jugar Conveyor Realms'}</span>
                      </button>
                    )}
                    {(activeModalProject.id === 'tile-absorber-3d' || activeModalProject.id === 'fish-feeder-3d') && onSwitchToFishFeeder && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveModalProject(null);
                          onSwitchToFishFeeder();
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs shadow-md transition-all hover:scale-105"
                      >
                        <Fish className="w-3.5 h-3.5" />
                        <span>{isEn ? '🐟 Play Fish Feeder' : '🐟 Jugar Fish Feeder'}</span>
                      </button>
                    )}
                    {activeModalProject.externalUrl && (
                      <a
                        href={activeModalProject.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs shadow-sm transition-all"
                      >
                        <span>
                          {activeModalProject.externalLabel
                            ? activeModalProject.externalLabel[language] || activeModalProject.externalLabel.en
                            : isEn
                            ? 'Open Link'
                            : 'Abrir Enlace'}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {activeModalProject.channelUrl && (
                      <a
                        href={activeModalProject.channelUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-sm transition-all"
                      >
                        <Film className="w-3.5 h-3.5" />
                        <span>
                          {activeModalProject.channelLabel
                            ? activeModalProject.channelLabel[language] || activeModalProject.channelLabel.en
                            : isEn
                            ? 'Open YouTube Channel'
                            : 'Abrir Canal de YouTube'}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href="https://github.com/Orb-lite/Portafolio.git"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-all"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>{isEn ? 'Portfolio Repo' : 'Repositorio Portafolio'}</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveModalProject(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                  >
                    {isEn ? 'Close' : 'Cerrar'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
