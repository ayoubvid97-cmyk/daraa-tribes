// Daraa Tribes - GSAP Animations & Interactions

function initApp() {
    // Register ScrollTrigger
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    // 1. Loading Screen Animation
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
                if (typeof gsap !== 'undefined') {
                    initHeroAnimations();
                } else {
                    // Fallback if GSAP fails to load
                    document.querySelector('.hero-title').style.opacity = 1;
                    document.querySelector('.hero-subtitle').style.opacity = 1;
                    document.querySelector('.hero-cta').style.opacity = 1;
                    document.querySelector('.hero-title').style.transform = 'translateY(0)';
                    document.querySelector('.hero-subtitle').style.transform = 'translateY(0)';
                }
            }, 500);
        }, 1500);
    }

    // 2. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('nav-scrolled');
        } else {
            navbar.classList.remove('nav-scrolled');
        }
    });

    // 3. Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    let isMenuOpen = false;

    const toggleMenu = () => {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.remove('pointer-events-none', 'translate-x-full');
            mobileMenu.classList.add('opacity-100', 'translate-x-0');
            mobileBtn.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            mobileMenu.classList.add('pointer-events-none', 'translate-x-full');
            mobileMenu.classList.remove('opacity-100', 'translate-x-0');
            mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
    };

    if(mobileBtn) mobileBtn.addEventListener('click', toggleMenu);
    if(mobileLinks) mobileLinks.forEach(link => link.addEventListener('click', toggleMenu));

    // 4. Hero Animations (Fired after loader)
    function initHeroAnimations() {
        const tl = gsap.timeline();
        
        // Background slow zoom
        gsap.to('.hero-bg', {
            scale: 1,
            duration: 10,
            ease: "power1.inOut",
            yoyo: true,
            repeat: -1
        });

        tl.to('.hero-title', {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out"
        })
        .to('.hero-subtitle', {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.6")
        .to('.hero-cta', {
            opacity: 1,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.4");
    }

    // 5. Scroll Animations
    
    // About Section
    gsap.to('.about-img', {
        scrollTrigger: {
            trigger: '#about',
            start: 'top 70%',
        },
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out"
    });

    gsap.to('.about-text', {
        scrollTrigger: {
            trigger: '#about',
            start: 'top 70%',
        },
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        delay: 0.2
    });

    // About Section Extended Animations
    gsap.utils.toArray('.about-img-2').forEach(elem => {
        gsap.from(elem, {
            scrollTrigger: { trigger: elem, start: 'top 75%' },
            x: -50, opacity: 0, duration: 1, ease: "power3.out"
        });
    });

    gsap.utils.toArray('.about-text-2').forEach(elem => {
        gsap.from(elem, {
            scrollTrigger: { trigger: elem, start: 'top 75%' },
            x: 50, opacity: 0, duration: 1, ease: "power3.out", delay: 0.2
        });
    });

    
    // Name Meaning Card Animation
    gsap.to('.name-meaning-card', {
        scrollTrigger: {
            trigger: '.name-meaning-card',
            start: 'top 85%'
        },
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out"
    });

    // Band Section
    gsap.to('#band .section-header', {
        scrollTrigger: { trigger: '#band', start: 'top 75%' },
        y: 0, opacity: 1, duration: 0.8, ease: "power3.out"
    });

    // Discography Animations
    gsap.to('#discography .section-header', {
        scrollTrigger: { trigger: '#discography', start: 'top 75%' },
        y: 0, opacity: 1, duration: 0.8, ease: "power3.out"
    });

    gsap.utils.toArray('.album-row').forEach(elem => {
        gsap.to(elem, {
            scrollTrigger: { trigger: elem, start: 'top 75%' },
            y: 0, opacity: 1, duration: 1, ease: "power3.out"
        });
    });

    // Music Section
    gsap.to('#music .section-header', {
        scrollTrigger: {
            trigger: '#music',
            start: 'top 75%',
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out"
    });

    gsap.to('.album-card', {
        scrollTrigger: {
            trigger: '#band',
            start: 'top 70%',
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out"
    });

    // Videos Section
    gsap.to('#videos .section-header', {
        scrollTrigger: {
            trigger: '#videos',
            start: 'top 75%',
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out"
    });

    gsap.to('.video-card', {
        scrollTrigger: {
            trigger: '#videos',
            start: 'top 60%',
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    });

    // Tour Section
    gsap.to('#tour .section-header', {
        scrollTrigger: {
            trigger: '#tour',
            start: 'top 75%',
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out"
    });

    gsap.to('.tour-item', {
        scrollTrigger: {
            trigger: '.tour-list',
            start: 'top 80%',
        },
        x: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out"
    });

    // Footer Section
    if (document.querySelector('.footer-content')) gsap.to('.footer-content', {
        scrollTrigger: {
            trigger: '#contact',
            start: 'top 80%'
        },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out"
    });

    // Timeline Animations
    gsap.utils.toArray('.timeline-item').forEach((elem, i) => {
        gsap.to(elem, {
            scrollTrigger: { trigger: elem, start: 'top 85%' },
            y: 0, opacity: 1, duration: 1, ease: "power3.out"
        });
        // Light up the year's dot once the scroll line reaches it
        ScrollTrigger.create({
            trigger: elem, start: 'top 55%',
            onEnter: () => elem.classList.add('is-active'),
            onLeaveBack: () => elem.classList.remove('is-active')
        });
    });

    // "+ more shows" / "Show less": when a year is closed again, put the button
    // back where it was on screen when it was opened, so the reader can carry on
    // scrolling through the other years.
    document.querySelectorAll('.tl-more').forEach((d) => {
        const sum = d.querySelector('summary');
        sum.addEventListener('click', () => {
            if (!d.open) d.dataset.y = sum.getBoundingClientRect().top;
        });
        d.addEventListener('toggle', () => {
            if (!d.open && d.dataset.y !== undefined) {
                const diff = sum.getBoundingClientRect().top - parseFloat(d.dataset.y);
                const html = document.documentElement, prev = html.style.scrollBehavior;
                html.style.scrollBehavior = 'auto';
                window.scrollBy(0, diff);
                html.style.scrollBehavior = prev;
            }
            ScrollTrigger.refresh();
        });
    });

    // Timeline line fills with colour as you scroll through the years
    const tlProgress = document.querySelector('.tl-progress');
    if (tlProgress) {
        gsap.fromTo(tlProgress, { scaleY: 0, x: 0, xPercent: 0 }, {
            scaleY: 1, ease: 'none',
            scrollTrigger: { trigger: tlProgress.parentElement, start: 'top 55%', end: 'bottom 55%', scrub: 0.4 }
        });
    }

}

// Initialize the app immediately since script is at the end of the body
initApp();


// --- Custom Music Player ---
let ytPlayer;
let playerReady = false;
let isPlaying = false;
let progressInterval;

window.onYouTubeIframeAPIReady = function() {
    ytPlayer = new YT.Player('hidden-player', {
        height: '0',
        width: '0',
        videoId: 'E8M6X-7hLWQ', // Daraa Tribes - Ragsa (Official Audio), Torat Vol. 1
        playerVars: {
            'playsinline': 1,
            'controls': 0,
            'disablekb': 1,
            'fs': 0,
            'rel': 0
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });

}

// Watch section: each video shows a thumbnail and only loads YouTube when clicked.
// Only one video plays at a time.
window.watchPlayers = window.watchPlayers || [];
function loadVideo(btn) {
    const id = btn.dataset.yt;
    const holder = document.createElement('div');
    holder.className = btn.className.replace('yt-facade', 'yt-holder');
    const inner = document.createElement('div');
    holder.appendChild(inner);
    btn.replaceWith(holder);
    if (window.YT && YT.Player) {
        const p = new YT.Player(inner, {
            videoId: id,
            playerVars: { autoplay: 1, rel: 0, playsinline: 1 },
            events: {
                'onReady': function(e) { e.target.playVideo(); },
                'onStateChange': function(e) {
                    if (e.data === YT.PlayerState.PLAYING) pauseAllExcept(e.target);
                }
            }
        });
        window.watchPlayers.push(p);
    } else {
        inner.outerHTML = '<iframe src="https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0" title="' +
            (btn.getAttribute('aria-label') || '') + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    }
}
document.querySelectorAll('#videos .yt-facade').forEach(function(btn) {
    btn.addEventListener('click', function() { loadVideo(btn); });
});

// Pause every video (and the Latest Single player) except the one that just started
function pauseAllExcept(active) {
    (window.watchPlayers || []).forEach(function(p) {
        if (p !== active && typeof p.pauseVideo === 'function') {
            try { if (p.getPlayerState && p.getPlayerState() === YT.PlayerState.PLAYING) p.pauseVideo(); } catch (err) {}
        }
    });
    if (active !== ytPlayer && ytPlayer && isPlaying && typeof ytPlayer.pauseVideo === 'function') {
        ytPlayer.pauseVideo();
    }
}

function onPlayerReady(event) {
    playerReady = true;
    const duration = ytPlayer.getDuration();
    if (duration > 0) {
        document.getElementById('time-total').innerText = formatTime(duration);
    }
}

function onPlayerStateChange(event) {
    const playIcon = document.getElementById('play-icon');
    const pauseIcon = document.getElementById('pause-icon');
    const card = document.querySelector('.single-player');
    if (card) card.classList.toggle('is-playing', event.data == YT.PlayerState.PLAYING);

    if (event.data == YT.PlayerState.PLAYING) {
        isPlaying = true;
        pauseAllExcept(ytPlayer);
        if(playIcon) playIcon.classList.add('hidden');
        if(pauseIcon) pauseIcon.classList.remove('hidden');
        progressInterval = setInterval(updateProgressBar, 500);
    } else {
        isPlaying = false;
        if(playIcon) playIcon.classList.remove('hidden');
        if(pauseIcon) pauseIcon.classList.add('hidden');
        clearInterval(progressInterval);
    }
}

function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return min + ':' + (sec < 10 ? '0' : '') + sec;
}

function updateProgressBar() {
    if (!playerReady) return;
    const currentTime = ytPlayer.getCurrentTime();
    const duration = ytPlayer.getDuration();
    
    if (duration > 0) {
        const progressPercent = (currentTime / duration) * 100;
        const pBar = document.getElementById('progress-bar');
        const tCur = document.getElementById('time-current');
        const tTot = document.getElementById('time-total');
        if(pBar) pBar.style.width = progressPercent + '%';
        if(tCur) tCur.innerText = formatTime(currentTime);
        if(tTot) tTot.innerText = formatTime(duration);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const playBtn = document.getElementById('main-play-btn');
    const albumCover = document.getElementById('album-cover-play');
    const progressContainer = document.getElementById('progress-container');
    
    function togglePlay(e) {
        if (!playerReady) return;
        e.stopPropagation();
        if (isPlaying) {
            ytPlayer.pauseVideo();
        } else {
            ytPlayer.playVideo();
        }
    }

    if (playBtn) playBtn.addEventListener('click', togglePlay);
    if (albumCover) {
        albumCover.addEventListener('click', togglePlay);
        albumCover.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); togglePlay(e); }
        });
    }
    
    if (progressContainer) {
        progressContainer.addEventListener('click', (e) => {
            if (!playerReady) return;
            e.stopPropagation();
            const rect = progressContainer.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const percentage = clickX / rect.width;
            ytPlayer.seekTo(ytPlayer.getDuration() * percentage, true);
            if (!isPlaying) ytPlayer.playVideo();
        });
    }
});
