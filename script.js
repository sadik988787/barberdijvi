// Smooth scroll reveal or other lightweight interactions
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Apply animation classes if needed later
    // For now, simple console log to verify load
    console.log('Barber Djivi script loaded');
});
