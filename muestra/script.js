document.addEventListener('DOMContentLoaded', () => {
    // ------------------------------------------
    // Scroll Reveal (animación al hacer scroll)
    // ------------------------------------------
    function reveal() {
        var reveals = document.querySelectorAll(".reveal");
        for (var i = 0; i < reveals.length; i++) {
            var windowHeight = window.innerHeight;
            var revealTop = reveals[i].getBoundingClientRect().top;
            var revealPoint = 150; // Cuando el elemento está a 150px de la parte inferior de la ventana

            if (revealTop < windowHeight - revealPoint) {
                reveals[i].classList.add("active");
            } else {
                reveals[i].classList.remove("active");
            }
        }
    }

    window.addEventListener("scroll", reveal);
    reveal(); // Ejecutar una vez al cargar para elementos ya visibles

    // ------------------------------------------
    // Filtrado de Proyectos
    // ------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remover 'active' de todos los botones y añadirlo al clicado
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const category = button.dataset.category; // Obtener la categoría del botón

            projectCards.forEach(card => {
                const cardCategory = card.dataset.category;
                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'flex'; // Mostrar la tarjeta (usamos flex en CSS)
                    // Opcional: añadir una animación de aparición/desaparición
                    card.style.animation = 'fadeIn 0.5s ease-out';
                } else {
                    card.style.display = 'none'; // Ocultar la tarjeta
                    card.style.animation = 'none';
                }
            });
        });
    });

    // Pequeña animación para el filtrado (añadir al CSS)
    const styleSheet = document.styleSheets[0];
    const fadeInKeyframes = `@keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }`;
    styleSheet.insertRule(fadeInKeyframes, styleSheet.cssRules.length);

});