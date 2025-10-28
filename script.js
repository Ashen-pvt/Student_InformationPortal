// Dark/Light Mode Toggle
document.addEventListener('DOMContentLoaded', function() {
    const modeToggle = document.getElementById('modeToggle');
    if (modeToggle) {
        modeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                modeToggle.textContent = '☀️ Light Mode';
                document.querySelector('footer').classList.remove('bg-light');
                document.querySelector('footer').classList.add('bg-dark', 'text-light');
            } else {
                modeToggle.textContent = '🌙 Dark Mode';
                document.querySelector('footer').classList.remove('bg-dark', 'text-light');
                document.querySelector('footer').classList.add('bg-light');
            }
            
            // Save preference to localStorage
            localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
        });
        
        // Check for saved dark mode preference
        const darkMode = localStorage.getItem('darkMode') === 'true';
        if (darkMode) {
            document.body.classList.add('dark-mode');
            modeToggle.textContent = '☀️ Light Mode';
            document.querySelector('footer').classList.remove('bg-light');
            document.querySelector('footer').classList.add('bg-dark', 'text-light');
        }
    }
    
    // Set active navigation link
    const currentPage = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});