# Fantasia Final: Documento de Design do Jogo (GDD)

> RPG de turnos 2D, com foco em **PC** (mouse e teclado), arte vetorial cartoon feita por código.
> Inspirado no *estilo* dos RPGs de batalha por turnos com muito efeito visual. Todo personagem, monstro, nome e arte são originais.

---

## 1. Conceito

Três amigos da vida real sempre sonharam em ser personagens de videogame. Numa noite, jogando juntos na mesma casa, os três pegam no sono **ao mesmo tempo** e acordam **dentro de um sonho que é um jogo**: *Fantasia Final*. Eles mantêm as lembranças da vida real, as piadas e a personalidade.

**Objetivo:** descobrir quem está corrompendo o mundo do sonho e, no fim, decidir se querem mesmo acordar.

## 2. Personagens principais

Os visuais são **inspirados**, só um pouco parecidos, nunca uma cópia de pessoas reais.

| Personagem | Papel | Personalidade | Visual (inspirado) |
|---|---|---|---|
| **Neymur** | Longa distância e buffs | Brincalhão, confiante, adora comemorar | Pele morena, cabelo moicano com pontas loiras |
| **Letron** | Corpo a corpo bruto | Líder, protetor, competitivo | Pele negra, alto e forte, barba, faixa na cabeça |
| **Byle** | Suporte que pode causar dano alto | Calma, sarcástica, criativa | Pele clara, cabelo escuro com raiz verde, roupas largas |

### 2.1 Classes (escolha **permanente** no início do jogo)

São 3 classes por personagem, 27 combinações de time. Cada classe muda o visual, as habilidades e a arma.

**Neymur**
| Classe | Forte | Fraco |
|---|---|---|
| Arqueiro | Equilibrado; flechas elementais; chuva de flechas | Não se destaca em nada específico |
| Sniper | Dano enorme em 1 alvo; críticos; *Mirar* e disparar | Fraco contra grupos |
| Estilinguero | Status (atordoar, veneno, cegar); ricochete; acelera o time | Dano baixo |

**Letron**
| Classe | Forte | Fraco |
|---|---|---|
| Espartano | Tanque: escudo, provocar, defesa do grupo | Dano médio |
| Viking | Dano em área; **fúria** (mais dano quanto menos vida) | Defesa baixa |
| Lutador (MMA) | Combos de muitos golpes, contra-ataque, soco inglês e luvas | Depende de buffs |

**Byle**
| Classe | Forte | Fraco |
|---|---|---|
| Enfermeira | Melhor cura, reviver, limpar status | Pouco dano |
| Maga | Magia elemental de alto dano em área | Muita mana, pouca vida |
| Bruxa | Maldições, drenar vida, veneno em área, sono | Cura pouco |

**Equilíbrio:** cada classe é boa em uma coisa e fraca em outra, e os 3 personagens cobrem papéis diferentes. Nenhum é obrigatório e nenhum é dispensável.

### 2.2 Ataque em Equipe
Uma barra enche quando o time ataca e recebe dano. Quando ela fica cheia, qualquer herói pode usar o **Ataque em Equipe**. O nome e o efeito mudam conforme a combinação de classes. Exemplos: *Falange Sagrada*, *Tempestade Sombria*, *Nocaute Arcano*.

## 3. Mascotes
- O mascote é o **4º membro**, mas fica **fora da batalha** (na reserva) por padrão.
- Entra **no lugar de um herói caído** (de graça) ou numa **troca** (gasta o turno de quem sai).
- **Não ataca**: só usa buffs, cura leve, escudo, analisar inimigo, roubar e fugir.
- Tem **cerca de 1/3 da vida** de um herói.
- Cada mascote dá um **buff passivo permanente** e básico ao grupo enquanto está equipado.
- Os mascotes são encontrados pelo mundo e trocados no **Cantinho dos Mascotes**, em casa.
- *Futuro:* nível de amizade (o buff melhora com o tempo) e habilidade de mapa para puzzles (cavar, iluminar, voar).

| Mascote | Passiva | Como conseguir |
|---|---|---|
| Pudim (gatinho) | +5% de vida máxima | Começa com ele |
| Faísca (vagalume) | +8% de mana máxima | Vencer a Gruta Úmida |
| Bolota (esquilo) | +15% de ouro | Vencer a Trilha dos Esquilos |

## 4. História

**Abertura (mundo real):** os três estão no sofá, jogando e brincando sobre quem seria o melhor personagem. Eles vão pegando no sono…

**O sonho:** acordam numa **casa de madeira velha, pequena e vazia**. O mundo do sonho era pacífico e não tinha monstros, até que **um ser** começou a espalhar **Sementes Sombrias**. Animais, plantas e até pedras que eram normais se transformaram em monstros que atacam qualquer ser vivo.

**Vilão: o Corruptor de Sementes.** É uma figura encapuzada que planta as sementes roxas. **Reviravolta:** ao longo do jogo surgem pistas (uma voz familiar, piadas internas que só os três conheciam). No final descobrimos que o Corruptor é o **"lado sombrio" dos próprios amigos**, nascido de uma briga antiga na vida real que eles nunca resolveram. Para vencê-lo, eles precisam fazer as pazes com o passado. Escolha final: acordar ou ficar no sonho.

**Capítulos (regiões):** Floresta Inicial → Pântano → Montanhas Geladas → Deserto → Vulcão → Ruínas → Cidade Abandonada → Céu de Nuvens → Reino do Pesadelo.

## 5. Monstros
- **Níveis com visual diferente**, em 3 estágios:
  - **Nv 1–4:** fofinho e pequeno.
  - **Nv 5–9:** maior, com galhos e espinhos, cara de bravo.
  - **Nv 10+:** brutal, com olhos brilhando e partículas roxas de corrupção.
- **Técnica:** o monstro é desenhado em **partes**, e os estágios altos **adicionam peças** (galhos, chifres, dentes, aura).
- **Meta:** cerca de **100 espécies** no Bestiário (umas 25 famílias × 4 variantes de elemento ou região), mais as versões **raras**.
- **Fraquezas e resistências elementais:** fogo, gelo, raio, natureza, sombra e luz.

## 6. Equipamentos
| Espaço | Visual? | Observação |
|---|---|---|
| Chapéu | **Sim**, aparece no personagem | Substitui o chapéu padrão da classe |
| Roupa (armadura inteira) | **Sim**, muda as cores e os detalhes | |
| Arma | Sim, é a arma da classe | Cada classe usa um tipo de arma |
| Acessório | Não | |
| Broches (2 a 4 encaixes) | Não | Atributos, buffs e resistências |

- **Itens "quase quebrados", mas equilibrados.** Exemplo: *Coroa do Glutão*, +60% de ataque e −50% de defesa.
- **Melhorias de +1 a +5** na Bancada de Forja, com ouro e Fragmentos de Sonho.
- **Raridade:** comum, raro, épico, lendário. Quanto melhor o item, mais difícil a quest.

## 7. A Casa (base)
- **Viagem para casa** a qualquer momento fora de batalha (botão ou tecla **H**). Uma cena curta mostra os três entrando.
- **Salvar só na cama**, que também recupera toda a vida e mana.
- A casa evolui conforme o progresso:
  1. Vazia, com teto furado e só a cama.
  2. **Baú** (inventário e equipamentos).
  3. **Estante do Bestiário**.
  4. **Bancada de Forja** (melhorias).
  5. **Parede de Troféus** (conquistas) e **Cantinho dos Mascotes**.
  6. Teto consertado e decoração.
- Objetos da vida real aparecem com o tempo (controle de videogame, bola de basquete…).

## 8. Mundo, quests e lojas
- Mapa grande em 9 regiões, cada uma com chefe, puzzles próprios, baús e segredos.
- Quests principais e secundárias; recompensas melhores vêm de quests mais difíceis.
- Lojas em vilas e acampamentos: comidas (Pão de Queijo, Coxinha, Brigadeiro, Açaí, Guaraná), poções, materiais e equipamentos.
- **Duração:** de 10 a 15 horas na história principal, mais de 20 horas para completar tudo.

## 9. Sistemas extras
- **Conquistas** (cerca de 50 no jogo final).
- **Bestiário** com o número de vistos e derrotados.
- **Diálogos engraçados** entre os três.
- **Dificuldades:** Fácil, Normal, Difícil e Pesadelo.
- **New Game+**: recomeçar com os itens e escolher outras classes.
- **Derrota não é game over:** "vocês acordam na cama da casa", perdendo 10% do ouro.

## 10. Controles (PC)
| Tecla | Ação |
|---|---|
| Mouse | Tudo é clicável |
| 1–9 | Habilidades / comandos na batalha |
| Espaço / Enter | Avançar diálogo, confirmar |
| Esc | Voltar / fechar menus |
| H | Viajar para casa |
| I | Equipamentos e inventário |
| M | Mapa |

## 11. Tecnologia
- **Web (TypeScript)**, empacotado em **um único arquivo HTML** que roda offline no navegador do PC.
- No polimento final: empacotar como **.exe** (Electron) e preparar para a Steam.
- Arte 100% **vetorial (SVG) gerada por código**, que escala sem perder qualidade em qualquer monitor.
- Resolução lógica de 1600×900 (16:9), que escala para a janela.

## 11.1 Direção de arte (decisões aprovadas)
- **Heróis:** estilo v3 (contorno grosso, sombreado em degradê, olhos grandes de anime), com armas únicas e detalhadas para cada um:
  - Neymur: Arco Canarinho.
  - Letron: Lança e Aspis do Rei.
  - Byle: Cajado Lua Sussurrante.
- **Monstros:** acabamento "profissional" e a aparência muda por nível (1 / 5 / 10+):
  - Slime de gel translúcido com olhos-globo e bocarra de gosma.
  - Arbusto de folhas individuais, olhos em nós de madeira e boca de fenda com lascas.
- **Batalha:** câmera alta (o chão ocupa ~3/4 da tela). Os heróis ficam em diagonal: o da esquerda mais perto da câmera e o da direita mais longe.
- **Mundo aberto, câmera de cima:**
  - **Modelo A (câmera mais perto):** áreas de exploração (florestas, trilhas, cavernas por fora, masmorras abertas).
  - **Modelo B (câmera mais alta, mais mundo na tela):** vilas, cidades e grandes áreas abertas.
- **Lugares internos** (casas, cômodos, lojas, a casa velha): visão de lado/3-4 em camadas, como na imagem `v5-3-exploracao-mundo.png`. Ao passar por uma porta a tela escurece e troca de visão.
- Imagens de referência em `docs/mockups/` (v4, v5, v6).

## 12. Plano de etapas
| Etapa | Conteúdo | Status |
|---|---|---|
| 0 | Documento de design | ✅ |
| 1 | Sistema de batalha: 9 classes, elementos, status, mascote, monstros com 3 estágios visuais, Ataque em Equipe | ✅ |
| 2 | XP, níveis, equipamentos (chapéu, roupa, arma, acessório, broches), melhorias, inventário | ✅ |
| 3 | Abertura, escolha de classes, casa evolutiva, save na cama, viagem para casa | ✅ |
| 4 | Floresta Inicial explorável (mapa andável), puzzles, baús, quests, chefe completo | ⏳ |
| 5+ | Novas regiões até ~100 monstros e o final com a reviravolta | ⏳ |
| Final | Sons, músicas, balanceamento, dificuldades, New Game+, .exe | ⏳ |
