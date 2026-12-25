/**
 * Akanksha Maurya - Portfolio Interactive Scripts
 * Handles Theme Toggling, Mobile Navigation, Scrollspy, Typing Effect, 
 * Clipboard copy, Contact Form, and UX Micro-interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // 1. Current Year in Footer
    // -------------------------------------------------------------
    const currentYearEl = document.getElementById('current-year');
    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }

    // -------------------------------------------------------------
    // 2. Permanent Modern Dark Slate Theme Lock
    // -------------------------------------------------------------
    const htmlElement = document.documentElement;
    htmlElement.setAttribute('data-theme', 'warm');
    try {
        localStorage.removeItem('portfolio-theme');
    } catch (e) {
        // Storage access fallback
    }

    // -------------------------------------------------------------
    // 3. Mobile Navigation Menu Toggle
    // -------------------------------------------------------------
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('open');
            document.body.classList.toggle('menu-open');
        });

        // Close mobile menu on clicking any navigation link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('open');
                document.body.classList.remove('menu-open');
            });
        });
    }

    // -------------------------------------------------------------
    // 4 & 5. Scroll Progress, Back to Top & Scrollspy (rAF-throttled, passive)
    // -------------------------------------------------------------
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const sectionNavMap = sections.map(section => ({
        top: 0,
        bottom: 0,
        el: section,
        navLink: document.querySelector(`.nav-link[href="#${section.getAttribute('id')}"]`)
    }));

    let cachedMaxScroll = 1;
    let activeNavLink = null;
    let scrollTicking = false;

    function measureLayout() {
        cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - document.documentElement.clientHeight);
        for (let i = 0; i < sectionNavMap.length; i++) {
            const item = sectionNavMap[i];
            item.top = item.el.offsetTop;
            item.bottom = item.top + item.el.offsetHeight;
        }
    }

    function updateOnScroll() {
        scrollTicking = false;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;

        if (scrollProgress) {
            const progress = Math.min(1, Math.max(0, scrollTop / cachedMaxScroll));
            scrollProgress.style.transform = `scaleX(${progress})`;
        }

        if (backToTopBtn) {
            backToTopBtn.classList.toggle('show', scrollTop > 400);
        }

        const scrollPosition = scrollTop + 160;
        for (let i = 0; i < sectionNavMap.length; i++) {
            const item = sectionNavMap[i];
            if (scrollPosition >= item.top && scrollPosition < item.bottom) {
                if (item.navLink && item.navLink !== activeNavLink) {
                    if (activeNavLink) activeNavLink.classList.remove('active');
                    item.navLink.classList.add('active');
                    activeNavLink = item.navLink;
                }
                break;
            }
        }
    }

    function onScroll() {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(updateOnScroll);
        }
    }

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    measureLayout();
    updateOnScroll();
    window.addEventListener('load', () => {
        measureLayout();
        updateOnScroll();
    }, { once: true });
    window.addEventListener('resize', () => {
        measureLayout();
        onScroll();
    }, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    // -------------------------------------------------------------
    // 6. Interactive Typing Effect for Roles
    // -------------------------------------------------------------
    const roleTextEl = document.getElementById('dynamic-role') || document.getElementById('role-text');
    if (roleTextEl) {
        const roles = [
            "Full Stack Developer",
            "Frontend & React Specialist",
            "Next.js & MERN Builder",
            "Java & DSA Problem Solver",
            "GenAI Application Creator"
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function typeEffect() {
            const currentRole = roles[roleIndex];

            if (isDeleting) {
                roleTextEl.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                roleTextEl.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 110;
            }

            if (!isDeleting && charIndex === currentRole.length) {
                typingSpeed = 2000; // Pause after completing word
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typingSpeed = 400; // Pause before typing next word
            }

            setTimeout(typeEffect, typingSpeed);
        }

        setTimeout(typeEffect, 600);
    }

    // -------------------------------------------------------------
    // 7. Toast Notification Utility
    // -------------------------------------------------------------
    const toast = document.getElementById('toast');
    let toastTimeout;

    function showToast(message, isError = false) {
        if (!toast) return;
        toast.textContent = message;
        toast.style.background = isError ? '#DC2626' : '#1E3A8A';
        toast.style.color = '#FFFFFF';
        toast.classList.add('show');

        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 3200);
    }

    // -------------------------------------------------------------
    // 8. Copy Email to Clipboard
    // -------------------------------------------------------------
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const emailAddress = "akankshama97@gmail.com";

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', async () => {
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(emailAddress);
                } else {
                    // Fallback for older browsers
                    const textArea = document.createElement('textarea');
                    textArea.value = emailAddress;
                    textArea.style.position = 'fixed';
                    textArea.style.left = '-9999px';
                    document.body.appendChild(textArea);
                    textArea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textArea);
                }
                showToast("Email copied to clipboard!");
            } catch (err) {
                showToast("Could not copy automatically. Email: " + emailAddress);
            }
        });
    }

    // -------------------------------------------------------------
    // 9. Direct Contact Form Submission (FormSubmit AJAX + Mailto Fallback)
    // -------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const defaultBtnHTML = submitBtn ? submitBtn.innerHTML : '';

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            const honey = contactForm.querySelector('input[name="_honey"]')?.value || '';

            if (honey) return; // Ignore bot submissions

            if (!name || !email || !message) {
                showToast("Please fill in all required fields.", true);
                return;
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i><span>Sending...</span>';
            }

            try {
                const response = await fetch('https://formsubmit.co/ajax/akankshama97@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        _replyto: email,
                        _subject: `[Portfolio Contact] ${subject} - from ${name}`,
                        _template: 'table',
                        _captcha: 'false',
                        message
                    })
                });

                const result = await response.json().catch(() => ({}));
                if (response.ok && (result.success === true || result.success === 'true')) {
                    showToast("Message sent successfully! I'll reply soon.");
                    contactForm.reset();
                } else {
                    throw new Error(result.message || 'Submission failed');
                }
            } catch (err) {
                const mailtoSubject = encodeURIComponent(`[Portfolio Contact] ${subject} - from ${name}`);
                const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
                window.location.href = `mailto:akankshama97@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
                showToast("Opening email client to send your message...", true);
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = defaultBtnHTML;
                }
            }
        });
    }

    // -------------------------------------------------------------
    // 10. Resume Download Handling
    // -------------------------------------------------------------
    const resumeButtons = document.querySelectorAll('a[href="resume.pdf"]');
    resumeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            showToast("Downloading Akanksha Maurya's resume...");
        });
    });

    // -------------------------------------------------------------
    // 11. Interactive Constellation Canvas Background
    // -------------------------------------------------------------
    const canvas = document.getElementById('interactive-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let width = window.innerWidth;
        let height = window.innerHeight;
        let dpr = 1;

        function resizeCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 1.25);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        resizeCanvas();

        const isMobile = width < 768;
        const particleCount = isMobile ? 18 : 34;
        const maxDistance = isMobile ? 95 : 140;
        const maxDistanceSq = maxDistance * maxDistance;
        const mouseRadius = isMobile ? 105 : 165;
        const mouseRadiusSq = mouseRadius * mouseRadius;

        const palette = [
            { rgb: '30, 58, 138', halo: true },     // Dark Navy #1E3A8A
            { rgb: '37, 99, 235', halo: false },    // Soft Royal Blue #2563EB
            { rgb: '251, 146, 60', halo: true },    // Warm Peach #FB923C
            { rgb: '245, 158, 11', halo: false },   // Warm Amber #F59E0B
            { rgb: '30, 58, 138', halo: false }     // Dark Navy #1E3A8A
        ];

        const mouse = {
            x: width * 0.5,
            y: height * 0.35,
            smoothX: width * 0.5,
            smoothY: height * 0.35,
            isActive: false
        };

        class Particle {
            constructor() {
                this.reset(true);
            }

            reset(initial = false) {
                this.x = Math.random() * width;
                this.y = initial ? Math.random() * height : height + 16;
                this.depth = Math.random() * 0.7 + 0.45;
                this.baseRadius = (Math.random() * 1.9 + 1.1) * this.depth;
                this.vx = (Math.random() - 0.5) * 0.32 * this.depth;
                this.vy = (-Math.random() * 0.34 - 0.12) * this.depth;
                this.pushVx = 0;
                this.pushVy = 0;
                this.phase = Math.random() * Math.PI * 2;
                this.pulseSpeed = Math.random() * 0.0018 + 0.001;
                this.swayAmp = Math.random() * 0.2 + 0.05;
                this.baseAlpha = (Math.random() * 0.3 + 0.22) * this.depth;

                const tone = palette[Math.floor(Math.random() * palette.length)];
                this.rgb = tone.rgb;
                this.hasHalo = tone.halo && this.depth > 0.78;
            }

            update(time, dtScale) {
                const sway = Math.sin(time * 0.0008 + this.phase) * this.swayAmp;
                this.x += (this.vx + sway + this.pushVx) * dtScale;
                this.y += (this.vy + this.pushVy) * dtScale;

                this.pushVx *= 0.92;
                this.pushVy *= 0.92;

                if (mouse.isActive) {
                    const dx = mouse.smoothX - this.x;
                    const dy = mouse.smoothY - this.y;
                    const distSq = dx * dx + dy * dy;

                    if (distSq > 1 && distSq < mouseRadiusSq) {
                        const dist = Math.sqrt(distSq);
                        const strength = (1 - dist / mouseRadius) * 0.3 * this.depth;
                        this.pushVx -= (dx / dist) * strength;
                        this.pushVy -= (dy / dist) * strength;
                    }
                }

                if (this.y < -18) this.reset(false);
                if (this.x < -18) this.x = width + 18;
                if (this.x > width + 18) this.x = -18;
            }

            draw(time) {
                const pulse = 0.5 + 0.5 * Math.sin(time * this.pulseSpeed + this.phase);
                const radius = this.baseRadius * (0.88 + pulse * 0.3);
                const alpha = Math.min(0.78, this.baseAlpha * (0.72 + pulse * 0.42));

                if (this.hasHalo) {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, radius * 2.8, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${this.rgb}, ${alpha * 0.14})`;
                    ctx.fill();
                }

                ctx.beginPath();
                ctx.arc(this.x, this.y, radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${this.rgb}, ${alpha})`;
                ctx.fill();
            }
        }

        const particles = Array.from({ length: particleCount }, () => new Particle());

        function drawCursorAura() {
            if (!mouse.isActive) return;
            const auraRadius = isMobile ? 130 : 210;
            const aura = ctx.createRadialGradient(
                mouse.smoothX,
                mouse.smoothY,
                0,
                mouse.smoothX,
                mouse.smoothY,
                auraRadius
            );
            aura.addColorStop(0, 'rgba(251, 146, 60, 0.11)');
            aura.addColorStop(0.5, 'rgba(30, 58, 138, 0.04)');
            aura.addColorStop(1, 'rgba(30, 58, 138, 0)');
            ctx.beginPath();
            ctx.arc(mouse.smoothX, mouse.smoothY, auraRadius, 0, Math.PI * 2);
            ctx.fillStyle = aura;
            ctx.fill();
        }

        function drawLines() {
            ctx.lineWidth = 0.75;
            for (let i = 0; i < particles.length; i++) {
                const p1 = particles[i];
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const distSq = dx * dx + dy * dy;

                    if (distSq < maxDistanceSq) {
                        const factor = 1 - Math.sqrt(distSq) / maxDistance;
                        const lineAlpha = factor * factor * 0.22;
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(30, 58, 138, ${lineAlpha})`;
                        ctx.stroke();
                    }
                }

                if (mouse.isActive) {
                    const mdx = p1.x - mouse.smoothX;
                    const mdy = p1.y - mouse.smoothY;
                    const mdistSq = mdx * mdx + mdy * mdy;
                    if (mdistSq < mouseRadiusSq) {
                        const mFactor = 1 - Math.sqrt(mdistSq) / mouseRadius;
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(mouse.smoothX, mouse.smoothY);
                        ctx.strokeStyle = `rgba(251, 146, 60, ${mFactor * 0.28})`;
                        ctx.stroke();
                    }
                }
            }
        }

        let animationFrameId = null;
        let lastTime = performance.now();

        function renderFrame(now) {
            if (!prefersReducedMotion && now - lastTime < 28) {
                animationFrameId = requestAnimationFrame(renderFrame);
                return;
            }
            const dt = Math.min(now - lastTime, 48);
            lastTime = now;
            const dtScale = dt / 16.67;

            if (mouse.isActive) {
                mouse.smoothX += (mouse.x - mouse.smoothX) * Math.min(0.14 * dtScale, 1);
                mouse.smoothY += (mouse.y - mouse.smoothY) * Math.min(0.14 * dtScale, 1);
            }

            ctx.clearRect(0, 0, width, height);
            drawCursorAura();

            for (let i = 0; i < particles.length; i++) {
                particles[i].update(now, dtScale);
            }
            drawLines();
            for (let i = 0; i < particles.length; i++) {
                particles[i].draw(now);
            }

            if (!prefersReducedMotion) {
                animationFrameId = requestAnimationFrame(renderFrame);
            }
        }

        if (prefersReducedMotion) {
            renderFrame(performance.now());
        } else {
            animationFrameId = requestAnimationFrame(renderFrame);
        }

        // Track mouse / touch
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
            mouse.isActive = true;
        }, { passive: true });

        window.addEventListener('mouseleave', () => {
            mouse.isActive = false;
        });

        window.addEventListener('touchmove', (e) => {
            if (e.touches && e.touches[0]) {
                mouse.x = e.touches[0].clientX;
                mouse.y = e.touches[0].clientY;
                mouse.isActive = true;
            }
        }, { passive: true });

        window.addEventListener('touchend', () => {
            mouse.isActive = false;
        });

        // Resize handler with debounce
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                resizeCanvas();
                if (prefersReducedMotion) {
                    renderFrame(performance.now());
                }
            }, 150);
        });

        // Pause animation when tab is inactive to save battery
        document.addEventListener('visibilitychange', () => {
            if (prefersReducedMotion) return;
            if (document.hidden) {
                cancelAnimationFrame(animationFrameId);
                animationFrameId = null;
            } else {
                lastTime = performance.now();
                animationFrameId = requestAnimationFrame(renderFrame);
            }
        });
    }

    // -------------------------------------------------------------
    // 11. Interactive Project Category Filter
    // -------------------------------------------------------------
    const filterPills = document.querySelectorAll('.filter-pill');
    const projectCards = document.querySelectorAll('.project-showcase-card');

    if (filterPills.length > 0 && projectCards.length > 0) {
        filterPills.forEach(pill => {
            pill.addEventListener('click', () => {
                filterPills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');

                const filter = pill.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const category = card.getAttribute('data-category') || '';
                    if (filter === 'all' || category.includes(filter)) {
                        card.style.display = 'block';
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(8px)';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                });
                requestAnimationFrame(() => {
                    measureLayout();
                    updateOnScroll();
                });
            });
        });
    }

    // -------------------------------------------------------------
    // 12. Interactive Card Mouse Spotlight & Tilt Feedback (rAF-throttled)
    // -------------------------------------------------------------
    projectCards.forEach(card => {
        let spotlightTicking = false;
        let pendingX = 0;
        let pendingY = 0;
        card.addEventListener('mousemove', (e) => {
            pendingX = e.clientX;
            pendingY = e.clientY;
            if (!spotlightTicking) {
                spotlightTicking = true;
                requestAnimationFrame(() => {
                    const rect = card.getBoundingClientRect();
                    card.style.setProperty('--mouse-x', `${pendingX - rect.left}px`);
                    card.style.setProperty('--mouse-y', `${pendingY - rect.top}px`);
                    spotlightTicking = false;
                });
            }
        }, { passive: true });
    });

    // -------------------------------------------------------------
    // 13. Certificate Lightbox Modal Handling
    // -------------------------------------------------------------
    const certModal = document.getElementById('cert-modal');
    const certModalImg = document.getElementById('cert-modal-img');
    const certModalTitle = document.getElementById('cert-modal-title');

    window.openCertModal = function(src, title) {
        if (!certModal || !certModalImg) return;
        certModalImg.src = src;
        if (certModalTitle) {
            certModalTitle.textContent = title || 'Certificate Preview';
        }
        certModal.classList.add('open');
        certModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    window.closeCertModal = function() {
        if (!certModal) return;
        certModal.classList.remove('open');
        certModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && certModal && certModal.classList.contains('open')) {
            window.closeCertModal();
        }
    });
});
