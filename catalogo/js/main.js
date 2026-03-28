import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

// Espera que a página termine de carregar para manipular a interface
document.addEventListener('DOMContentLoaded', () => {
    // Lê o nome e imagem do perfil salvo em localStorage
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        // Garante que a URL da imagem começa com barra, para r src funcionar de qualquer pasta
        const normalizedImage = imagemPerfil.startsWith('/') ? imagemPerfil : `/${imagemPerfil}`;

        // Atualiza o nome e a imagem do perfil na barra de navegação
        if (kidsLink) kidsLink.textContent = nomePerfil;
        if (profileIcon) profileIcon.src = normalizedImage;
    }

    const container = document.getElementById('main-content');
    
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});
