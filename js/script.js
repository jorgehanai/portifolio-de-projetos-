// Tailwind config
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'primary': '#03a9f4',
                'secondary': '#01579b',
                'accent': '#ffcc80',
                'text-dark': '#1f2937',
            }
        }
    }
};

/**
 * Alterna entre seções
 * @param {string} sectionId
 */
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('hidden');
        section.classList.remove('animate-fadeIn');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    const targetSection = document.getElementById(sectionId);
    if(targetSection) {
        targetSection.classList.remove('hidden');
        targetSection.classList.add('animate-fadeIn');
    }

    const targetLink = document.querySelector(`.nav-link[data-section='${sectionId}']`);
    if(targetLink) targetLink.classList.add('active');

    history.pushState(null, '', `#${sectionId}`);
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    const initialHash = window.location.hash.substring(1) || 'home';
    showSection(initialHash);
});
