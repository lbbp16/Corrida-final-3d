# Corrida 3D

Jogo de corrida 3D no navegador, feito com Three.js. Pista fechada com curvas, relevo, túneis, prédios, arquibancadas, obstáculos e colisões. Funciona no celular e no teclado.

## Como jogar

- Botões na tela: ‹ › para virar, Acelerar e Freio.
- Teclado: setas (ou A/D para virar, W/S para acelerar e frear). Enter para começar.
- Se ninguém entrar na sala ao largar, cinco bots correm com você.

## Como abrir

Abra o arquivo `index.html` no navegador, ou ative o GitHub Pages em
Settings > Pages > Deploy from a branch > main / (root).

## Multiplayer

Um jogador toca em "Criar sala nova" e manda o código de 4 caracteres para os amigos.
Os outros digitam o código e entram. Não precisa de servidor próprio: os celulares
se conectam direto entre si usando PeerJS (com o serviço público gratuito de
conexão). Quem criou a sala é o anfitrião, e a corrida começa quando qualquer um tocar em Largar.

Se alguém não conseguir conectar, a rede pode estar bloqueando a conexão direta
(algumas operadoras fazem isso). Nesse caso, tente de novo ou use outra rede.

## Tecnologia

- Three.js r128 (via cdnjs)
- HTML, CSS e JavaScript em um único arquivo
