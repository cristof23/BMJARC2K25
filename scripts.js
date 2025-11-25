document.addEventListener('DOMContentLoaded', () => {
    
    // =========================================================
    // 1. FUNCIONALIDAD DEL CARRUSEL (3 IMÁGENES)
    // =========================================================

    const carouselModule = document.querySelector('.carousel-container-fire'); 
    const dataTrack = document.querySelector('.carousel-track-fire');
    const frames = Array.from(document.querySelectorAll('.slide-frame-fire'));
    
    const frameCount = frames.length; // Espera 3 imágenes
    let currentFrameIndex = 0;
    
    // Función fiable para obtener el ancho basado en el módulo principal
    const getSlideWidth = () => {
        return carouselModule ? carouselModule.clientWidth : 0;
    };
    
    // Función para mover el carrusel
    const executeFrameTransition = () => {
        if (frameCount === 0) return;

        const slideWidth = getSlideWidth(); 
        
        currentFrameIndex = (currentFrameIndex + 1) % frameCount; 
        
        // Aplica la traducción (movimiento)
        dataTrack.style.transform = `translateX(-${currentFrameIndex * slideWidth}px)`;
    };

    // Movimiento automático cada 3600ms (tranquilo)
    const transitionInterval = 3600; 
    if (frameCount > 0) {
        // INICIA LA TRANSICIÓN AUTOMÁTICA
        setInterval(executeFrameTransition, transitionInterval);
    }

    // Gestión de Redimensionamiento (Corrige la posición)
    const handleResize = () => {
        if (frameCount > 0) {
            const currentFrameWidth = getSlideWidth();
            dataTrack.style.transform = `translateX(-${currentFrameIndex * currentFrameWidth}px)`;
        }
    };
    
    window.addEventListener('resize', handleResize);
    
    // Asegura la posición inicial correcta al cargar
    setTimeout(handleResize, 50); 
});