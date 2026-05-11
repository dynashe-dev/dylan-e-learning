/**
 * index.ts - Landing Page Entry Point
 * Initializes interactive elements and animations on the landing page
 * Dark mode is handled by the inline script in index.html
 */

document.addEventListener('DOMContentLoaded', () => {
  // Navbar scroll effect
  const nav = document.getElementById('main-nav');
  if (nav) {
    const handleNavbarScroll = () => {
      if (window.scrollY > 50) {
        nav.classList.add('backdrop-blur-xl', 'bg-[#0a192f]/90', 'border-b', 'border-white/10');
      } else {
        nav.classList.remove('backdrop-blur-xl', 'bg-[#0a192f]/90', 'border-b', 'border-white/10');
      }
    };
    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    handleNavbarScroll();
  }

  // Mobile menu button
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      console.log('Mobile menu clicked - implement drawer here');
    });
  }

  // Features section data - inject into DOM
  const FEATURES = [
    {
      icon: `<svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>`,
      title: "Hyper-Practical Skills",
      desc: "Forget theory-only learning. Our modules are built around real-world projects that mirrors industry complexity.",
      bg: "bg-primary/10"
    },
    {
      icon: `<svg class="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>`,
      title: "Elite Mentorship",
      desc: "Connect with professionals from tech giants who have walked the path and are ready to guide you.",
      bg: "bg-secondary/10"
    },
    {
      icon: `<svg class="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9-3-9m-9 9a9 9 0 019-9"></path></svg>`,
      title: "Pan-African Network",
      desc: "Join a vibrant community of innovators across the continent, building the next generation of African tech.",
      bg: "bg-accent/10"
    }
  ];

  const featuresEl = document.getElementById('features-list');
  if (featuresEl) {
    featuresEl.innerHTML = FEATURES.map(feat => `
      <div class="group p-10 rounded-[2.5rem] bg-[#f8fafc] border border-transparent hover:border-primary/20 hover:bg-white transition-all duration-500 card-hover">
        <div class="w-16 h-16 ${feat.bg} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition duration-500">${feat.icon}</div>
        <h4 class="text-2xl font-bold text-navy mb-4">${feat.title}</h4>
        <p class="text-gray-500 leading-relaxed">${feat.desc}</p>
      </div>
    `).join('');
  }

  // Smooth scroll to anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e: Event) {
      const target = e.target as HTMLAnchorElement;
      const href = target.getAttribute('href');
      if (href && href !== '#' && document.querySelector(href)) {
        e.preventDefault();
        const targetElement = document.querySelector(href);
        if (targetElement) {
          const offsetTop = targetElement.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  console.log('✅ Landing page initialized successfully');
});
