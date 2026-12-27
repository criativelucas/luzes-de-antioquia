# A Luz de Antioquia

Cozy game 3D sobre a igreja de Antioquia da Síria, a cidade de Atos 11 onde os discípulos foram chamados cristãos pela primeira vez.

**Jogar:** https://criativelucas.github.io/luzes-de-antioquia/

- Menu inicial, introdução em 6 cenas (os primeiros discípulos desembarcam no Orontes e chegam à casa de Cloé) e tutorial guiado com setas
- Diário único em forma de caderno (Hoje, Lugares, Pessoas, Cartas, Relíquias, Selos) e um bilhete na tela com o próximo passo
- 9 lugares com 4 metas cada, medalhão e relíquia ao completar
- Estante de rolos: 22 pessoas com pedidos próprios e 22 rolos das Escrituras que a igreja já tinha para indicar
- Feira do cais com ofertas que mudam todo dia e 12 enfeites para colocar onde quiser na cidade
- História em 5 capítulos (Atos 11–15) com a despedida de Barnabé e Saulo no cais, cartas da viagem, volta e epílogo
- Relíquias: 40 objetos em 9 coleções, modelados em 3D para girar e ler. Chegam com a história e as cartas da viagem, nos embrulhos do mascate do cais (moedas, sem repetidas) e em achados que brilham pela cidade. A cada ágape um irmão conta a memória de uma relíquia; memórias relacionadas revelam conexões. Cada memória indica se vem do relato bíblico, do contexto histórico ou se é reconstituição ficcional
- Livro 2: a separação de Paulo e Barnabé, a segunda viagem com Silas e Timóteo, cartas de Listra, Trôade, Filipos e Corinto
- Relíquias com 20 mini-puzzles, linha do tempo, mapas, fotos reais, leitura em voz alta e cartão para compartilhar
- Igrejas irmãs para sustentar pelo píer, marcos de comunhão a cada 100 ✦, sequência de missões que rende um embrulho, mestria nos mini-games
- Instalável como app (PWA) e jogável offline depois da primeira visita
- Selos de conquista, calendário da estação, rebanho no monte Sílpio, crianças correndo atrás das pombas e save exportável por código
- Iluminação de época: lamparinas de óleo de barro, sem lâmpadas nem sinos de igreja
- Ciclo de dia e noite, quatro estações com chuva, cores próprias e uma festa por estação
- Moradores com pedidos de oração, pão, consolo e ensino; ágape no pátio ao entardecer
- O local de reunião cresce em 4 níveis, da Casa de Cloé à Grande casa de Antioquia; quem não cabe espera no portão
- Moedas, mercado no cais e oficinas (banca de peixe, forno, tecelagem, olaria, copistas, lagar) onde os irmãos trabalham e produzem a cada amanhecer
- Faixa de notícias com o que acontece na cidade, no império e na viagem missionária, e um pregoeiro que lê as notícias na rua das colunas
- Evangelismo: converse com quem passa no cais (mercador, ancião, soldado, filósofo, viúva, escravo). Quem se interessa vira curioso; depois de 2 ágapes, pede o batismo e entra para a igreja
- Eventos da cidade: caravana de Palmira com camelos, legião romana em marcha, cortejo de casamento com dança e incêndio com mini-game de corrente de baldes
- Personagens em estilo presépio: corpo arredondado, túnica com manto aberto, faixa amarrada, cabelo, barba, tiara e véu
- Interface ilustrada: caderno de couro, placas de madeira, faixa de tecido, medalhões de mosaico, 48 ícones, 24 retratos e 9 vinhetas em aquarela (pasta `art/`, imagens geradas no Google Flow)
- Acabamento de pintura na cidade: filtro de pinceladas, traço de nanquim e cores de aquarela nas qualidades média e alta
- Arraste para girar a cidade inteira; rio com reflexo, refração, leito e cardumes de peixes
- Mini-games encenados na própria cidade: pesca de boia no píer, forno, colheita de azeitonas com cesto, tear, copista, carga do barco, lamparinas da rua e hinos no pátio
- Qualidade gráfica alta, média ou leve, com escolha automática pelo aparelho e ajuste se o jogo ficar lento
- Cartas com histórias e versículos de Atos 11 a 15
- Música e sons gerados pelo próprio jogo com Web Audio, sem arquivos de áudio
- Cidade viva: moradores trabalhando, mercadores, crianças brincando, burrico, gatos, pombas, barcos, patos e peixes no Orontes
- Céu e luz: sombras de nuvens, lua e estrelas, névoa no rio ao amanhecer, arco-íris depois da chuva, janelas acendendo aos poucos
- Antioquia histórica: mosaico no pátio da igreja, muralha no monte Sílpio, ponte de pedra, aqueduto e templo de Zeus
- Histórias de moradores, visitas de Ágabo e Pedro, cartas de Paulo e Barnabé durante a viagem e um álbum da comunidade
- Passeio automático da câmera e modo foto com desfoque de miniatura

Os versículos são traduções livres, citados pela referência.

## Desenvolvimento

Tudo fica num arquivo só, feito com Three.js. `luzes-de-antioquia.html` é a fonte; depois de editar, rode `./build.sh` para gerar o `index.html` publicado.
