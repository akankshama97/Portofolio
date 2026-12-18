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
    // 4. Scroll Progress Indicator & Back to Top Button
    // -------------------------------------------------------------
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolledPercentage = (scrollTop / scrollHeight) * 100;

        if (scrollProgress) {
            scrollProgress.style.width = `${scrolledPercentage}%`;
        }

        // Back to top button visibility
        if (backToTopBtn) {
            if (scrollTop > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // -------------------------------------------------------------
    // 5. Active Navbar Link on Scroll (Scrollspy)
    // -------------------------------------------------------------
    const sections = document.querySelectorAll('section[id]');

    function highlightActiveNavLink() {
        const scrollPosition = window.scrollY + 160;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingNavLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (correspondingNavLink) {
                    correspondingNavLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', highlightActiveNavLink);
    highlightActiveNavLink();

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
    // 9. Direct Contact Form Submission (Mailto Integration)
    // -------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                showToast("Please fill in all required fields.", true);
                return;
            }

            // Construct mailto link
            const mailtoSubject = encodeURIComponent(`[Portfolio Contact] ${subject} - from ${name}`);
            const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
            const mailtoLink = `mailto:akankshama97@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

            window.location.href = mailtoLink;
            showToast("Opening email client to send your message...");
            contactForm.reset();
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
        let dpr = Math.min(window.devicePixelRatio || 1, 2);

        function resizeCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        resizeCanvas();

        const isMobile = width < 768;
        const particleCount = isMobile ? 28 : 64;
        const maxDistance = isMobile ? 95 : 145;
        const mouseRadius = isMobile ? 105 : 175;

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
                this.depth = Math.random() * 0.7 + 0.45; // Parallax depth factor
                this.baseRadius = (Math.random() * 1.9 + 1.1) * this.depth;
                this.vx = (Math.random() - 0.5) * 0.35 * this.depth;
                this.vy = (-Math.random() * 0.38 - 0.14) * this.depth;
                this.pushVx = 0;
                this.pushVy = 0;
                this.phase = Math.random() * Math.PI * 2;
                this.pulseSpeed = Math.random() * 0.0018 + 0.001;
                this.swayAmp = Math.random() * 0.22 + 0.06;
                this.baseAlpha = (Math.random() * 0.32 + 0.22) * this.depth;

                const tone = palette[Math.floor(Math.random() * palette.length)];
                this.rgb = tone.rgb;
                this.hasHalo = tone.halo && this.depth > 0.75;
            }

            update(time, dtScale) {
                // Smooth organic sway + upward drift
                const sway = Math.sin(time * 0.0008 + this.phase) * this.swayAmp;
                this.x += (this.vx + sway + this.pushVx) * dtScale;
                this.y += (this.vy + this.pushVy) * dtScale;

                // Dampen cursor impulse smoothly
                this.pushVx *= 0.92;
                this.pushVy *= 0.92;

                // Smooth mouse repulsion with gentle spring feel
                if (mouse.isActive) {
                    const dx = mouse.smoothX - this.x;
                    const dy = mouse.smoothY - this.y;
                    const dist = Math.hypot(dx, dy);

                    if (dist > 1 && dist < mouseRadius) {
                        const strength = (1 - dist / mouseRadius) * 0.32 * this.depth;
                        this.pushVx -= (dx / dist) * strength;
                        this.pushVy -= (dy / dist) * strength;
                    }
                }

                // Wrap / reset smoothly at viewport edges
                if (this.y < -18) this.reset(false);
                if (this.x < -18) this.x = width + 18;
                if (this.x > width + 18) this.x = -18;
            }

            draw(time) {
                const pulse = 0.5 + 0.5 * Math.sin(time * this.pulseSpeed + this.phase);
                const radius = this.baseRadius * (0.88 + pulse * 0.32);
                const alpha = Math.min(0.8, this.baseAlpha * (0.72 + pulse * 0.45));

                if (this.hasHalo) {
                    const haloRadius = radius * 3.8;
                    const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, haloRadius);
                    grad.addColorStop(0, `rgba(${this.rgb}, ${alpha * 0.38})`);
                    grad.addColorStop(1, `rgba(${this.rgb}, 0)`);
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, haloRadius, 0, Math.PI * 2);
                    ctx.fillStyle = grad;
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
            const auraRadius = isMobile ? 140 : 230;
            const aura = ctx.createRadialGradient(
                mouse.smoothX,
                mouse.smoothY,
                0,
                mouse.smoothX,
                mouse.smoothY,
                auraRadius
            );
            aura.addColorStop(0, 'rgba(251, 146, 60, 0.12)');
            aura.addColorStop(0.45, 'rgba(30, 58, 138, 0.05)');
            aura.addColorStop(1, 'rgba(30, 58, 138, 0)');
            ctx.beginPath();
            ctx.arc(mouse.smoothX, mouse.smoothY, auraRadius, 0, Math.PI * 2);
            ctx.fillStyle = aura;
            ctx.fill();
        }

        function drawLines() {
            for (let i = 0; i < particles.length; i++) {
                const p1 = particles[i];
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = Math.hypot(dx, dy);

                    if (dist < maxDistance) {
                        const factor = 1 - dist / maxDistance;
                        const lineAlpha = factor * factor * 0.22;
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(30, 58, 138, ${lineAlpha})`;
                        ctx.lineWidth = 0.65 + factor * 0.45;
                        ctx.stroke();
                    }
                }

                // Connect nearby particles smoothly to pointer
                if (mouse.isActive) {
                    const mdx = p1.x - mouse.smoothX;
                    const mdy = p1.y - mouse.smoothY;
                    const mdist = Math.hypot(mdx, mdy);
                    if (mdist < mouseRadius) {
                        const mFactor = 1 - mdist / mouseRadius;
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(mouse.smoothX, mouse.smoothY);
                        ctx.strokeStyle = `rgba(251, 146, 60, ${mFactor * 0.28})`;
                        ctx.lineWidth = 0.9;
                        ctx.stroke();
                    }
                }
            }
        }

        let animationFrameId = null;
        let lastTime = performance.now();

        function renderFrame(now) {
            const dt = Math.min(now - lastTime, 40);
            lastTime = now;
            const dtScale = dt / 16.67;

            // Smooth pointer easing
            mouse.smoothX += (mouse.x - mouse.smoothX) * Math.min(0.14 * dtScale, 1);
            mouse.smoothY += (mouse.y - mouse.smoothY) * Math.min(0.14 * dtScale, 1);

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
            });
        });
    }

    // -------------------------------------------------------------
    // 12. Interactive Card Mouse Spotlight & Tilt Feedback
    // -------------------------------------------------------------
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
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
