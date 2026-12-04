export type Speaker = 'neymur' | 'letron' | 'byle' | 'narrador' | 'misterio' | 'carvalho' | 'mercador';
export interface Line { who: Speaker; text: string }

export const SPEAKER_NAMES: Record<Speaker, string> = {
  neymur: 'Neymur', letron: 'Letron', byle: 'Byle', narrador: '', misterio: '???', carvalho: 'Carvalho Corrompido', mercador: 'Seu Zé, o Mercador',
};

export const INTRO_REAL: Line[] = [
  { who: 'narrador', text: 'Sábado, 2h47 da manhã. Três amigos, um sofá velho e um videogame ligado.' },
  { who: 'letron', text: 'Mais uma partida! Quem perder lava a louça amanhã.' },
  { who: 'neymur', text: 'Relaxa, Letron. Eu sou o craque desse time. Viu aquele tiro? Golaço!' },
  { who: 'byle', text: 'Vocês discutem como se fossem os personagens do jogo.' },
  { who: 'neymur', text: 'E não seria incrível? Eu acertando tudo de longe, a Byle soltando magia…' },
  { who: 'letron', text: 'E eu resolvendo tudo na força bruta. Óbvio.' },
  { who: 'byle', text: 'E eu salvando vocês dois. Como sempre.' },
  { who: 'narrador', text: 'O relógio passou das três. Um a um, os olhos foram ficando pesados…' },
  { who: 'neymur', text: 'Só… mais… uma… fase…' },
  { who: 'narrador', text: 'E os três dormiram exatamente ao mesmo tempo.' },
];

export const INTRO_DREAM: Line[] = [
  { who: 'byle', text: 'Ai, minhas costas… Que lugar é esse?' },
  { who: 'letron', text: 'Isso é madeira? A gente tá numa… cabana velha?' },
  { who: 'neymur', text: 'Gente. Olhem pra gente. A gente tá DESENHADO!' },
  { who: 'byle', text: 'Isso é um sonho. Só pode ser.' },
  { who: 'letron', text: 'Se é sonho, por que eu lembro que você me deve 20 reais, Neymur?' },
  { who: 'neymur', text: 'Detalhes, detalhes!' },
  { who: 'misterio', text: 'Bem-vindos à Fantasia Final… Escolham quem vocês querem ser. Para sempre.' },
  { who: 'byle', text: '"Para sempre"? Essa voz… eu conheço de algum lugar.' },
];

export const AFTER_CLASSES: Line[] = [
  { who: 'neymur', text: 'Ficou bom demais! Olha esse visual!' },
  { who: 'letron', text: 'Lá fora tem uma clareira. E aquilo… é um slime?!' },
  { who: 'byle', text: 'O mundo parece tranquilo, mas tem umas sementes roxas brotando no chão. Não gostei disso.' },
  { who: 'neymur', text: 'Bora explorar! Quem chegar por último é NPC!' },
  { who: 'narrador', text: 'Dica: clique na PORTA para sair. Volte para casa com o botão 🏠 ou a tecla H. Para salvar, durma na CAMA.' },
];

export const AREA_CLEAR: Record<string, Line[]> = {
  clareira: [
    { who: 'byle', text: 'Esses monstros… antes eram plantinhas e gotas de orvalho normais. Foram as sementes roxas.' },
    { who: 'letron', text: 'Então a gente acha quem tá plantando essas sementes e acaba com isso.' },
    { who: 'narrador', text: 'Novas áreas liberadas: Trilha dos Esquilos e Gruta Úmida!' },
  ],
  trilha: [
    { who: 'neymur', text: 'Ei, olha esse esquilo! Ele tá carregando a minha… a MINHA moeda!' },
    { who: 'byle', text: 'Acho que ele gostou de você. Bolota entrou para o time!' },
  ],
  gruta: [
    { who: 'byle', text: 'Um vagalume! Ele tá iluminando o caminho pra gente.' },
    { who: 'letron', text: 'Vou chamar ele de Faísca. Faísca entrou para o time!' },
  ],
  bosque: [
    { who: 'letron', text: 'Sentiram isso? O chão tá tremendo… vem do fundo da floresta.' },
    { who: 'byle', text: 'Uma árvore gigante. E no tronco dela… uma semente sombria enorme.' },
    { who: 'narrador', text: 'Covil do Carvalho liberado! Prepare-se para o chefe.' },
  ],
};

export const BOSS_INTRO: Line[] = [
  { who: 'carvalho', text: 'Grrroooaaa… Intrusos… no meu… bosque…' },
  { who: 'neymur', text: 'Uma árvore falante gigante. Claro. Por que não?' },
  { who: 'carvalho', text: 'A semente… me deu… FORÇA! Ele prometeu… que ninguém mais acordaria!' },
  { who: 'letron', text: 'Ele quem? Fala logo!' },
];

export const BOSS_OUTRO: Line[] = [
  { who: 'carvalho', text: 'A… semente… saiu… Obrigado… pequenos…' },
  { who: 'narrador', text: 'A casca escura cai e o carvalho volta a ser verde e tranquilo.' },
  { who: 'narrador', text: 'No alto de um galho, uma figura encapuzada observa. Ela segura outra semente roxa…' },
  { who: 'misterio', text: 'Vocês sempre foram bons juntos. Vamos ver até quando.' },
  { who: 'byle', text: 'Essa voz… parecia… a nossa. As três ao mesmo tempo.' },
  { who: 'neymur', text: 'Tá. Isso ficou MUITO sinistro.' },
  { who: 'letron', text: 'Seja quem for, a gente vai atrás. Juntos.' },
  { who: 'narrador', text: 'Fim do Capítulo 1: Floresta Inicial. A jornada continua no Pântano… (em breve!)' },
];

export const DEFEAT_LINES: Line[] = [
  { who: 'narrador', text: 'Tudo ficou escuro…' },
  { who: 'neymur', text: 'Ufa! A gente acordou… na cama da cabana. Ainda no sonho.' },
  { who: 'byle', text: 'Pelo menos aqui ninguém morre de verdade. Mas a carteira ficou mais leve.' },
];

export const HOUSE_UPGRADE_LINES: Record<number, Line[]> = {
  1: [{ who: 'letron', text: 'Apareceu um baú do nada! Agora a gente pode guardar as coisas.' }],
  2: [{ who: 'byle', text: 'Uma estante! Vou anotar todos os monstros que a gente encontrar. Bestiário liberado.' }],
  3: [{ who: 'letron', text: 'Uma bancada de forja! Com Fragmentos de Sonho dá pra melhorar os equipamentos.' }],
  4: [{ who: 'neymur', text: 'Parede de troféus! E um cantinho pros mascotes. A casa tá ficando chique.' }],
  5: [
    { who: 'byle', text: 'O teto… consertou sozinho. E olha: o nosso videogame, a bola de basquete…' },
    { who: 'letron', text: 'Coisas da vida real aparecendo no sonho. Isso quer dizer alguma coisa.' },
  ],
};
