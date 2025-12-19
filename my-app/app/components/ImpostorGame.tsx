"use client";

import { useMemo, useState } from "react";

const DEFAULT_PLAYER_COUNT = 5;
const MIN_PLAYERS = 3;
const MAX_PLAYERS = 12;
const IMPOSTOR_WORD = "IMPOSTOR";

type WordCategory =
  | "places"
  | "jobs"
  | "animals"
  | "food"
  | "objects"
  | "activities"
  | "fiction";

const DEFAULT_WORDS = [
  // Locais
  "Aeroporto",
  "Aquário",
  "Galeria de Arte",
  "Padaria",
  "Banco",
  "Praia",
  "Livraria",
  "Ponte",
  "Paragem de Autocarro",
  "Café",
  "Parque de Campismo",
  "Castelo",
  "Gruta",
  "Cinema",
  "Circo",
  "Câmara Municipal",
  "Obra",
  "Deserto",
  "Quinta",
  "Quartel dos Bombeiros",
  "Floresta",
  "Posto de Combustível",
  "Ginásio",
  "Porto",
  "Hospital",
  "Hotel",
  "Ilha",
  "Selva",
  "Biblioteca",
  "Farol",
  "Centro Comercial",
  "Mercado",
  "Museu",
  "Escritório",
  "Parque",
  "Farmácia",
  "Parque Infantil",
  "Esquadra",
  "Restaurante",
  "Escola",
  "Estádio",
  "Metro",
  "Supermercado",
  "Piscina",
  "Templo",
  "Teatro",
  "Estação de Comboios",
  "Universidade",
  "Vulcão",
  "Jardim Zoológico",

  // Profissões / papéis
  "Ator",
  "Astronauta",
  "Padeiro",
  "Barbeiro",
  "Barman",
  "Cozinheiro",
  "Treinador",
  "Dentista",
  "Detetive",
  "Médico",
  "Motorista",
  "Engenheiro",
  "Agricultor",
  "Bombeiro",
  "Florista",
  "Jornalista",
  "Juiz",
  "Nadador-Salvador",
  "Mágico",
  "Mecânico",
  "Músico",
  "Enfermeiro",
  "Pintor",
  "Fotógrafo",
  "Piloto",
  "Canalizador",
  "Polícia",
  "Professor",
  "Cientista",
  "Cantor",
  "Soldado",
  "Veterinário",
  "Empregado de Mesa",
  "Feiticeiro",

  // Animais
  "Jacaré",
  "Formiga",
  "Urso",
  "Abelha",
  "Borboleta",
  "Camelo",
  "Gato",
  "Chita",
  "Galinha",
  "Vaca",
  "Caranguejo",
  "Crocodilo",
  "Golfinho",
  "Pato",
  "Águia",
  "Elefante",
  "Raposa",
  "Rã",
  "Girafa",
  "Cabra",
  "Peixe Dourado",
  "Gorila",
  "Hamster",
  "Ouriço",
  "Cavalo",
  "Canguru",
  "Leão",
  "Macaco",
  "Rato",
  "Coruja",
  "Panda",
  "Pinguim",
  "Coelho",
  "Rinoceronte",
  "Ovelha",
  "Caracol",
  "Cobra",
  "Aranha",
  "Esquilo",
  "Tigre",
  "Tartaruga",
  "Baleia",
  "Lobo",
  "Zebra",

  // Comida / Bebida
  "Maçã",
  "Bacon",
  "Banana",
  "Hambúrguer",
  "Bolo",
  "Cenoura",
  "Queijo",
  "Chocolate",
  "Café",
  "Bolacha",
  "Ovo",
  "Peixe",
  "Batatas Fritas",
  "Uvas",
  "Gelado",
  "Sumo",
  "Limão",
  "Leite",
  "Cogumelo",
  "Massa",
  "Laranja",
  "Panquecas",
  "Pão",
  "Arroz",
  "Salada",
  "Sanduíche",
  "Sopa",
  "Esparguete",
  "Morango",
  "Sushi",
  "Taco",
  "Chá",
  "Tomate",
  "Melancia",

  // Objetos / coisas
  "Mochila",
  "Bola",
  "Livro",
  "Garrafa",
  "Câmara",
  "Carro",
  "Relógio",
  "Computador",
  "Chávena",
  "Telemóvel",
  "Bicicleta",
  "Óculos",
  "Guitarra",
  "Chapéu",
  "Fones de Ouvido",
  "Chave",
  "Portátil",
  "Espelho",
  "Caneta",
  "Tesoura",
  "Sapato",
  "Skate",
  "Mala",
  "Telescópio",
  "Tenda",
  "Guarda-Chuva",
  "Carteira",

  // Atividades / desportos
  "Tiro ao Arco",
  "Basquetebol",
  "Bowling",
  "Acampar",
  "Xadrez",
  "Ciclismo",
  "Dança",
  "Pesca",
  "Futebol Americano",
  "Caminhada",
  "Patinagem no Gelo",
  "Karaoke",
  "Karaté",
  "Pintura",
  "Corrida",
  "Ski",
  "Snowboard",
  "Futebol",
  "Surf",
  "Natação",
  "Ténis",
  "Voleibol",
  "Yoga",

  // Ficção / temas
  "Extraterrestre",
  "Anjo",
  "Batman",
  "História de Detetive",
  "Dragão",
  "Fantasma",
  "Cavaleiro",
  "Sereia",
  "Monstro",
  "Ninja",
  "Pirata",
  "Princesa",
  "Fábrica de Robots",
  "Nave Espacial",
  "Super-Herói",
  "Tesouro",
  "Vampiro",
  "Lobisomem",
];

function clampName(name: string, fallback: string) {
  const trimmed = name.trim();
  return trimmed.length ? trimmed : fallback;
}

function randomWord() {
  return DEFAULT_WORDS[Math.floor(Math.random() * DEFAULT_WORDS.length)];
}

const CATEGORY_START_MARKERS: Array<{
  category: WordCategory;
  marker: string;
}> = [
  { category: "places", marker: "Aeroporto" },
  { category: "jobs", marker: "Ator" },
  { category: "animals", marker: "Jacaré" },
  { category: "food", marker: "Maçã" },
  { category: "objects", marker: "Mochila" },
  { category: "activities", marker: "Tiro ao Arco" },
  { category: "fiction", marker: "Extraterrestre" },
];

const HINTS_BY_CATEGORY: Record<WordCategory, string[]> = {
  places: ["Viagem", "Mapa", "Rua", "Caminho", "Visita", "Cidade"],
  jobs: ["Trabalho", "Turno", "Uniforme", "Ferramentas", "Chefe", "Salário"],
  animals: ["Selvagem", "Pelo", "Patas", "Habitat", "Cauda", "Natureza"],
  food: ["Receita", "Lanche", "Sabor", "Cozinha", "Doce", "Picante"],
  objects: [
    "Aparelho",
    "Equipamento",
    "Ferramenta",
    "Dispositivo",
    "Bolso",
    "Prateleira",
  ],
  activities: ["Treino", "Jogo", "Desporto", "Movimento", "Equipa", "Prática"],
  fiction: ["Fantasia", "Mito", "Magia", "Lenda", "Herói", "Monstro"],
};

function categoryForWord(word: string): WordCategory | null {
  const idx = DEFAULT_WORDS.indexOf(word);
  if (idx === -1) return null;

  let best: { category: WordCategory; start: number } | null = null;
  for (const { category, marker } of CATEGORY_START_MARKERS) {
    const start = DEFAULT_WORDS.indexOf(marker);
    if (start === -1) continue;
    if (start <= idx && (!best || start > best.start)) {
      best = { category, start };
    }
  }

  return best ? best.category : null;
}

function makeHintWord(truthWord: string) {
  const category = categoryForWord(truthWord);
  const pool = category
    ? HINTS_BY_CATEGORY[category]
    : ["Pista", "Relacionado", "Ideia"];
  return pool[Math.floor(Math.random() * pool.length)];
}

type Stage = "setup" | "deal" | "ready";

export function ImpostorGame() {
  const [stage, setStage] = useState<Stage>("setup");
  const [playerNames, setPlayerNames] = useState<string[]>(
    Array.from({ length: DEFAULT_PLAYER_COUNT }, (_, i) => `Jogador ${i + 1}`)
  );
  const [truthWord, setTruthWord] = useState<string>("");
  const [hintWord, setHintWord] = useState<string>("");
  const [impostorHintEnabled, setImpostorHintEnabled] =
    useState<boolean>(false);
  const [impostorCount, setImpostorCount] = useState<number>(1);
  const [assignments, setAssignments] = useState<string[]>(
    Array.from({ length: DEFAULT_PLAYER_COUNT }, () => "")
  );
  const [currentPlayer, setCurrentPlayer] = useState<number>(0);
  const [revealed, setRevealed] = useState<boolean>(false);

  const playerCount = playerNames.length;
  const maxImpostors = Math.max(1, playerCount - 1);
  const clampedImpostorCount = Math.min(
    Math.max(impostorCount, 1),
    maxImpostors
  );
  const nonImpostorCount = Math.max(0, playerCount - clampedImpostorCount);

  const normalizedNames = useMemo(
    () => playerNames.map((n, i) => clampName(n, `Jogador ${i + 1}`)),
    [playerNames]
  );

  function addPlayer() {
    setPlayerNames((prev) => {
      if (prev.length >= MAX_PLAYERS) return prev;
      return [...prev, `Jogador ${prev.length + 1}`];
    });
  }

  function removePlayer() {
    setPlayerNames((prev) => {
      if (prev.length <= MIN_PLAYERS) return prev;
      const newLength = prev.length - 1;
      // Adjust impostor count if needed
      const newMaxImpostors = Math.max(1, newLength - 1);
      if (impostorCount > newMaxImpostors) {
        setImpostorCount(newMaxImpostors);
      }
      return prev.slice(0, -1);
    });
  }

  function addImpostor() {
    setImpostorCount((prev) => Math.min(prev + 1, maxImpostors));
  }

  function removeImpostor() {
    setImpostorCount((prev) => Math.max(1, prev - 1));
  }

  function startRound() {
    const word = randomWord();

    // pick N unique impostors
    const indices = Array.from({ length: playerCount }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    const impostorSet = new Set(indices.slice(0, clampedImpostorCount));

    const deal = Array.from({ length: playerCount }, (_, i) =>
      impostorSet.has(i) ? IMPOSTOR_WORD : word
    );

    setTruthWord(word);
    setHintWord("");
    setAssignments(deal);
    setCurrentPlayer(0);
    setRevealed(false);
    setStage("deal");
  }

  function nextPlayer() {
    setRevealed(false);
    setHintWord("");
    setCurrentPlayer((p) => {
      const next = p + 1;
      if (next >= playerCount) {
        setStage("ready");
        return p;
      }
      return next;
    });
  }

  function backToSetup() {
    setStage("setup");
    setCurrentPlayer(0);
    setRevealed(false);
    setHintWord("");
  }

  return (
    <div className="mx-auto w-full max-w-lg p-4">
      <div className="rounded-3xl border border-zinc-200 bg-white/95 shadow-xl backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/95">
        {/* Header */}
        <div className="border-b border-zinc-200 p-5 dark:border-zinc-800">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Impostor
              </h1>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {nonImpostorCount}{" "}
                {nonImpostorCount === 1 ? "jogador" : "jogadores"}{" "}
                <span className="font-semibold text-zinc-900 dark:text-zinc-50">
                  verdadeiro{nonImpostorCount === 1 ? "" : "s"}
                </span>
                , {clampedImpostorCount}{" "}
                {clampedImpostorCount === 1 ? "impostor" : "impostores"}
              </p>
            </div>

            {stage !== "setup" ? (
              <button
                type="button"
                onClick={backToSetup}
                className="rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 active:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                ⚙️
              </button>
            ) : null}
          </div>
        </div>

        {/* Setup Screen */}
        {stage === "setup" ? (
          <div className="p-5 space-y-5">
            {/* Info Banner */}
            <div className="rounded-2xl bg-blue-50 p-4 dark:bg-blue-950/30">
              <p className="text-sm leading-relaxed text-blue-900 dark:text-blue-200">
                📱 Passa o telemóvel entre os jogadores. A palavra secreta só é
                mostrada quando cada um toca em{" "}
                <span className="font-bold">Revelar</span>.
              </p>
            </div>

            {/* Impostor Count */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="mb-3">
                <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  Impostores
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  Quantos jogadores são impostores?
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={removeImpostor}
                  disabled={clampedImpostorCount <= 1}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-zinc-200 bg-white text-xl font-bold text-zinc-700 transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                  aria-label="Diminuir impostores"
                >
                  −
                </button>
                <div className="flex h-14 w-20 items-center justify-center rounded-xl border-2 border-zinc-300 bg-zinc-50 text-2xl font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50">
                  {clampedImpostorCount}
                </div>
                <button
                  type="button"
                  onClick={addImpostor}
                  disabled={clampedImpostorCount >= maxImpostors}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-zinc-200 bg-white text-xl font-bold text-zinc-700 transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                  aria-label="Aumentar impostores"
                >
                  +
                </button>
              </div>
            </div>

            {/* Impostor Hint Toggle */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
              <label className="flex cursor-pointer items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    💡 Dica para o impostor
                  </div>
                  <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    O impostor vê uma palavra relacionada
                  </div>
                </div>
                <div className="flex shrink-0 items-center">
                  <input
                    type="checkbox"
                    checked={impostorHintEnabled}
                    onChange={(e) => setImpostorHintEnabled(e.target.checked)}
                    className="h-6 w-6 cursor-pointer rounded border-zinc-300 text-blue-600 transition-all focus:ring-2 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-900"
                  />
                </div>
              </label>
            </div>

            {/* Player Count */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    👥 Jogadores
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {playerCount} / {MAX_PLAYERS} jogadores
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={removePlayer}
                  disabled={playerCount <= MIN_PLAYERS}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-zinc-200 bg-white text-xl font-bold text-zinc-700 transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                  aria-label="Remover jogador"
                >
                  −
                </button>
                <div className="flex h-14 w-20 items-center justify-center rounded-xl border-2 border-zinc-300 bg-zinc-50 text-2xl font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50">
                  {playerCount}
                </div>
                <button
                  type="button"
                  onClick={addPlayer}
                  disabled={playerCount >= MAX_PLAYERS}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-zinc-200 bg-white text-xl font-bold text-zinc-700 transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                  aria-label="Adicionar jogador"
                >
                  +
                </button>
              </div>

              {/* Player Names Grid */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                {playerNames.map((name, i) => (
                  <input
                    key={i}
                    value={name}
                    onChange={(e) =>
                      setPlayerNames((prev) => {
                        const next = [...prev];
                        next[i] = e.target.value;
                        return next;
                      })
                    }
                    placeholder={`Jogador ${i + 1}`}
                    className="rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 transition-colors focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder-zinc-600 dark:focus:border-blue-600 dark:focus:ring-blue-950"
                  />
                ))}
              </div>
            </div>

            {/* Start Button */}
            <button
              type="button"
              onClick={startRound}
              className="w-full rounded-2xl bg-linear-to-r from-blue-600 to-blue-500 px-6 py-5 text-lg font-bold text-white shadow-lg shadow-blue-500/30 transition-all active:scale-[0.98] active:shadow-md dark:from-blue-600 dark:to-blue-500"
            >
              🎮 Iniciar Ronda
            </button>
          </div>
        ) : null}

        {/* Deal Stage - Pass & Reveal */}
        {stage === "deal" ? (
          <div className="p-5 space-y-5">
            {/* Pass To Card */}
            <div className="rounded-2xl border-2 border-blue-200 bg-linear-to-br from-blue-50 to-white p-6 dark:border-blue-900 dark:from-blue-950/30 dark:to-zinc-950">
              <div className="text-center">
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Passa o telemóvel para
                </div>
                <div className="mt-2 text-3xl font-black text-zinc-900 dark:text-zinc-50">
                  {normalizedNames[currentPlayer]}
                </div>
                <div className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">
                  🔒 Não deixes ninguém ver o ecrã
                </div>
              </div>
            </div>

            {/* Reveal Area */}
            {!revealed ? (
              <button
                type="button"
                onClick={() => {
                  setRevealed(true);
                  const isImpostor =
                    assignments[currentPlayer] === IMPOSTOR_WORD;
                  if (impostorHintEnabled && isImpostor && truthWord) {
                    setHintWord(makeHintWord(truthWord));
                  } else {
                    setHintWord("");
                  }
                }}
                className="w-full rounded-2xl bg-linear-to-r from-emerald-600 to-emerald-500 px-6 py-7 text-xl font-bold text-white shadow-lg shadow-emerald-500/30 transition-all active:scale-[0.98] active:shadow-md"
              >
                👁️ Revelar a minha palavra
              </button>
            ) : (
              <div className="space-y-4">
                {/* Word Display */}
                <div className="rounded-2xl border-2 border-zinc-300 bg-linear-to-br from-zinc-50 to-white p-8 dark:border-zinc-700 dark:from-zinc-900 dark:to-zinc-950">
                  <div className="text-center">
                    <div className="text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                      A tua palavra
                    </div>
                    <div className="mt-3 text-4xl font-black leading-tight tracking-tight text-zinc-900 dark:text-zinc-50">
                      {assignments[currentPlayer]}
                    </div>
                  </div>
                </div>

                {/* Hint Display (Impostor Only) */}
                {impostorHintEnabled &&
                assignments[currentPlayer] === IMPOSTOR_WORD &&
                hintWord ? (
                  <div className="rounded-2xl border-2 border-amber-300 bg-linear-to-br from-amber-50 to-white p-5 dark:border-amber-800 dark:from-amber-950/30 dark:to-zinc-950">
                    <div className="text-center">
                      <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                        💡 Dica do Impostor
                      </div>
                      <div className="mt-2 text-2xl font-black text-amber-900 dark:text-amber-200">
                        {hintWord}
                      </div>
                      <div className="mt-2 text-xs text-amber-700 dark:text-amber-500">
                        Palavra relacionada com a palavra secreta
                      </div>
                    </div>
                  </div>
                ) : null}

                {/* Next Button */}
                <button
                  type="button"
                  onClick={nextPlayer}
                  className="w-full rounded-2xl border-2 border-zinc-300 bg-white px-6 py-5 text-lg font-bold text-zinc-900 transition-all active:scale-[0.98] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
                >
                  {currentPlayer === playerCount - 1
                    ? "✅ Terminar"
                    : "👉 Próximo Jogador"}
                </button>

                {/* Progress */}
                <div className="text-center text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  Jogador {currentPlayer + 1} de {playerCount}
                </div>
              </div>
            )}
          </div>
        ) : null}

        {/* Ready Stage - Discussion */}
        {stage === "ready" ? (
          <div className="p-5 space-y-5">
            <div className="rounded-2xl border-2 border-green-200 bg-linear-to-br from-green-50 to-white p-6 text-center dark:border-green-900 dark:from-green-950/30 dark:to-zinc-950">
              <div className="text-4xl mb-3">🎭</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                Todos viram as cartas!
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Agora discutam e descubram{" "}
                {clampedImpostorCount === 1 ? "o impostor" : "os impostores"}!
              </p>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={startRound}
                className="w-full rounded-2xl bg-linear-to-r from-blue-600 to-blue-500 px-6 py-5 text-lg font-bold text-white shadow-lg shadow-blue-500/30 transition-all active:scale-[0.98] active:shadow-md"
              >
                🔄 Nova Ronda
              </button>
              <button
                type="button"
                onClick={backToSetup}
                className="w-full rounded-2xl border-2 border-zinc-300 bg-white px-6 py-4 text-base font-semibold text-zinc-700 transition-all active:scale-[0.98] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
              >
                ⚙️ Definições
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {/* Footer Tip */}
      <div className="mt-4 text-center text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
        💡 Dica: Se fores o impostor, a tua palavra será literalmente{" "}
        <span className="font-bold text-zinc-700 dark:text-zinc-300">
          {IMPOSTOR_WORD}
        </span>
      </div>
    </div>
  );
}
