import { createCard } from './Card.js';

// Cria um carrossel para cada categoria de filmes/séries
export function createCarousel(category) {
    // Seção principal do carrossel
    const section = document.createElement('div');
    section.className = 'slider-section';

    // Cabeçalho com título e pontos indicadores (decorativos)
    const header = document.createElement('div');
    header.className = 'slider-header';

    const title = document.createElement('h2');
    title.className = 'slider-title';
    title.innerText = category.title;  // Ex: "Épicos", "Séries"

    const indicators = document.createElement('div');
    indicators.className = 'slider-indicators';

    header.appendChild(title);
    header.appendChild(indicators);
    section.appendChild(header);

    // Linha onde os cards dos filmes serão inseridos
    const row = document.createElement('div');
    row.className = 'movie-row';

    category.items.forEach(item => {
        // Cria cartão de filme com createCard e anexa na linha
        const card = createCard(item);
        row.appendChild(card);
    });

    section.appendChild(row);
    return section;
}
