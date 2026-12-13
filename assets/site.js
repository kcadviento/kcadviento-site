        // Dark Mode
        function toggleTheme() {
            const html = document.documentElement;
            const current = html.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
            document.getElementById('themeBtn').textContent = next === 'dark' ? '☀️' : '🌙';
        }
        // Restore saved theme
        (function() {
            const saved = localStorage.getItem('theme');
            if (saved) {
                document.documentElement.setAttribute('data-theme', saved);
                document.getElementById('themeBtn').textContent = saved === 'dark' ? '☀️' : '🌙';
            }
        })();

        // Sticky nav on scroll
        let lastScroll = 0;
        const nav = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                nav.classList.add('visible');
            } else {
                nav.classList.remove('visible');
            }
            lastScroll = window.scrollY;
        });

        // Scroll animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

        // Previous experience toggle
        function togglePrevious() {
            const roles = document.getElementById('previousRoles');
            const btn = document.querySelector('.previous-toggle');
            roles.classList.toggle('open');
            btn.classList.toggle('open');
        }
