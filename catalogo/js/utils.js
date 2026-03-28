// Recebe uma URL do YouTube e retorna apenas o ID do vídeo (usado no iframe)
export function getYouTubeId(url) {
    if (!url) return "7RUA0IOfar8"; // valor padrão se não tiver URL
    if (url.includes('v=')) {
        // URL tipo watch?v=...
        return url.split('v=')[1].split('&')[0];
    }
    // URL tipo /embed/ID ou /watch/ID
    return url.split('/').pop();
}

// Gera um número aleatório entre 80 e 99 para mostrar "X% relevante"
export function getRandomMatchScore() {
    return Math.floor(Math.random() * 20 + 80);
}

// Retorna duração fictícia: se já começou a série filme mostra "10 temporadas", senão mostra horas e minutos
export function getRandomDuration(hasProgress) {
    return hasProgress ? '10 temporadas' : '2h ' + Math.floor(Math.random() * 59) + 'm';
}

// Escolhe uma etiqueta de idade aleatória para exibir no card
export function getRandomAgeBadge() {
    return Math.random() > 0.5 ? { text: 'A16', class: 'red-accent' } : { text: '16', class: '' };
}
