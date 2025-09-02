// Timeline progress bar theo dõi scroll trong phạm vi #lich-su
        window.addEventListener('scroll', function() {
            const lichSuSection = document.getElementById('lich-su');
            const progressBar = document.querySelector('.timeline_progress-bar');
            
            if (!lichSuSection || !progressBar) return;
            
            const sectionTop = lichSuSection.offsetTop;
            const sectionHeight = lichSuSection.offsetHeight;
            const sectionBottom = sectionTop + sectionHeight;
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const windowHeight = window.innerHeight;
            
            // Kiểm tra xem có đang scroll trong phạm vi section không
            if (scrollTop + windowHeight > sectionTop && scrollTop < sectionBottom) {
                const scrollProgress = Math.max(0, Math.min(1, 
                    (scrollTop + windowHeight - sectionTop) / (sectionHeight + windowHeight)
                ));
                
                const maxHeight = sectionHeight * 0.8; // Giới hạn chiều cao tối đa
                const newHeight = scrollProgress * maxHeight;
                progressBar.style.height = newHeight + 'px';
                progressBar.style.display = 'block';
            }
        });

        function toggleMenu() {
            const navMenu = document.getElementById('nav-menu');
            const menuToggle = document.querySelector('.menu-toggle');
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        }

        function closeMenu() {
            const navMenu = document.getElementById('nav-menu');
            const menuToggle = document.querySelector('.menu-toggle');
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
        }

        // Đóng menu khi click ra ngoài
        document.addEventListener('click', function(event) {
            const navMenu = document.getElementById('nav-menu');
            const menuToggle = document.querySelector('.menu-toggle');
            const headerContainer = document.querySelector('.header-container');
            
            if (!headerContainer.contains(event.target) && !navMenu.contains(event.target)) {
                closeMenu();
            }
        });