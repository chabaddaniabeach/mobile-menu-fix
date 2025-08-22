/**
 * Mobile Menu Fix for Chabad CYP Theme
 * Host this file on GitHub Pages and include it in your site
 */

(function() {
    'use strict';
    
    console.log('Mobile menu fix loading...');
    
    function initMobileMenuFix() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initMobileMenuFix);
            return;
        }
        
        // Wait a bit more for the navigation to be processed by the original script
        setTimeout(function() {
            setupMobileMenu();
        }, 1000);
        
        // Backup attempt
        setTimeout(function() {
            setupMobileMenu();
        }, 3000);
    }
    
    function setupMobileMenu() {
        const menuBtn = document.getElementById('menu-btn');
        const menu = document.getElementById('backmenu');
        
        console.log('Setting up mobile menu...');
        console.log('Menu button found:', !!menuBtn);
        console.log('Back menu found:', !!menu);
        
        if (!menuBtn || !menu) {
            console.log('Menu elements not found, will retry...');
            return;
        }
        
        // Force initial state - hide menu on mobile
        function setInitialState() {
            if (window.innerWidth <= 991) {
                menu.style.display = 'none';
                menu.classList.remove('active', 'show');
                menuBtn.classList.remove('active');
            } else {
                menu.style.display = '';
                menu.classList.remove('active', 'show');
                menuBtn.classList.remove('active');
            }
        }
        
        // Set initial state
        setInitialState();
        
        // Remove any existing click handlers by cloning the button
        const newMenuBtn = menuBtn.cloneNode(true);
        menuBtn.parentNode.replaceChild(newMenuBtn, menuBtn);
        
        // Add our click handler
        newMenuBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('Menu button clicked, window width:', window.innerWidth);
            
            // Only handle mobile menu behavior
            if (window.innerWidth <= 991) {
                const isMenuHidden = menu.style.display === 'none' || 
                                   menu.style.display === '' || 
                                   !menu.classList.contains('active');
                
                if (isMenuHidden) {
                    // Show menu
                    console.log('Showing mobile menu');
                    menu.style.display = 'block';
                    menu.classList.add('active', 'show');
                    newMenuBtn.classList.add('active');
                    
                    // Add animation class if it exists
                    if (menu.classList.contains('back-menus')) {
                        menu.style.transition = 'all 0.3s ease';
                    }
                } else {
                    // Hide menu
                    console.log('Hiding mobile menu');
                    menu.style.display = 'none';
                    menu.classList.remove('active', 'show');
                    newMenuBtn.classList.remove('active');
                }
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 991) {
                // Desktop - ensure menu is visible and reset mobile states
                menu.style.display = '';
                menu.classList.remove('active', 'show');
                newMenuBtn.classList.remove('active');
            } else {
                // Mobile - ensure menu is hidden initially
                menu.style.display = 'none';
                menu.classList.remove('active', 'show');
                newMenuBtn.classList.remove('active');
            }
        });
        
        // Close menu when clicking outside (mobile only)
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 991) {
                if (!newMenuBtn.contains(e.target) && !menu.contains(e.target)) {
                    menu.style.display = 'none';
                    menu.classList.remove('active', 'show');
                    newMenuBtn.classList.remove('active');
                }
            }
        });
        
        // Close menu when clicking on menu links (mobile only)
        const menuLinks = menu.querySelectorAll('a');
        menuLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 991) {
                    setTimeout(function() {
                        menu.style.display = 'none';
                        menu.classList.remove('active', 'show');
                        newMenuBtn.classList.remove('active');
                    }, 100);
                }
            });
        });
        
        console.log('Mobile menu fix applied successfully!');
    }
    
    // Initialize
    initMobileMenuFix();
    
})();