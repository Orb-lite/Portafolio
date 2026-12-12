import React, { useState } from 'react';
import {
  Gamepad2,
  Trophy,
  Flame,
  Film,
  Compass,
  GraduationCap,
  MapPin,
  Clock,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Github,
  FolderOpen,
  Globe,
  Heart,
  CheckCircle2,
  Layers,
  Car,
  Activity,
  Clapperboard,
  Tv,
} from 'lucide-react';

interface AboutMeViewProps {
  language?: 'es' | 'en';
  onSwitchToPortfolio: () => void;
  onSwitchToCv: () => void;
}

export function AboutMeView({ language = 'es', onSwitchToPortfolio, onSwitchToCv }: AboutMeViewProps) {
  const isEn = language === 'en';
  const [selectedPassion, setSelectedPassion] = useState<'all' | 'sports' | 'cars' | 'action' | 'games'>('all');

  const passionsData = [
    {
      id: 'games',
      title: isEn ? 'Video Games' : 'Videojuegos',
      icon: Gamepad2,
      tagline: isEn
        ? 'The Ultimate Creative Canvas & Interactive Worlds'
        : 'El Lienzo Creativo Definitivo & Mundos Interactivos',
      color: 'from-purple-500 to-indigo-600',
      badgeColor: 'bg-purple-500/20 text-purple-200 border-purple-500/40',
      description: isEn
        ? 'Video games represent the peak synthesis of technology, art, design, physics, and storytelling. For me, gaming is not just entertainment—it is an interactive medium where players exercise agency, solve complex puzzles, experience emotional resonance, and push digital hardware to its absolute limits.'
        : 'Los videojuegos representan la síntesis cumbre de tecnología, arte, diseño, física y narrativa. Para mí no son solo entretenimiento: son un medio interactivo donde los usuarios tienen agencia activa, resuelven problemas complejos, experimentan resonancia emocional y exigen el hardware gráfico al límite.',
      howItTranslates: isEn
        ? 'Translates into deep intuition for gameplay responsiveness, frame pacing (steady 60+ FPS), shader aesthetics, level design, and player feedback loops in Unreal Engine and Frostbite.'
        : 'Se traduce en una profunda intuición sobre respuesta inmediata de controles, estabilidad de cuadros (60+ FPS sólidos), estética de shaders, diseño de niveles y ciclos de retroalimentación visual en Unreal Engine y Frostbite.',
      keySkills: ['Unreal Engine 4 & 5', 'Frostbite Engine', 'Gameplay Blueprints & C++', '60 FPS Pacing', 'Interactive UI/UX'],
    },
    {
      id: 'sports',
      title: isEn ? 'Sports: Soccer, Football, Baseball & Basketball' : 'Deportes: Fútbol, Americano, Béisbol & Baloncesto',
      icon: Trophy,
      tagline: isEn
        ? 'Competitive Energy, Strategic Precision & Stadium Atmosphere'
        : 'Energía Competitiva, Precisión Estratégica & Atmósfera de Estadio',
      color: 'from-amber-500 to-orange-600',
      badgeColor: 'bg-amber-500/20 text-amber-200 border-amber-500/40',
      description: isEn
        ? 'I am deeply passionate about competitive athletics across major disciplines: Soccer (Fútbol), American Football, Baseball, and Basketball. I study team playbooks, athletic kinematic movements, match tension, dramatic momentum shifts, and the electric atmosphere of full stadiums.'
        : 'Soy un apasionado de los deportes competitivos de alto nivel: Fútbol, Fútbol Americano, Béisbol y Baloncesto. Analizo libros de jugadas, cinemática atlética, tensión competitiva en partidos cerrados, giros drásticos de momento y la electrizante vibra de un estadio lleno.',
      howItTranslates: isEn
        ? 'Directly fueled my work on world-class AAA sports titles (verified public credit on MobyGames for EA Sports College Football 25). Understanding the nuances of football reads, route trees, clock management, and scoreboard mechanics allowed me to build and test gameplay systems with genuine athletic authenticity.'
        : 'Impulsó directamente mi trabajo en producciones deportivas AAA de clase mundial (crédito público verificado en MobyGames para EA Sports College Football 25). Comprender lecturas tácticas, trayectorias de pase, manejo de reloj y lógicas de marcador me permitió desarrollar y validar sistemas con autenticidad atlética real.',
      keySkills: ['EA Sports College Football 25', 'MobyGames Credited', 'Athletic Kinematics', 'Scoreboard Logic', 'Game Clocks'],
    },
    {
      id: 'cars',
      title: isEn ? 'Automotive & Motorsports' : 'Automovilismo & Deporte Motor',
      icon: Car,
      tagline: isEn
        ? 'Mechanical Engineering, Speed & Racing Simulation'
        : 'Ingeniería Mecánica, Velocidad & Simulación de Carreras',
      color: 'from-red-500 to-rose-600',
      badgeColor: 'bg-red-500/20 text-red-200 border-red-500/40',
      description: isEn
        ? 'From high-performance sports cars and Formula racing to automotive design, aerodynamics, telemetry, and track physics. The visceral sensation of speed, precise tire grip limits, engine acoustic roar, and mechanical perfection has always fascinated me.'
        : 'Desde autos deportivos de altas prestaciones y competencias fórmula hasta diseño automotriz, aerodinámica, telemetría y física de pista. La sensación visceral de velocidad, límites de adherencia en neumáticos, rugido acústico y precisión mecánica siempre me han cautivado.',
      howItTranslates: isEn
        ? 'Connects directly to real-time vehicle simulations, fleet telematics systems, automotive Digital Twins for Fortune 500 manufacturing plants, and vehicle physics modeling in game engines.'
        : 'Conecta directamente con simulaciones vehiculares en tiempo real, sistemas SaaS de telemática vehicular, Gemelos Digitales automotrices para plantas de ensamblaje Fortune 500 y modelado de dinámicas vehiculares en motores de juego.',
      keySkills: ['Vehicle Telematics', 'Automotive Digital Twins', 'Physics Simulation', 'Torque & Gear Modeling'],
    },
    {
      id: 'action',
      title: isEn ? 'Action Movies & Cinematic Series' : 'Cine y Series de Acción',
      icon: Clapperboard,
      tagline: isEn
        ? 'High-Octane Staging, Dynamic Cameras & Visual Thrills'
        : 'Puesta en Escena de Alta Adrenalina, Cámaras Dinámicas & Emoción Visual',
      color: 'from-sky-500 to-blue-600',
      badgeColor: 'bg-sky-500/20 text-sky-200 border-sky-500/40',
      description: isEn
        ? 'A dedicated enthusiast of adrenaline-fueled action cinema, martial arts choreography, car chases, sci-fi epics, and serialized prestige action television. I closely analyze cinematography, camera composition, dramatic lighting, suspense builds, and dynamic visual effects.'
        : 'Entusiasta del cine de acción de alto octanaje, coreografías de combate, persecuciones automovilísticas, epopeyas de ciencia ficción y series de acción premium. Analizo detalladamente cinematografía, encuadres dinámicos de cámara, iluminación de dramatismo, construcción de suspenso y VFX.',
      howItTranslates: isEn
        ? 'Informs camera placement, cinematic sequencer tracks, volumetric OpenVDB lighting, particle impacts, and stylized visual pacing for interactive simulations and virtual scenes.'
        : 'Aporta bases sólidas para composición de cámaras, tracks de cinemática con Sequencer, iluminación volumétrica con OpenVDB, impactos de partículas y ritmo visual en simulaciones y escenas interactivas.',
      keySkills: ['Cinematic Sequencer', 'Dynamic Cameras', 'Volumetric VFX', 'Lighting & Color Grading', 'Staging'],
    },
  ];

  const filteredPassions =
    selectedPassion === 'all' ? passionsData : passionsData.filter((p) => p.id === selectedPassion);

  return (
    <div className="w-full flex flex-col space-y-10 animate-fade-in pb-16">
      {/* Hero Profile Header */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 md:p-12 border border-slate-800 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 -mb-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Heart className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>{isEn ? 'Passions, Story & Creative Philosophy' : 'Pasiones, Historia & Filosofía Creativa'}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            {isEn ? "Hi, I'm Isaac Gómez Estrada." : '¡Hola! Soy Isaac Gómez Estrada.'}
          </h1>

          <p className="text-lg sm:text-xl text-slate-200 leading-relaxed font-light">
            {isEn ? (
              <>
                I am <strong className="text-amber-400 font-semibold">32 years old</strong>, and since{' '}
                <strong className="text-sky-300 font-semibold">2018</strong> I have dedicated my career and life to the
                development of <span className="text-white font-medium underline decoration-sky-400 underline-offset-4">interactive virtual environments</span>,
                real-time 3D simulation, and game engineering.
              </>
            ) : (
              <>
                Tengo <strong className="text-amber-400 font-semibold">32 años de edad</strong>, y desde{' '}
                <strong className="text-sky-300 font-semibold">2018</strong> he dedicado mi carrera y vocación al
                desarrollo de <span className="text-white font-medium underline decoration-sky-400 underline-offset-4">entornos virtuales interactivos</span>,
                simulación 3D en tiempo real e ingeniería de videojuegos.
              </>
            )}
          </p>

          {/* Key Facts Pill Row */}
          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-sky-400" />
              <span>{isEn ? '32 Years Old · 8+ Years in Virtual Environments' : '32 Años de Edad · 8+ Años en Entornos Virtuales'}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/70 border border-emerald-800/80 text-emerald-300 font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isEn ? 'Available On-Site: Zapopan & Guadalajara, Mexico' : 'Disponible Presencial: Zapopan y Guadalajara, Jalisco'}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-950/70 border border-amber-800/80 text-amber-300 font-medium">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              <span>{isEn ? 'Shipped AAA Titles Credited on MobyGames' : 'Títulos AAA Lanzados Acreditados en MobyGames'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* The Core Manifesto: Why Game Development? */}
      <section className="bg-slate-900/95 rounded-2xl border border-slate-800 p-6 sm:p-8 md:p-10 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-sky-500 via-indigo-600 to-amber-500" />

        <div className="max-w-4xl space-y-5">
          <div className="flex items-center gap-2 text-xs font-bold text-sky-400 uppercase tracking-wider">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>{isEn ? 'My Core Manifesto' : 'Mi Manifiesto Principal'}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
            {isEn
              ? 'Why I Love Game Development & Virtual Environments'
              : '¿Por qué me apasiona el desarrollo de videojuegos y entornos virtuales?'}
          </h2>

          <div className="prose prose-invert max-w-none text-slate-300 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              {isEn ? (
                <>
                  I am a passionate lover of <strong>video games, sports (Soccer, American Football, Baseball, Basketball), cars & motorsports, and action series & movies</strong>.
                  For as long as I can remember, these disciplines have inspired me, captivated my imagination, and driven my curiosity.
                </>
              ) : (
                <>
                  Soy un apasionado de los <strong>videojuegos, los deportes (Fútbol, Fútbol Americano, Béisbol, Baloncesto), el automovilismo y las series y películas de acción</strong>.
                  Desde que tengo memoria, estas disciplinas han inspirado mi imaginación, despertado mi curiosidad y moldeado mi visión técnica.
                </>
              )}
            </p>
            <p className="bg-slate-950/80 p-4 sm:p-5 rounded-xl border-l-4 border-amber-500 italic text-slate-200 font-medium">
              {isEn ? (
                `"Game development is the one discipline in the universe where all my passions converge. When I build an interactive virtual environment, I am not just writing code—I am stepping inside the stadium, getting behind the wheel of a high-performance machine, and staging a high-octane cinematic action sequence. Game development lets me bring what I love to life."`
              ) : (
                `"El desarrollo de videojuegos es la única disciplina en el universo donde convergen todas mis pasiones. Cuando construyo un entorno virtual interactivo, no solo estoy programando: estoy pisando el césped del estadio, poniéndome al volante de una máquina de alto rendimiento y montando una escena de acción cinematográfica llena de adrenalina. Los videojuegos me permiten dar vida a todo lo que amo."`
              )}
            </p>
            <p>
              {isEn ? (
                `Whether it is capturing the split-second decision-making of a quarterback in a football simulation, perfecting the visual feedback of an interactive scoreboard, simulating the precise aerodynamics and floor layout of an automotive assembly line, or tuning a stylized watercolor shader so that exploring a 3D world feels like moving through living art—interactive technology turns my enthusiasm into tangible, memorable experiences for players and users.`
              ) : (
                `Ya sea capturar la toma de decisiones en fracciones de segundo de un mariscal de campo en una simulación deportiva, calibrar la respuesta instantánea de un marcador interactivo, simular la distribución espacial y térmica de una línea de ensamblaje automotriz o programar shaders de acuarela estilizados para que recorrer un mundo 3D se sienta como arte en movimiento: la tecnología interactiva transforma mi entusiasmo en experiencias memorables y sólidas para jugadores y usuarios.`
              )}
            </p>
          </div>
        </div>
      </section>

      {/* The 4 Passion Pillars */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              {isEn ? 'The 4 Fuel Pillars of My Work' : 'Los 4 Pilares Motores de Mi Trabajo'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              {isEn
                ? 'How my lifelong personal interests directly elevate my technical execution.'
                : 'Cómo mis intereses personales de toda la vida potencian directamente mi ejecución técnica.'}
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 p-1 rounded-xl text-xs font-semibold">
            {[
              { id: 'all', label: isEn ? 'All Pillars' : 'Todos' },
              { id: 'games', label: isEn ? 'Games' : 'Juegos' },
              { id: 'sports', label: isEn ? 'Sports' : 'Deportes' },
              { id: 'cars', label: isEn ? 'Cars' : 'Autos' },
              { id: 'action', label: isEn ? 'Action & Cinema' : 'Acción & Cine' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedPassion(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  selectedPassion === tab.id
                    ? 'bg-sky-500 text-slate-950 font-bold shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPassions.map((passion) => {
            const Icon = passion.icon;
            return (
              <div
                key={passion.id}
                className="bg-slate-900/95 rounded-2xl border border-slate-800 p-6 sm:p-7 shadow-lg hover:border-slate-700 transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${passion.color} text-white flex items-center justify-center shadow-md shrink-0`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${passion.badgeColor}`}>
                      {passion.title}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white">
                    {passion.tagline}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {passion.description}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-800">
                  <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                    <span className="text-[11px] font-bold text-sky-300 uppercase tracking-wider block mb-1">
                      {isEn ? 'Direct Game & Tech Application:' : 'Aplicación Directa en Tecnología & Juegos:'}
                    </span>
                    <p className="text-xs text-slate-300 leading-normal">
                      {passion.howItTranslates}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {passion.keySkills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[11px] bg-slate-800 text-slate-200 border border-slate-700/70 font-medium px-2 py-0.5 rounded-md"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Verified Shipped Games Feature */}
      <section className="bg-gradient-to-br from-amber-500/15 via-slate-900 to-sky-500/10 rounded-2xl border border-amber-500/35 p-6 sm:p-8 md:p-10 shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold uppercase tracking-wider shadow-xs">
              <Trophy className="w-3.5 h-3.5" />
              <span>{isEn ? 'Verified Industry Credits' : 'Créditos Verificados en la Industria'}</span>
            </div>
            <h2 className="text-2xl font-black text-white">
              {isEn ? 'Shipped AAA Sports Titles Verified on MobyGames' : 'Títulos Deportivos AAA Lanzados Verificados en MobyGames'}
            </h2>
            <p className="text-sm text-slate-300 max-w-2xl">
              {isEn ? (
                `Isaac Gómez Estrada's work is officially documented on the premier game developer database MobyGames. Credited for Quality Assurance and Technical Artist support on one of the world's most anticipated sports video game launches:`
              ) : (
                `El trabajo de Isaac Gómez Estrada está documentado oficialmente en la base de datos de desarrolladores de videojuegos MobyGames. Acreditado por soporte de Aseguramiento de Calidad y Arte Técnico en uno de los lanzamientos deportivos más esperados a nivel mundial:`
              )}
            </p>
          </div>

          <a
            href="https://www.mobygames.com/person/1727096/isaac-gomez/portfolio/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all hover:scale-105 shrink-0"
          >
            <span>{isEn ? 'Open Verified MobyGames Profile' : 'Ver Perfil Verificado en MobyGames'}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="pt-2">
          <div className="bg-slate-950/90 p-6 rounded-xl border border-slate-800 shadow-inner flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-600 to-indigo-700 text-white flex items-center justify-center font-black text-xl shrink-0 shadow-md">
                25
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-white text-base">EA Sports College Football 25</h3>
                  <span className="text-[11px] bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded-full border border-amber-500/40">
                    {isEn ? 'Publicly Credited on MobyGames' : 'Crédito Público en MobyGames'}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-medium">
                  {isEn ? 'Released 2024 · PlayStation 5, Xbox Series X/S · Electronic Arts (EA Sports)' : 'Lanzamiento 2024 · PlayStation 5, Xbox Series X/S · Electronic Arts (EA Sports)'}
                </p>
                <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                  {isEn ? (
                    'Engineered interactive UI/UX architecture, validated initial playable game builds, optimized 60+ FPS performance, and managed Perforce pipelines in Frostbite Engine via DEVBOT co-development.'
                  ) : (
                    'Desarrollo e integración de UI/UX interactiva, validación de builds jugables tempranos, optimización sostenida a 60+ FPS y gestión de ramas en Perforce en Frostbite Engine a través de co-desarrollo en DEVBOT.'
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[11px] font-bold text-slate-300 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
                {isEn ? 'Quality Assurance & Tech Art Support' : 'Aseguramiento de Calidad & Soporte de Arte Técnico'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Journey & Timeline */}
      <section className="bg-slate-900/95 rounded-2xl border border-slate-800 p-6 sm:p-8 md:p-10 shadow-xl space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-white">
            {isEn ? 'Education & Professional Journey' : 'Educación & Trayectoria Profesional'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            {isEn
              ? 'From university foundations in animation and interactive tech to AAA game titles and enterprise platforms.'
              : 'Desde las bases universitarias en tecnologías interactivas hasta títulos AAA y plataformas empresariales.'}
          </p>
        </div>

        <div className="relative border-l-2 border-slate-700 ml-4 space-y-8 pl-6">
          {/* Milestone 1: Education */}
          <div className="relative group">
            <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-sky-500 border-4 border-slate-900 shadow-xs group-hover:scale-125 transition-transform" />
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-sky-400 uppercase tracking-wider">
                {isEn ? '2013 - 2018 · Higher Education' : '2013 - 2018 · Formación Universitaria'}
              </span>
              <h3 className="text-base font-bold text-white">
                {isEn
                  ? 'Interactive Technologies & Digital Animation Engineering (80% Completed)'
                  : 'Ingeniería en Tecnologías Interactivas de Animación Digital (80% Completada)'}
              </h3>
              <p className="text-xs font-semibold text-slate-300">
                Universidad del Valle de México (UVM) · Zapopan / Guadalajara, Jalisco
              </p>
              <p className="text-xs text-slate-400 leading-relaxed mt-1">
                {isEn
                  ? 'Specialized engineering coursework (80% completed) centered on interactive virtual environments, real-time 3D graphics, procedural animation, computer graphics math, C++, and game engines.'
                  : 'Formación universitaria especializada (80% completada) enfocada en desarrollo de entornos virtuales interactivos, gráficos 3D en tiempo real, animación digital, matemáticas computacionales, C++ y motores de videojuegos.'}
              </p>
            </div>
          </div>

          {/* Milestone 2: 2018 - 2021 Virtual Environments, Spinar, Navi & Bethesda */}
          <div className="relative group">
            <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-900 shadow-xs group-hover:scale-125 transition-transform" />
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider">
                {isEn ? 'Aug 2018 - Aug 2021 · Games, Virtual Environments & Game AI Internship' : 'Ago 2018 - Ago 2021 · Videojuegos, Entornos Virtuales & Internship IA'}
              </span>
              <h3 className="text-base font-bold text-white">
                {isEn
                  ? 'Larva Game Studios, Spinar, Navi 3D & Bethesda Game AI Bootcamp'
                  : 'Larva Game Studios, Spinar, Navi 3D & Bootcamp de IA en Bethesda'}
              </h3>
              <p className="text-xs font-semibold text-slate-300">
                {isEn
                  ? 'Larva (Aug 2018 – Dec 2019) · Spinar (Jan – Aug 2020) · Navi 3D (Jan – Aug 2021) · Bethesda Internship (Apr – Aug 2021)'
                  : 'Larva (Ago 2018 – Dic 2019) · Spinar (Ene – Ago 2020) · Navi 3D (Ene – Ago 2021) · Bethesda Internship (Abr – Ago 2021)'}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed mt-1">
                {isEn
                  ? 'Built cross-platform PC/Mobile/VR games at Larva Game Studios, water conservation UE4 simulations at Spinar (until company closure due to the COVID-19 pandemic), real-time 3D real estate showrooms at Navi 3D, and completed Bethesda’s Game AI Bootcamp Internship.'
                  : 'Desarrolló videojuegos multiplataforma PC/Móvil/VR en Larva Game Studios, simulaciones UE4 de sustentabilidad en Spinar (hasta su cierre por pandemia COVID-19), showrooms inmobiliarios 3D en Navi 3D y completó el Bootcamp / Internship de IA en Videojuegos de Bethesda.'}
              </p>
            </div>
          </div>

          {/* Milestone 3: AAA Co-Development */}
          <div className="relative group">
            <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-amber-500 border-4 border-slate-900 shadow-xs group-hover:scale-125 transition-transform" />
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                {isEn ? 'Jan 2022 - Jul 2023 · AAA Co-Development (Single-Project Contract)' : 'Ene 2022 - Jul 2023 · Co-Desarrollo AAA (Contrato Proyecto Único)'}
              </span>
              <h3 className="text-base font-bold text-white">
                {isEn ? 'Technical Artist at CGBOT / DEVBOT (AAA Sports Games)' : 'Artista Técnico en CGBOT / DEVBOT (Videojuegos Deportivos AAA)'}
              </h3>
              <p className="text-xs font-semibold text-slate-300">
                {isEn ? 'Single-Project Contract: EA Sports College Football 25' : 'Contrato de Proyecto Único: EA Sports College Football 25'}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed mt-1">
                {isEn
                  ? 'Built and stabilized initial playable builds in Frostbite Engine, handled interactive UI/UX, and managed Perforce branches and Jenkins builds under strict enterprise confidentiality standards.'
                  : 'Construyó y estabilizó los primeros builds jugables en el motor Frostbite, implementó UI/UX interactiva y gestionó ramas en Perforce e integración continua con Jenkins bajo estrictos estándares de confidencialidad.'}
              </p>
            </div>
          </div>

          {/* Milestone 4: Flex Digital Twins */}
          <div className="relative group">
            <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-4 border-slate-900 shadow-xs group-hover:scale-125 transition-transform" />
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                {isEn ? 'Jun 2024 - May 2026 · Industrial Simulation & Digital Twins' : 'Jun 2024 - May 2026 · Simulación Industrial & Gemelos Digitales'}
              </span>
              <h3 className="text-base font-bold text-white">
                {isEn ? 'Applications Developer & Unreal Engine Specialist at Flex' : 'Desarrollador de Aplicaciones & Unreal Engine Specialist en Flex'}
              </h3>
              <p className="text-xs font-semibold text-slate-300">
                {isEn ? 'Zapopan, Jalisco · Manufacturing Digital Twins for Fortune 500 Clients' : 'Zapopan, Jalisco · Gemelos Digitales de Manufactura para Clientes Fortune 500'}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed mt-1">
                {isEn
                  ? 'Built real-time assembly line Digital Twins with Unreal Engine 5 and FlexSim, simulated machine failures, optimized thermal spacing, and developed VR training modules for heavy industrial robotics.'
                  : 'Construyó Gemelos Digitales de líneas de ensamble en tiempo real con Unreal Engine 5 y FlexSim, simuló fallas de maquinaria, optimizó distanciamiento térmico y desarrolló módulos de capacitación en Realidad Virtual para robótica industrial pesada.'}
              </p>
            </div>
          </div>

          {/* Milestone 5: Orb-lite Personal Project (Development & Sales) */}
          <div className="relative group">
            <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-900 shadow-xs group-hover:scale-125 transition-transform" />
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider">
                {isEn ? 'Jun 2026 - Present · Personal Project (Development & Commercialization)' : 'Jun 2026 - Presente · Proyecto Personal (Desarrollo y Venta)'}
              </span>
              <h3 className="text-base font-bold text-white">
                {isEn ? 'Orb-lite — SaaS Telematics Platform (Personal Project)' : 'Orb-lite — Plataforma SaaS de Telemática (Proyecto Personal)'}
              </h3>
              <p className="text-xs font-semibold text-slate-300">
                {isEn ? 'Platform Engineering, Product Architecture & B2B Sales (orb-lite.com)' : 'Desarrollo Integral de la Plataforma & Comercialización B2B (orb-lite.com)'}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed mt-1">
                {isEn
                  ? 'Personal venture developing and selling the Orb-lite fleet telematics and GPS route optimization SaaS platform from scratch using TypeScript, React, Leaflet GIS, Supabase SQL, and Cloudflare.'
                  : 'Proyecto personal desarrollando desde cero y comercializando la plataforma SaaS de telemática vehicular y optimización de rutas Orb-lite con TypeScript, React, Leaflet GIS, Supabase SQL y Cloudflare.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location, Availability & Contact */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 sm:p-8 md:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>{isEn ? 'Open to New Challenges in Games & Real-Time Tech' : 'Abierto a Nuevos Retos en Videojuegos & Tecnología en Tiempo Real'}</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-white">
            {isEn
              ? 'Available On-Site in Zapopan & Guadalajara, or Globally Remote'
              : 'Disponible Presencialmente en Zapopan y Guadalajara, o Remoto Global'}
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {isEn ? (
              <>
                I am physically located in the Guadalajara metropolitan area and readily available for <strong>on-site collaboration in Zapopan and Guadalajara</strong>, as well as hybrid setups or full remote work with international studios and publishers.
              </>
            ) : (
              <>
                Estoy radicado en la zona metropolitana de Guadalajara y con total disponibilidad para <strong>colaboración presencial en Zapopan y Guadalajara</strong>, así como esquemas híbridos o trabajo 100% remoto con estudios y publishers internacionales.
              </>
            )}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-slate-300">
            <span>📧 isaacgestrada94@gmail.com</span>
            <span>📱 +52 33 1835 9421</span>
            <span>📍 Zapopan / Guadalajara, Jalisco, México</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onSwitchToPortfolio}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md transition-all hover:scale-105"
          >
            {isEn ? 'Explore Portfolio Showcases' : 'Explorar Portafolio de Proyectos'}
          </button>
          <button
            type="button"
            onClick={onSwitchToCv}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs border border-slate-600 shadow-md transition-all hover:scale-105"
          >
            {isEn ? 'View Complete CV / PDF' : 'Ver Currículum Vitae / PDF'}
          </button>
        </div>
      </section>
    </div>
  );
}
