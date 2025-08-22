// Mobile Menu Fix for YJP Dania Beach
(function() {
    'use strict';
    
    function waitForElements() {
        var menuBtn = document.getElementById('menu-btn');
        var menu = document.getElementById('backmenu');
        
        if (menuBtn && menu) {
            setupMobileMenu(menuBtn, menu);
        } else {
            // Try again in 500ms
            setTimeout(waitForElements, 500);
        }
    }
    
    function setupMobileMenu(menuBtn, menu) {
        // Force hide menu on mobile initially
        if (window.innerWidth <= 991) {
            menu.style.display = 'none';
        }
        
        // Create new button to avoid conflicts
        var newBtn = menuBtn.cloneNode(true);
        menuBtn.parentNode.replaceChild(newBtn, menuBtn);
        
        // Add click handler
        newBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            if (window.innerWidth <= 991) {
                if (menu.style.display === 'none' || menu.style.display === '') {
                    // Show menu
                    menu.style.display = 'block';
                    menu.style.position = 'absolute';
                    menu.style.top = '100%';
                    menu.style.left = '0';
                    menu.style.right = '0';
                    menu.style.backgroundColor = 'white';
                    menu.style.zIndex = '9999';
                    menu.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
                } else {
                    // Hide menu
                    menu.style.display = 'none';
                }
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 991) {
                if (!newBtn.contains(e.target) && !menu.contains(e.target)) {
                    menu.style.display = 'none';
                }
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 991) {
                menu.style.display = '';
                menu.style.position = '';
                menu.style.backgroundColor = '';
                menu.style.zIndex = '';
                menu.style.boxShadow = '';
            } else {
                menu.style.display = 'none';
            }
        });
        
        // Close menu when clicking menu items
        var menuLinks = menu.querySelectorAll('a');
        for (var i = 0; i < menuLinks.length; i++) {
            menuLinks[i].addEventListener('click', function() {
                if (window.innerWidth <= 991) {
                    menu.style.display = 'none';
                }
            });
        }
    }
    
    // Start when page loads
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', waitForElements);
    } else {
        waitForElements();
    }
})();
