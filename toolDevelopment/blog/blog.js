        // Sample blog posts data
const blogPosts = [
    {
        id: 1,
        title: "How to Prevent Diabetes: A Guide with Risk Calculator",
        // excerpt: "Exploring how AI is revolutionizing industries and creating new opportunities for innovation and growth in the modern business landscape.",
        image: "../images/image1.jpg",
        date: "2024-08-15",
        category: "Health",
        link: "./articles/article1.html"
    },
    {
        id: 2,
        title: "Best Foods to Prevent Diabetes Naturally",
        // excerpt: "Best practices and architectural patterns for developing web applications that can handle millions of users efficiently.",
        image: "../images/image2.jpg",
        date: "2024-08-10",
        category: "Diabetes",
        link: "./articles/article2.html"
    },
    {
        id: 3,
        title: "10 Proven Ways to Prevent Type 2 Diabetes Naturally | Diabetes Risk Predictor",
        // excerpt: "Comprehensive guide to modern digital marketing techniques that drive engagement and convert visitors into customers.",
        image: "../images/image3.jpg",
        category: "Health",
        link: "./articles/article3.html"
    },
    {
        id: 4,
        title: "Early Signs of Diabetes You Should Never Ignore",
        // excerpt: "How companies are adapting to distributed teams and the tools that make remote collaboration successful.",
        image: "../images/image4.jpg",
        date: "2024-08-05",
        category: "Health",
        link: "./articles/article4.html"
    },
    {
        id: 5,
        title: "Best Exercises for Preventing and Managing Diabetes",
        image: "../images/image5.jpg",
        date: "2024-08-02",
        category: "Health Exercises",
        link: "./articles/article5.html"
    },
    {
        id: 6,
        title: "Best Diet Plan for Diabetes Prevention | Diabetes Risk Predictor",
        image: "../images/image6.jpg",
        date: "2024-07-30",
        category: "Health",
        link: "./articles/article6.html"
    },
    {
        id: 7,
        title: "Healthy Snacks for Diabetes Prevention",
        image: "../images/image7.jpg",
        date: "2023-11-28",
        category: "Health",
        link: "./articles/article7.html"
    },
    {
        id: 8,
        title: "Diabetes-Friendly Breakfast Ideas",
        image: "../images/image8.jpg",
        date: "2024-07-25",
        category: "Diabetes Breakfast",
        link: "./articles/article8.html"
    },
    {
        id: 9,
        title: "WHO Recommendations for Preventing Diabetes",
        image: "../images/image9.jpg",
        date: "2024-07-22",
        category: "Health WHO",
        link: "./articles/article9.html"
    }
];

        let filteredPosts = [...blogPosts];
        let currentTheme = localStorage.getItem('theme') || 'light';

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            setTheme(currentTheme);
            displayPosts(filteredPosts);
            setupSearchInput();
        });

        // Theme toggle functionality
        function toggleTheme() {
            currentTheme = currentTheme === 'light' ? 'dark' : 'light';
            setTheme(currentTheme);
            localStorage.setItem('theme', currentTheme);
        }

        function setTheme(theme) {
            document.documentElement.setAttribute('data-theme', theme);
            const themeToggle = document.querySelector('.theme-toggle');
            themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
        }

        // Search functionality
        function setupSearchInput() {
            const searchInput = document.getElementById('searchInput');
            searchInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    searchPosts();
                }
            });

            // Real-time search
            searchInput.addEventListener('input', function() {
                debounce(searchPosts, 300)();
            });
        }

        function searchPosts() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
            
            if (searchTerm === '') {
                filteredPosts = [...blogPosts];
            } else {
                filteredPosts = blogPosts.filter(post => 
                    post.title.toLowerCase().includes(searchTerm) ||
                    // post.excerpt.toLowerCase().includes(searchTerm) ||
                    post.category.toLowerCase().includes(searchTerm)
                );
            }

            displayPosts(filteredPosts);
        }

        // Debounce function for search input
        function debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        }

        // Display posts function
        function displayPosts(posts) {
            const blogGrid = document.getElementById('blogGrid');
            const noResults = document.getElementById('noResults');
            const loading = document.getElementById('loading');

            // Show loading
            loading.classList.add('show');
            blogGrid.innerHTML = '';
            noResults.style.display = 'none';

            // Simulate loading time for better UX
            setTimeout(() => {
                loading.classList.remove('show');

                if (posts.length === 0) {
                    noResults.style.display = 'block';
                    return;
                }

                posts.forEach(post => {
                    const postCard = createPostCard(post);
                    blogGrid.appendChild(postCard);
                });
            }, 300);
        }

        // Create post card function
        function createPostCard(post) {
            const card = document.createElement('div');
            card.className = 'blog-card';
            card.innerHTML = `
                <img src="${post.image}" alt="${post.title}" class="blog-image">
                <div class="blog-content">
                    <div class="blog-meta">
                        <span class="blog-category">${post.category}</span>
                        <span class="blog-date">${formatDate(post.date)}</span>
                    </div>
                    <h3 class="blog-title">${post.title}</h3>
                    <a href="${post.link}" class="read-more-btn">Read More</a>
                </div>
            `;
            return card;
        }


        // Format date function
        function formatDate(dateString) {
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            return new Date(dateString).toLocaleDateString(undefined, options);
        }

        // Read more function - redirects to blog post page
        function readMore(postId, event) {
            const post = blogPosts.find(p => p.id === postId);
            if (post) {
                // For demo purposes, we'll redirect to a URL structure
                // You can customize this URL pattern to match your app's routing
                
                // Option 1: Direct navigation (default behavior, no need to prevent)
                // The link href="/blog/${postId}" will handle this
                
                // Option 2: Custom navigation with JavaScript (uncomment if needed)
                // event.preventDefault();
                // window.location.href = `/blog/${postId}`;
                
                // Option 3: Open in new tab (uncomment if needed)
                // event.preventDefault();
                // window.open(`/blog/${postId}`, '_blank');
                
                // Option 4: Use history API for SPA routing (uncomment if needed)
                // event.preventDefault();
                // history.pushState({}, '', `/blog/${postId}`);
                // loadBlogPost(postId); // Your function to load the post content
                
                console.log(`Navigating to blog post: ${post.title} (ID: ${postId})`);
            }
        }

        // Add some animation on scroll (optional enhancement)
        function addScrollAnimation() {
            const cards = document.querySelectorAll('.blog-card');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, { threshold: 0.1 });

            cards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(card);
            });
        }

        // Call scroll animation after posts are loaded
        setTimeout(addScrollAnimation, 500);
