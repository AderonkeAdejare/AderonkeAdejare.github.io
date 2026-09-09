  // Hash-based routing system
   function showPage(pageName) {
     // Hide all pages
     const pages = document.querySelectorAll('.page');
     pages.forEach(page => page.classList.remove('active'));
     
     // Show selected page
     const selectedPage = document.getElementById(pageName);
     if (selectedPage) {
       selectedPage.classList.add('active');
     }
     
     // Update nav links
     const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
     navLinks.forEach(link => {
       if (link.dataset.page === pageName) {
         link.classList.add('active');
       } else {
         link.classList.remove('active');
       }
     });
     
     // Scroll to top
     window.scrollTo({ top: 0, behavior: 'smooth' });
   }
 
   function navigateTo(pageName) {
     // Close mobile menu
     const mobileMenu = document.getElementById('mobileMenu');
     if (mobileMenu) {
       mobileMenu.classList.remove('active');
     }
     
     // Update URL hash
     window.location.hash = pageName;
   }
 
   function handleHashChange() {
     const hash = window.location.hash.slice(1) || 'home';
     showPage(hash);
   }
 
     // Mobile Menu Toggle
    function toggleMobileMenu() {
        const menu = document.getElementById('mobileMenu');
        menu.classList.toggle('active');
    }

   // Initialize routing when DOM is ready
   document.addEventListener('DOMContentLoaded', function() {
     window.addEventListener('hashchange', handleHashChange);
     handleHashChange(); // Load initial page

   });