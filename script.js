
// Smooth navigation when visitors click menu links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
        console.log('Navigation:', this.textContent);
    });
});

// Welcome message in the browser console
console.log('Welcome to Lumière Studio!');
