/* =============================================
   SHIVAM KUMAR — PORTFOLIO INTERACTIONS
   ============================================= */
(() => {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    // ==========================================
    // TOAST HELPER
    // ==========================================
    const toastEl = document.getElementById('toast');
    let toastTimer = null;
    function showToast(msg) {
        if (!toastEl) return;
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
    }

    // ==========================================
    // PRELOADER with Particles
    // ==========================================
    const preloader = document.getElementById('preloader');
    const counter = document.getElementById('preloaderCounter');
    const barFill = document.getElementById('preloaderBarFill');
    const loaderCanvas = document.getElementById('loaderCanvas');

    if (preloader && counter && barFill && loaderCanvas) {
        const lctx = loaderCanvas.getContext('2d');
        const resizeLoader = () => {
            loaderCanvas.width = window.innerWidth;
            loaderCanvas.height = window.innerHeight;
        };
        resizeLoader();
        window.addEventListener('resize', resizeLoader);

        const loaderParticles = Array.from({ length: 50 }, () => ({
            x: Math.random() * loaderCanvas.width,
            y: Math.random() * loaderCanvas.height,
            r: Math.random() * 1.8 + 0.6,
            vx: (Math.random() - 0.5) * 1.1,
            vy: (Math.random() - 0.5) * 1.1,
            color: ['rgba(139,92,246,', 'rgba(34,211,238,', 'rgba(244,114,182,'][Math.floor(Math.random() * 3)]
        }));

        let loaderRunning = true;
        function drawLoaderParticles() {
            if (!loaderRunning) return;
            lctx.clearRect(0, 0, loaderCanvas.width, loaderCanvas.height);
            for (const p of loaderParticles) {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > loaderCanvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > loaderCanvas.height) p.vy *= -1;
                lctx.beginPath();
                lctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                lctx.fillStyle = p.color + '0.5)';
                lctx.fill();
            }
            for (let i = 0; i < loaderParticles.length; i++) {
                for (let j = i + 1; j < loaderParticles.length; j++) {
                    const dx = loaderParticles[i].x - loaderParticles[j].x;
                    const dy = loaderParticles[i].y - loaderParticles[j].y;
                    const d = Math.hypot(dx, dy);
                    if (d < 120) {
                        lctx.beginPath();
                        lctx.moveTo(loaderParticles[i].x, loaderParticles[i].y);
                        lctx.lineTo(loaderParticles[j].x, loaderParticles[j].y);
                        lctx.strokeStyle = `rgba(139,92,246,${0.15 * (1 - d / 120)})`;
                        lctx.lineWidth = 0.5;
                        lctx.stroke();
                    }
                }
            }
            requestAnimationFrame(drawLoaderParticles);
        }
        drawLoaderParticles();

        let count = 0;
        const countUp = setInterval(() => {
            count = Math.min(100, count + Math.floor(Math.random() * 6) + 3);
            counter.textContent = count + '%';
            barFill.style.width = count + '%';
            if (count >= 100) {
                clearInterval(countUp);
                setTimeout(() => {
                    preloader.classList.add('done');
                    loaderRunning = false;
                    window.removeEventListener('resize', resizeLoader);
                    setTimeout(() => preloader.remove(), 950);
                }, 350);
            }
        }, 45);
    }

    // ==========================================
    // INTERACTIVE CONSTELLATION CANVAS
    // ==========================================
    const canvas = document.getElementById('bgCanvas');
    if (canvas && !prefersReducedMotion) {
        const ctx = canvas.getContext('2d');
        let W = 0;
        let H = 0;
        let rafId = null;
        let isHidden = document.hidden;
        const mouseCanvas = { x: -9999, y: -9999 };
        const CONNECT_DIST = 140;
        const MOUSE_DIST = 185;

        const resizeCanvas = () => {
            W = canvas.width = window.innerWidth;
            H = canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const particleCount = window.innerWidth < 768 ? 36 : 68;
        const particles = Array.from({ length: particleCount }, () => ({
            x: Math.random() * W,
            y: Math.random() * H,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            r: Math.random() * 1.4 + 0.5
        }));

        function animateCanvas() {
            if (isHidden) return;
            ctx.clearRect(0, 0, W, H);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > W) p.vx *= -1;
                if (p.y < 0 || p.y > H) p.vy *= -1;

                const mdx = mouseCanvas.x - p.x;
                const mdy = mouseCanvas.y - p.y;
                const mdist = Math.hypot(mdx, mdy);
                if (mdist < MOUSE_DIST && mdist > 0) {
                    p.x += mdx * 0.005;
                    p.y += mdy * 0.005;
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(139, 92, 246, 0.45)';
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const q = particles[j];
                    const dist = Math.hypot(p.x - q.x, p.y - q.y);
                    if (dist < CONNECT_DIST) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = `rgba(139, 92, 246, ${0.1 * (1 - dist / CONNECT_DIST)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }

                if (mdist < MOUSE_DIST) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouseCanvas.x, mouseCanvas.y);
                    ctx.strokeStyle = `rgba(34, 211, 238, ${0.18 * (1 - mdist / MOUSE_DIST)})`;
                    ctx.lineWidth = 0.75;
                    ctx.stroke();
                }
            }

            rafId = requestAnimationFrame(animateCanvas);
        }

        document.addEventListener('visibilitychange', () => {
            isHidden = document.hidden;
            if (!isHidden) {
                cancelAnimationFrame(rafId);
                animateCanvas();
            }
        });

        document.addEventListener('mousemove', e => {
            mouseCanvas.x = e.clientX;
            mouseCanvas.y = e.clientY;
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            mouseCanvas.x = -9999;
            mouseCanvas.y = -9999;
        });

        animateCanvas();
    }

    // ==========================================
    // CUSTOM CURSOR (desktop fine pointer only)
    // ==========================================
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (dot && ring && isFinePointer && window.innerWidth > 768) {
        let cx = window.innerWidth / 2;
        let cy = window.innerHeight / 2;
        let rx = cx;
        let ry = cy;
        let cursorActivated = false;

        document.addEventListener('mousemove', e => {
            if (!cursorActivated) {
                document.body.classList.add('has-custom-cursor');
                cursorActivated = true;
            }
            cx = e.clientX;
            cy = e.clientY;
            dot.style.left = cx + 'px';
            dot.style.top = cy + 'px';
        }, { passive: true });

        (function moveRing() {
            rx += (cx - rx) * 0.14;
            ry += (cy - ry) * 0.14;
            ring.style.left = rx + 'px';
            ring.style.top = ry + 'px';
            requestAnimationFrame(moveRing);
        })();

        const interactiveSel = 'a, button, [data-hover], input, textarea';
        document.addEventListener('mouseover', e => {
            if (e.target.closest(interactiveSel)) {
                dot.classList.add('active');
                ring.classList.add('active');
            }
        });
        document.addEventListener('mouseout', e => {
            if (e.target.closest(interactiveSel)) {
                dot.classList.remove('active');
                ring.classList.remove('active');
            }
        });
    }

    // ==========================================
    // SCROLL REVEAL
    // ==========================================
    const revealEls = document.querySelectorAll('[data-reveal]');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealEls.forEach(el => el.classList.add('visible'));
    } else {
        const revealObs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    revealObs.unobserve(e.target);
                }
            });
        }, { rootMargin: '0px 0px -50px 0px', threshold: 0.08 });
        revealEls.forEach(el => revealObs.observe(el));
    }

    // ==========================================
    // STAT COUNTERS (decimal + suffix aware)
    // ==========================================
    const statEls = document.querySelectorAll('.stat-num[data-count]');
    if (statEls.length && !prefersReducedMotion && 'IntersectionObserver' in window) {
        const cntObs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (!e.isIntersecting) return;
                const el = e.target;
                const end = parseFloat(el.dataset.count);
                const decimals = parseInt(el.dataset.decimals || '0', 10);
                const suffix = el.dataset.suffix || '';
                const dur = 1400;
                const t0 = performance.now();

                (function tick(t) {
                    const p = Math.min((t - t0) / dur, 1);
                    const eased = 1 - Math.pow(1 - p, 4);
                    const val = end * eased;
                    el.textContent = (decimals > 0 ? val.toFixed(decimals) : Math.round(val)) + suffix;
                    if (p < 1) requestAnimationFrame(tick);
                })(t0);

                cntObs.unobserve(el);
            });
        }, { threshold: 0.4 });
        statEls.forEach(n => cntObs.observe(n));
    }

    // ==========================================
    // ORBITAL PLANETS (tap/click toggle on mobile)
    // ==========================================
    const planets = document.querySelectorAll('.planet');
    planets.forEach(planet => {
        planet.addEventListener('click', e => {
            e.stopPropagation();
            const wasActive = planet.classList.contains('is-active');
            planets.forEach(p => p.classList.remove('is-active'));
            if (!wasActive) planet.classList.add('is-active');
        });
    });
    document.addEventListener('click', () => {
        planets.forEach(p => p.classList.remove('is-active'));
    });

    // ==========================================
    // NAVBAR, SCROLL PROGRESS, BACK TO TOP
    // ==========================================
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const allSections = document.querySelectorAll('main section[id]');
    const scrollProgress = document.getElementById('scrollProgress');
    const toTop = document.getElementById('toTop');
    const heroContent = document.querySelector('.hero-content');

    const handleScroll = () => {
        const y = window.scrollY;
        if (nav) nav.classList.toggle('scrolled', y > 60);

        let cur = 'hero';
        allSections.forEach(s => {
            if (y >= s.offsetTop - 220) cur = s.id;
        });
        navLinks.forEach(l => {
            l.classList.toggle('active', l.getAttribute('href') === '#' + cur);
        });

        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollProgress && maxScroll > 0) {
            scrollProgress.style.width = Math.min(100, (y / maxScroll) * 100) + '%';
        }

        if (toTop) toTop.classList.toggle('visible', y > 500);

        if (heroContent && !prefersReducedMotion && y < window.innerHeight) {
            heroContent.style.transform = `translateY(${y * 0.24}px)`;
            heroContent.style.opacity = Math.max(0.15, 1 - (y / window.innerHeight) * 0.85);
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Mobile menu
    const burger = document.getElementById('navBurger');
    const navLinksEl = document.getElementById('navLinks');
    const setMenuOpen = open => {
        if (!burger || !navLinksEl) return;
        burger.classList.toggle('active', open);
        navLinksEl.classList.toggle('open', open);
        burger.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('nav-open', open);
    };

    if (burger && navLinksEl) {
        burger.addEventListener('click', () => {
            setMenuOpen(!navLinksEl.classList.contains('open'));
        });
        navLinks.forEach(l => l.addEventListener('click', () => setMenuOpen(false)));
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && navLinksEl.classList.contains('open')) {
                setMenuOpen(false);
                burger.focus();
            }
        });
    }

    if (toTop) {
        toTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
    }

    // Smooth anchor navigation
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const href = a.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            const top = target.id === 'hero' ? 0 : Math.max(0, target.offsetTop - 72);
            window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
    });

    // ==========================================
    // TYPED TEXT
    // ==========================================
    const typedEl = document.getElementById('heroTyped');
    if (typedEl && !prefersReducedMotion) {
        const phrases = [
            'full-stack web applications',
            'scalable e-commerce platforms',
            'secure RESTful APIs',
            'fast Next.js interfaces',
            'reliable PHP & MySQL backends'
        ];
        let pi = 0;
        let ci = phrases[0].length;
        let deleting = true;

        setTimeout(function type() {
            const phrase = phrases[pi];
            typedEl.textContent = phrase.substring(0, deleting ? --ci : ++ci);
            let delay = deleting ? 28 : 58;

            if (!deleting && ci === phrase.length) {
                delay = 2200;
                deleting = true;
            } else if (deleting && ci === 0) {
                deleting = false;
                pi = (pi + 1) % phrases.length;
                delay = 320;
            }
            setTimeout(type, delay);
        }, 2000);
    }

    // ==========================================
    // 3D TILT ON ABOUT CARD (subtle)
    // ==========================================
    const card3d = document.querySelector('.about-card-3d');
    if (card3d && isFinePointer && !prefersReducedMotion) {
        card3d.addEventListener('mousemove', e => {
            const r = card3d.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            card3d.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
            const shine = card3d.querySelector('.about-card-shine');
            if (shine) {
                shine.style.background = `linear-gradient(${115 + x * 50}deg, transparent 32%, rgba(255,255,255,0.06) 50%, transparent 68%)`;
            }
        });
        card3d.addEventListener('mouseleave', () => {
            card3d.style.transform = '';
        });
    }

    // ==========================================
    // COPY EMAIL BUTTON
    // ==========================================
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', async () => {
            const email = copyEmailBtn.dataset.email || 'kumarshivam250104@gmail.com';
            try {
                await navigator.clipboard.writeText(email);
                copyEmailBtn.textContent = 'Copied!';
                showToast('Email copied to clipboard');
                setTimeout(() => { copyEmailBtn.textContent = 'Copy'; }, 2000);
            } catch {
                showToast(email);
            }
        });
    }

    // ==========================================
    // CONTACT FORM (properly encoded mailto draft)
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('formSubmitBtn');

    if (contactForm && submitBtn) {
        const formWrapper = document.querySelector('.contact-form-wrapper');
        contactForm.querySelectorAll('.form-input').forEach(input => {
            input.addEventListener('focus', () => {
                if (formWrapper) formWrapper.style.borderColor = 'rgba(139, 92, 246, 0.4)';
                input.parentElement.style.transform = 'translateX(3px)';
                setTimeout(() => { input.parentElement.style.transform = ''; }, 180);
            });
            input.addEventListener('blur', () => {
                if (formWrapper) formWrapper.style.borderColor = '';
            });
        });

        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            const name = document.getElementById('formName').value.trim();
            const email = document.getElementById('formEmail').value.trim();
            const subjectRaw = document.getElementById('formSubject').value.trim();
            const message = document.getElementById('formMessage').value.trim();

            if (!name || !email || !message) return;

            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            const subject = subjectRaw || `Portfolio inquiry from ${name}`;
            const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
            window.location.href = `mailto:kumarshivam250104@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            setTimeout(() => {
                submitBtn.classList.remove('loading');
                submitBtn.classList.add('success');
                showToast('Opening email draft in your mail app');

                setTimeout(() => {
                    submitBtn.classList.remove('success');
                    submitBtn.disabled = false;
                    contactForm.reset();
                }, 2800);
            }, 550);
        });
    }
})();
