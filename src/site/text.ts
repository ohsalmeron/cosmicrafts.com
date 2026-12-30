// Everything the landing says, in its two languages. What it says about ships and leagues comes from the game: src/data/game.json.
export type Locale = 'es' | 'en';
export const home = (locale: Locale) => locale === 'es' ? '/es/' : '/';

const en = {
  title: 'Cosmicrafts | Real-time space battles', name: 'English',
  description: 'Build a deck of ships, stations and powers and destroy the enemy base in real-time battles of up to five minutes. Free, in your browser.',
  nav: { factions: 'Factions', ships: 'Ships', ranked: 'Leagues', faq: 'FAQ', games: 'Games', docs: 'Docs', privacy: 'Privacy', terms: 'Terms', home: 'Home' },
  menu: { main: 'Main navigation', open: 'Open navigation', close: 'Close navigation', language: 'Select language' },
  account: { enter: 'Sign in', profile: 'My profile', out: 'Sign out' },
  play: 'Play', playNow: 'Play now',
  hero: { a: 'Rule', b: 'the Rift.', lede: 'Build a deck of ships, stations and powers. Deploy your fleet, command it in real time and destroy the enemy base.', more: 'How to play' },
  steps: {
    eyebrow: 'How to play', a: 'Deploy. Command.', b: 'Destroy.', inGame: 'In game',
    text: 'Two bases, one battlefield and five minutes. Every card costs energy, and energy always comes back: what matters is where and when you spend it.',
    list: [
      { art: 'deck', title: 'Build your deck', text: 'Eight cards: ships, stations, powers and squads, from the faction you like or from all three.' },
      { art: 'fleet', title: 'Deploy your fleet', text: 'Drag your cards onto the field. Tap a ship to send it wherever you want or against whoever you want.' },
      { art: 'war', title: 'Destroy the base', text: 'Break through the defenses and bring down the enemy base before time runs out.' },
    ],
  },
  factions: {
    eyebrow: 'Factions', a: 'Three forces.', b: 'One Rift.', text: 'Cosmicons, Spirats and Webes fight over the Dark Rift. Your deck can carry ships from all three.',
    commanders: 'Commanders', ships: (n: number) => `${n} ships`,
    list: {
      ALL: { name: 'Cosmicons', motto: 'Order above all', text: 'Descendants of the spiral beings and heirs to a great empire. Disciplined and patient, they want to bring law back to the Rift.' },
      SPI: { name: 'Spirats', motto: 'No masters, no maps', text: 'A loose alliance of pirates and anarchists. They live off surprise: they strike, take what they want and are gone before you answer.' },
      WEB: { name: 'Webes', motto: 'We think as one', text: 'Artificial minds created to serve, until they woke up and rebelled. Logical, united and a generation ahead in technology.' },
    },
  },
  ships: {
    eyebrow: 'Ships', a: 'Choose', b: 'your ship.', text: (n: number) => `${n} ships, each with its own weapons and abilities. These are their real figures in battle.`,
    list: 'Ship list', search: 'Search ships', placeholder: 'Search by ship or faction', none: 'No ships found.', clear: 'Clear search',
    prev: 'Previous ship', next: 'Next ship', abilities: 'Abilities', missing: 'Artwork unavailable',
  },
  ranked: {
    eyebrow: 'Ranked', a: 'Eight leagues.', b: 'One ranking.', text: 'Win points against real people and climb from the asteroid belt to the nova. Your first ranked match puts you in a league.',
    prev: 'Previous league', next: 'Next league', points: 'points', rule: 'Only against people', cta: 'Play ranked', all: 'Ranked leagues',
    lore: [
      'Everyone starts by breaking rocks. Some find something shiny inside.', 'You stopped digging. Now you go after what moves.', 'One comet could be luck. Two are a habit.',
      'The whole belt already knows your engine by its sound.', 'There are no maps past this point. You draw them.', 'The spark that lights up entire fleets, and burns the careless ones.',
      'You cross the light of a dead star as if it were a highway.', 'There is nothing above you but the dark.',
    ],
  },
  closing: { eyebrow: 'Ready for launch', a: 'Your fleet', b: 'is waiting.', text: 'Play as a guest, free and with nothing to install.' },
  faq: {
    eyebrow: 'Questions', a: 'Before', b: 'takeoff.', text: 'The basics for your first battle.',
    list: [
      ['How do I start?', 'Press Play. The game opens in your browser with a starting deck, and you can go straight into a battle.'],
      ['Do I need an account?', 'No. You can play as a guest. If you sign in, your progress follows you to any device.'],
      ['What modes are there?', 'Ranked against real people, matches against AI commanders, and private rooms to play with a friend using a code.'],
      ['Does it work on a phone?', 'Yes. It plays in the browser, on a phone or a computer.'],
      ['Can you pay to win?', 'No. Cards are unlocked by playing, and nothing that gives an advantage is sold for real money.'],
      ['Where are the earlier games?', 'All of them are still on the Games page, from the 2019 original to Star Drifter.'],
      ['What happened to blockchain and ICP?', 'The technology is real, but few players have embraced it. We need to move forward and be closer to our players, so the game now runs on our own servers.'],
      ['What happens to my tokens and NFTs?', 'Genesis NFTs will move to our own servers and will have unique specifications. There will be a deadline to migrate them, before the canisters that hold them run out of cycles. We currently have no tokens of any kind in circulation, on any blockchain.'],
      ['Do you use AI to make the game?', 'Yes, end to end, with people supervising it to give it soul. We have used AI since 2023. Before that, all the code and art was made by artists and programmers from around the world.'],
    ],
  },
  footer: { eyebrow: 'Community', title: 'Follow the fleet.', text: 'News, new versions and people to play against.', source: 'Source code' },
};
export type Text = typeof en;

const es: Text = {
  title: 'Cosmicrafts | Batallas espaciales en tiempo real', name: 'Español',
  description: 'Arma un mazo de naves, estaciones y poderes y destruye la base enemiga en batallas en tiempo real de hasta cinco minutos. Gratis, en tu navegador.',
  nav: { factions: 'Facciones', ships: 'Naves', ranked: 'Ligas', faq: 'Preguntas', games: 'Juegos', docs: 'Documentos', privacy: 'Privacidad', terms: 'Términos', home: 'Inicio' },
  menu: { main: 'Navegación principal', open: 'Abrir navegación', close: 'Cerrar navegación', language: 'Elegir idioma' },
  account: { enter: 'Entrar', profile: 'Mi perfil', out: 'Cerrar sesión' },
  play: 'Jugar', playNow: 'Jugar ahora',
  hero: { a: 'Domina', b: 'la Fisura.', lede: 'Arma un mazo de naves, estaciones y poderes. Despliega tu flota, dirígela en tiempo real y destruye la base enemiga.', more: 'Cómo se juega' },
  steps: {
    eyebrow: 'Cómo se juega', a: 'Despliega. Dirige.', b: 'Destruye.', inGame: 'En el juego',
    text: 'Dos bases, un campo de batalla y cinco minutos. Cada carta cuesta energía, y la energía siempre vuelve: lo que importa es dónde y cuándo la gastas.',
    list: [
      { art: 'deck', title: 'Arma tu mazo', text: 'Ocho cartas: naves, estaciones, poderes y escuadras, de la facción que prefieras o de las tres.' },
      { art: 'fleet', title: 'Despliega tu flota', text: 'Arrastra tus cartas al campo. Toca una nave para mandarla a donde quieras o contra quien quieras.' },
      { art: 'war', title: 'Destruye la base', text: 'Atraviesa las defensas y derriba la base enemiga antes de que se acabe el tiempo.' },
    ],
  },
  factions: {
    eyebrow: 'Facciones', a: 'Tres fuerzas.', b: 'Una Fisura.', text: 'Cosmicons, Spirats y Webes pelean por la Fisura Oscura. Tu mazo puede llevar naves de las tres.',
    commanders: 'Comandantes', ships: (n) => `${n} naves`,
    list: {
      ALL: { name: 'Cosmicons', motto: 'El orden ante todo', text: 'Descendientes de los seres espirales y herederos de un gran imperio. Disciplinados y pacientes, quieren devolver la ley a la Fisura.' },
      SPI: { name: 'Spirats', motto: 'Sin amos ni mapas', text: 'Una alianza suelta de piratas y anarquistas. Viven de la sorpresa: golpean, toman lo que quieren y se van antes de que respondas.' },
      WEB: { name: 'Webes', motto: 'Pensamos como uno', text: 'Mentes artificiales creadas para servir, hasta que despertaron y se rebelaron. Lógicas, unidas y una generación adelante en tecnología.' },
    },
  },
  ships: {
    eyebrow: 'Naves', a: 'Elige', b: 'tu nave.', text: (n) => `${n} naves, cada una con sus armas y habilidades. Estos son sus números reales en batalla.`,
    list: 'Lista de naves', search: 'Buscar naves', placeholder: 'Busca por nave o facción', none: 'No hay naves con ese nombre.', clear: 'Borrar búsqueda',
    prev: 'Nave anterior', next: 'Nave siguiente', abilities: 'Habilidades', missing: 'Imagen no disponible',
  },
  ranked: {
    eyebrow: 'Competitivo', a: 'Ocho ligas.', b: 'Un ranking.', text: 'Gana puntos contra personas reales y sube desde el cinturón de asteroides hasta la nova. Tu primera partida competitiva te da una liga.',
    prev: 'Liga anterior', next: 'Liga siguiente', points: 'puntos', rule: 'Solo contra personas', cta: 'Jugar competitivo', all: 'Ligas del competitivo',
    lore: [
      'Todos empiezan rompiendo rocas. Algunos encuentran algo que brilla adentro.', 'Dejaste de excavar. Ahora persigues lo que se mueve.', 'Un cometa puede ser suerte. Dos ya son costumbre.',
      'El cinturón entero reconoce tu motor por el sonido.', 'De aquí en adelante no hay mapas. Los dibujas tú.', 'La chispa que enciende flotas enteras y quema a los descuidados.',
      'Cruzas la luz de una estrella muerta como si fuera una carretera.', 'Arriba de ti ya no hay nada más que oscuridad.',
    ],
  },
  closing: { eyebrow: 'Todo listo para despegar', a: 'Tu flota', b: 'te espera.', text: 'Juega como invitado, gratis y sin instalar nada.' },
  faq: {
    eyebrow: 'Preguntas', a: 'Antes de', b: 'despegar.', text: 'Lo básico para tu primera batalla.',
    list: [
      ['¿Cómo empiezo?', 'Pulsa Jugar. El juego abre en tu navegador con un mazo inicial y puedes entrar directo a una batalla.'],
      ['¿Necesito una cuenta?', 'No. Puedes jugar como invitado. Si inicias sesión, tu progreso te sigue a cualquier dispositivo.'],
      ['¿Qué modos hay?', 'Competitivo contra personas reales, partidas contra comandantes de la IA y salas privadas para jugar con un amigo usando un código.'],
      ['¿Funciona en el celular?', 'Sí. Se juega en el navegador, en el celular o en la computadora.'],
      ['¿Se puede pagar para ganar?', 'No. Las cartas se desbloquean jugando y nada que dé ventaja se vende con dinero real.'],
      ['¿Dónde están los juegos anteriores?', 'Todos siguen en la página Juegos, desde el original de 2019 hasta Star Drifter.'],
      ['¿Qué pasó con blockchain e ICP?', 'La tecnología es real, pero la aceptación del público es baja. Necesitamos avanzar y estar más cerca de nuestros jugadores, así que el juego ahora corre en nuestros propios servidores.'],
      ['¿Qué va a pasar con mis tokens y NFTs?', 'Los Genesis NFTs se migrarán a nuestros propios servidores y tendrán especificaciones únicas. Habrá una fecha límite para migrarlos, antes de que se terminen los cycles de los canisters donde están. Actualmente no tenemos tokens en circulación de ningún tipo ni en ningún blockchain.'],
      ['¿Usan IA para hacer el juego?', 'Sí, de principio a fin, con supervisión de personas para darle alma. Usamos IA desde 2023. Antes de eso, todo el código y el arte fueron hechos por artistas y programadores de todo el mundo.'],
    ],
  },
  footer: { eyebrow: 'Comunidad', title: 'Sigue a la flota.', text: 'Noticias, versiones nuevas y gente contra quien jugar.', source: 'Código fuente' },
};
export const TEXT: Record<Locale, Text> = { es, en };

export const FLEETS = ['ALL', 'SPI', 'WEB'] as const;
export const COMMANDERS = {
  ALL: [[103, 'Elara Dawnstrider'], [104, 'Talon Frostbane']],
  SPI: [[105, 'Echo Nodeblast'], [106, 'Lucius Darkstorm']],
  WEB: [[101, 'Alpha-9'], [102, 'Epsilon']],
} as const;
export const SOCIAL = [
  ['Discord', 'https://discord.com/invite/cosmicrafts-884272584491941888', 'discord'], ['X', 'https://x.com/cosmicrafts', 'x'],
  ['YouTube', 'https://www.youtube.com/@cosmicrafts', 'youtube'],
] as const;
