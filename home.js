document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start' // Aligns the top of the element to the top of the screen
            });
        }
    });
});
document.getElementById('viewBtn').addEventListener('click', function() {
    const marquee = document.getElementById('newsTicker');
    
    // 1. Make it visible
    marquee.style.visibility = 'visible';
    
    // 2. Start the movement
    marquee.start(); 
    
    // Optional: Change button text after clicking
    this.innerText = "Viewing Updates...";
});
document.getElementById('viewBtn').addEventListener('click', function() {
    const wrapper = document.getElementById('marqueeWrapper');
    const ticker = document.getElementById('newsTicker');
    
    // Show the marquee container
    wrapper.style.display = 'flex';
    
    // Smooth fade in
    setTimeout(() => {
        wrapper.style.opacity = '1';
    }, 10);

    // Start the marquee movement
    ticker.start();

    // Update button state
    this.innerHTML = "Updates Active";
    this.style.backgroundColor = "#28a745"; // Changes to green when active
});
document.addEventListener('DOMContentLoaded', () => {
    const viewBtn = document.getElementById('viewBtn');
    const newsGrid = document.querySelector('.news-grid');

    viewBtn.addEventListener('click', () => {
        // Toggle the active class to show/hide
        newsGrid.classList.toggle('active');

        // Optional: Change button text based on state
        if (newsGrid.classList.contains('active')) {
            viewBtn.innerHTML = 'Show Less <span>↑</span>';
        } else {
            viewBtn.innerHTML = 'View All <span>→</span>';
        }
    });
});