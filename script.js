document.querySelectorAll('.day').forEach(day => {
    // When mouse enters a day card
    day.addEventListener('mouseenter', () => {
        // Change background color smoothly
        day.style.backgroundColor = '#ffedf0'; // Soft blush pink
        day.style.transition = 'background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease';
        // Add scale-up effect
        day.style.transform = 'scale(1.05)';
        // Enhance box-shadow
        day.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.1)';
    });

    // When mouse leaves the day card
    day.addEventListener('mouseleave', () => {
        // Reset background color to default
        day.style.backgroundColor = '#ffe4e1'; // Soft blush pink
        // Reset scale and shadow
        day.style.transform = 'scale(1)';
        day.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.1)';
    });
});