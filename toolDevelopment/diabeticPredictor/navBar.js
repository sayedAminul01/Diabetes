        let currentResults = {};
        let countdownInterval;
        let progressInterval;

        // Navigation functionality
        document.getElementById('navToggle').addEventListener('click', function() {
            const navMenu = document.getElementById('navMenu');
            const navToggle = document.getElementById('navToggle');
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Page navigation
        function showPage(pageId) {
            // Hide all pages
            const pages = document.querySelectorAll('.page, .page-content');
            pages.forEach(page => {
                page.classList.remove('active');
            });
        }
