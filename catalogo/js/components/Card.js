// Importa funções utilitárias de outros arquivos para usar aqui
import { getYouTubeId, getRandomMatchScore, getRandomDuration, getRandomAgeBadge } from '../utils.js';

// Cria um cartão de filme com imagem, vídeo e controles
export function createCard(item) {
    // Cria a div principal do cartão e ajusta a classe
    const card = document.createElement('div');
    card.className = 'movie-card';

    // Se já existe progresso no item, adiciona classe extra para mostrar barra
    if (item.progress) {
        card.classList.add('has-progress');
    }

    // Cria a imagem do filme
    const img = document.createElement('img');
    img.src = item.img;                    // caminho para a imagem no item
    img.alt = `Movie cover`;              // texto alternativo para acessibilidade

    // Cria iframe do vídeo que vai reproduzir o trailer (inicialmente vazio)
    const iframe = document.createElement('iframe');
    iframe.frameBorder = "0";            // sem borda
    iframe.allow = "autoplay; encrypted-media";  // permite autoplay se o navegador aceitar

    // Pega só o ID do YouTube usando utilitário
    const videoId = getYouTubeId(item.youtube);

    // Insere iframe e imagem dentro do cartão (a imagem fica por cima)
    card.appendChild(iframe);
    card.appendChild(img);

    // Escolhe um selo de idade aleatório (A16 ou 16)
    const ageBadge = getRandomAgeBadge();

    // Cria o bloco de detalhes do cartão com botões e informação
    const details = document.createElement('div');
    details.className = 'card-details';
    details.innerHTML = `
        <div class="details-buttons">
            <div class="left-buttons">
                <button class="btn-icon btn-play-icon"><i class="fas fa-play" style="margin-left:2px;"></i></button>
                ${item.progress ? '<button class="btn-icon"><i class="fas fa-check"></i></button>' : '<button class="btn-icon"><i class="fas fa-plus"></i></button>'}
                <button class="btn-icon"><i class="fas fa-thumbs-up"></i></button>
            </div>
            <div class="right-buttons">
                <button class="btn-icon"><i class="fas fa-chevron-down"></i></button>
            </div>
        </div>
        <div class="details-info">
            <span class="match-score">${getRandomMatchScore()}% relevante</span>
            <span class="age-badge ${ageBadge.class}">${ageBadge.text}</span>
            <span class="duration">${getRandomDuration(item.progress)}</span>
            <span class="resolution">HD</span>
        </div>
        <div class="details-tags">
            <span>Empolgante</span>
            <span>Animação</span>
            <span>Ficção</span>
        </div>
    `;

    // Adiciona a seção de detalhes ao cartão
    card.appendChild(details);

    // Se o item tem progresso (ex. 50%), desenha a barra de progresso
    if (item.progress) {
        const pbContainer = document.createElement('div');
        pbContainer.className = 'progress-bar-container';
        const pbValue = document.createElement('div');
        pbValue.className = 'progress-value';
        pbValue.style.width = `${item.progress}%`; // largura da barra representando o progresso
        pbContainer.appendChild(pbValue);
        card.appendChild(pbContainer);
    }

    // Variável para armazenar temporizador de hover
    let playTimeout;

    // Quando mouse entra no cartão
    card.addEventListener('mouseenter', () => {
        const rect = card.getBoundingClientRect(); // posição do cartão
        const windowWidth = window.innerWidth;     // largura da tela

        // Ajusta origem do popup para não sair da tela
        if (rect.left < 100) {
            card.classList.add('origin-left');
        } else if (rect.right > windowWidth - 100) {
            card.classList.add('origin-right');
        }

        // Espera 600ms para começar o vídeo (não começa instantâneo)
        playTimeout = setTimeout(() => {
            iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&modestbranding=1&loop=1&playlist=${videoId}`;
            iframe.classList.add('playing');
            img.classList.add('playing-video');
        }, 600);
    });

    // Quando mouse sai do cartão
    card.addEventListener('mouseleave', () => {
        clearTimeout(playTimeout);  // cancela se ainda não começou
        iframe.classList.remove('playing');
        img.classList.remove('playing-video');
        iframe.src = "";          // limpa o vídeo para parar reprodução
        card.classList.remove('origin-left');
        card.classList.remove('origin-right');
    });

    // Retorna o cartão pronto para ser usado na página
    return card;
}
