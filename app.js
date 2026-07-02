/**
 * Magical Memory Card - Application Engine
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const memoryCard = document.getElementById('memory-card');
    const frontPhotoImg = document.getElementById('front-photo-img');
    const flipBackBtn = document.getElementById('flip-back-btn');
    const bgMusic = document.getElementById('bg-music');
    const emojisContainer = document.getElementById('emojis-container');
    const shakeWarning = document.getElementById('shake-warning');
    const sparklesContainer = document.getElementById('sparkles-container');
    const endingOverlay = document.getElementById('ending-overlay');
    const cardContainer = document.querySelector('.card-container');
    const reopenBtn = document.getElementById('reopen-btn');
    
    // New Interactive Elements
    const polaroidOverlay = document.getElementById('polaroid-overlay');
    const jukeboxPlayBtn = document.getElementById('jukebox-play');
    const reelL = document.getElementById('reel-l');
    const reelR = document.getElementById('reel-r');
    const starJar = document.getElementById('star-jar');
    const starNotePopup = document.getElementById('star-note-popup');
    const starNoteText = document.getElementById('star-note-text');
    const closeStarNoteBtn = document.getElementById('close-star-note');

    // Tab Elements
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    // Live Counter Elements
    const chatDaysVal = document.getElementById('chat-days');
    const chatHoursVal = document.getElementById('chat-hours');
    const chatMinsVal = document.getElementById('chat-mins');
    const chatSecsVal = document.getElementById('chat-secs');

    const photoDaysVal = document.getElementById('photo-days');
    const photoHoursVal = document.getElementById('photo-hours');
    const photoMinsVal = document.getElementById('photo-mins');
    const photoSecsVal = document.getElementById('photo-secs');

    // Typing Elements
    const typingText = document.getElementById('typing-text');
    const restartLetterBtn = document.getElementById('restart-letter-btn');

    // Gallery Carousel Elements
    const carouselSlide = document.getElementById('carousel-slide');
    const prevBtn = document.getElementById('gallery-prev');
    const nextBtn = document.getElementById('gallery-next');
    // dots are rendered dynamically

    // Scratch Card Elements
    const scratchCanvas = document.getElementById('scratch-canvas');
    const resetScratchBtn = document.getElementById('reset-scratch-btn');

    // Quiz Elements
    const quizOptions = document.querySelectorAll('.quiz-options button');
    const quizResult = document.getElementById('quiz-result');
    const quizResultText = quizResult.querySelector('.quiz-result-text');

    // Compliment & Funny Messages Elements
    const complimentText = document.getElementById('compliment-text');
    const complimentBtn = document.getElementById('compliment-btn');
    const funnyText = document.getElementById('funny-text');
    const funnyBtn = document.getElementById('funny-btn');

    // Love Meter Elements
    const meterFill = document.getElementById('meter-fill');
    const meterText = document.getElementById('meter-text');
    const meterSubtitle = document.getElementById('meter-subtitle');

    // Surprises Elements
    const surpriseBtn = document.getElementById('surprise-btn');
    const hugBtn = document.getElementById('hug-btn');
    const surpriseModal = document.getElementById('surprise-modal');
    const closeSurpriseBtn = document.getElementById('close-surprise-btn');
    const surpriseElement = document.getElementById('surprise-element');
    const secretHeart = document.getElementById('secret-heart');
    const certificateBox = document.getElementById('certificate-box');
    const downloadCertBtn = document.getElementById('download-cert-btn');

    // Canvas Particles
    const particleCanvas = document.getElementById('particle-canvas');
    const ctx = particleCanvas.getContext('2d');

    // Application State Variables
    let isFlipped = false;
    let clickTimes = [];
    let isShaking = false;
    let secretClickCount = 0;
    let currentGalleryIndex = 0;
    let scratchPercentage = 0;
    let isDrawing = false;
    let typingIntervalId = null;

    // Photos list
    const photos = [
        'assets/photos/photo1.jpg',
        'assets/photos/photo2.jpg',
        'assets/photos/photo3.jpg',
        'assets/photos/photo4.jpg',
        'assets/photos/gallery5.jpg',
        'assets/photos/gallery6.jpg',
        'assets/photos/gallery7.png',
        'assets/photos/gallery8.png',
        'assets/photos/gallery9.png'
    ];

    // Dates for Journey Counters
    const firstChatDate = new Date('2026-05-05T19:42:00');
    const firstPhotoDate = new Date('2026-05-06T12:30:00');

    // Compliment and Funny Message Pools
    const compliments = [
        "Your smile is dangerous 😍",
        "You make ordinary days special. ✨",
        "You are my favorite person. ❤️",
        "You light up my whole world! 🌟",
        "You're the marshmallows to my hot chocolate! ☕",
        "Officially the cutest face on Earth! 🌸",
        "Every day with you is a gorgeous adventure.",
        "Your kind heart makes me melt... 🫠",
        "You are my human sunshine! ☀️"
    ];

    const funnyMessages = [
        "Warning: Looking at you causes extreme happiness. 😍",
        "You stole my heart... please don't return it! 🔒",
        "You owe me one giant, bone-crushing hug. 🤗",
        "Congratulations! You are officially the cutest person ever.",
        "My favorite notification is your name on my phone. 💬",
        "I love you more than pizza. And that's a huge deal. 🍕",
        "I'm wearing the smile you gave me! 😊",
        "Are you a magician? Because whenever I look at you, everyone else disappears."
    ];

    /* ==========================================================================
       1. Particle Engine (Hearts & Confetti Fireworks)
       ========================================================================== */
    let particles = [];
    
    // Resize canvas
    function resizeCanvas() {
        particleCanvas.width = window.innerWidth;
        particleCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor(x, y, type = 'heart') {
            this.x = x;
            this.y = y;
            this.type = type; // 'heart' or 'confetti'
            this.size = Math.random() * 12 + 6;
            this.speedX = Math.random() * 6 - 3;
            this.speedY = Math.random() * -6 - 2;
            this.color = this.getRandomColor();
            this.opacity = 1;
            this.decay = Math.random() * 0.015 + 0.01;
            this.angle = Math.random() * Math.PI * 2;
            this.angularSpeed = Math.random() * 0.1 - 0.05;
        }

        getRandomColor() {
            const colors = [
                '#ff758c', '#ff7eb3', '#ff527b', '#ff8fa3', 
                '#ffd3e8', '#ffd166', '#06d6a0', '#118ab2', '#83306f'
            ];
            return colors[Math.floor(Math.random() * colors.length)];
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.y += 0.8; // subtle gravity
            this.angle += this.angularSpeed;
            this.opacity -= this.decay;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle);

            if (this.type === 'heart') {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                // Custom heart drawing
                const size = this.size;
                ctx.moveTo(0, -size / 4);
                ctx.bezierCurveTo(-size / 2, -size / 2 - size / 4, -size, -size / 4, -size, size / 4);
                ctx.bezierCurveTo(-size, size, 0, size * 1.3, 0, size * 1.5);
                ctx.bezierCurveTo(0, size * 1.3, size, size, size, size / 4);
                ctx.bezierCurveTo(size, -size / 4, size / 2, -size / 2 - size / 4, 0, -size / 4);
                ctx.closePath();
                ctx.fill();
            } else {
                // Confetti rectangle or circle
                ctx.fillStyle = this.color;
                if (Math.random() > 0.5) {
                    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
                } else {
                    ctx.beginPath();
                    ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            ctx.restore();
        }
    }

    // Spawn Burst
    function spawnBurst(x, y, count = 20, type = 'heart') {
        for (let i = 0; i < count; i++) {
            particles.push(new Particle(x, y, type));
        }
    }

    // Animation loop
    function animateParticles() {
        ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
        
        // Spawn occasional slow rising hearts/emojis if idle
        if (Math.random() < 0.05 && particles.length < 50) {
            const rx = Math.random() * particleCanvas.width;
            const ry = particleCanvas.height + 20;
            const p = new Particle(rx, ry, 'heart');
            p.speedY = Math.random() * -2 - 1;
            p.speedX = Math.random() * 2 - 1;
            p.decay = 0.005; // last longer
            particles.push(p);
        }

        particles = particles.filter(p => p.opacity > 0);
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        requestAnimationFrame(animateParticles);
    }
    requestAnimationFrame(animateParticles);

    /* ==========================================================================
       2. Front Sparkles Generator
       ========================================================================== */
    function createFrontSparkles() {
        const count = 12;
        for (let i = 0; i < count; i++) {
            const sparkle = document.createElement('div');
            sparkle.classList.add('sparkle');
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animationDelay = Math.random() * 2 + 's';
            sparkle.style.animationDuration = Math.random() * 2 + 1 + 's';
            sparklesContainer.appendChild(sparkle);
        }
    }
    createFrontSparkles();

    /* ==========================================================================
       3. Card Flip & Shake Logic (Rapid clicks)
       ========================================================================== */
    
    // Toggle card flip
    function toggleFlip(e) {
        // If not revealed yet, ignore clicks to flip
        if (!isRevealed && !isFlipped) return;

        // Prevent flipping back if clicks are inside interactive areas of the back side
        if (isFlipped && !e.target.closest('#flip-back-btn')) {
            return;
        }

        // If card is already shaking, ignore clicking
        if (isShaking) return;

        // Check for rapid clicks on front face
        if (!isFlipped) {
            const now = Date.now();
            clickTimes.push(now);
            
            // Retain only clicks in the last 1.5 seconds
            clickTimes = clickTimes.filter(t => now - t < 1500);

            if (clickTimes.length >= 5) {
                triggerShake();
                clickTimes = []; // reset
                return;
            }
        }

        isFlipped = !isFlipped;
        if (isFlipped) {
            memoryCard.classList.add('flipped');
            // Trigger explosion from card center
            const rect = memoryCard.getBoundingClientRect();
            spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 40, 'heart');
            spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 20, 'confetti');
            
            // Start music automatically!
            if (bgMusic && bgMusic.paused) {
                bgMusic.play().catch(err => {
                    console.log("Audio playback failed automatically: ", err);
                });
            }

            // Trigger typewriter letter
            setTimeout(startTypingLetter, 600);
        } else {
            memoryCard.classList.remove('flipped');
            // Small burst on closing
            const rect = memoryCard.getBoundingClientRect();
            spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 15, 'heart');
        }
    }

    // Trigger playful heart breaking shake warning
    function triggerShake() {
        if (isShaking) return;
        isShaking = true;
        
        memoryCard.classList.add('shake-active');
        shakeWarning.classList.add('show');
        
        // Spawn lots of grey particles or break effect particles
        const rect = memoryCard.getBoundingClientRect();
        spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 30, 'heart');

        setTimeout(() => {
            memoryCard.classList.remove('shake-active');
            shakeWarning.classList.remove('show');
            isShaking = false;
        }, 1800);
    }

    // Add event listeners to card
    memoryCard.addEventListener('click', toggleFlip);
    flipBackBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // prevent immediate click propagation
        
        // Trigger ending overlay
        endingOverlay.classList.remove('hidden');
        setTimeout(() => {
            endingOverlay.classList.add('show');
        }, 50);

        // Fade out card container
        cardContainer.classList.add('fade-out-card');

        // Massive heart burst on ending
        spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 40, 'heart');
        spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 30, 'confetti');

        // Launch extra floating emojis
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const em = document.createElement('div');
                em.classList.add('emoji-fly');
                em.textContent = ['❤️', '💖', '✨', '🌸', '🥰', '😊'][Math.floor(Math.random() * 6)];
                em.style.left = (Math.random() * 80 + 10) + 'vw';
                em.style.setProperty('--drift', (Math.random() * 100 - 50) + 'px');
                em.style.transform = `scale(${Math.random() * 1.5 + 1})`;
                em.style.animationDuration = (Math.random() * 2 + 3) + 's';
                emojisContainer.appendChild(em);
                setTimeout(() => em.remove(), 5000);
            }, i * 100);
        }
    });

    reopenBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Change front photo to couple.jpg and caption to "Us against the world... ❤️"
        frontPhotoImg.src = 'assets/photos/couple.jpg';
        const polaroidCaption = document.querySelector('.polaroid-caption span');
        if (polaroidCaption) {
            polaroidCaption.textContent = "Us against the world... ❤️";
        }

        // Reopen card
        endingOverlay.classList.remove('show');
        setTimeout(() => {
            endingOverlay.classList.add('hidden');
        }, 1000);

        cardContainer.classList.remove('fade-out-card');
        
        // Flip card back to front
        isFlipped = false;
        memoryCard.classList.remove('flipped');
    });

    /* ==========================================================================
       4. Tab Navigation Controller
       ========================================================================== */
    tabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent card flip
            const targetTab = btn.getAttribute('data-tab');

            // Set active class on buttons
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Set active class on contents
            tabContents.forEach(c => c.classList.remove('active'));
            document.getElementById(targetTab).classList.add('active');

            // Specific tab entry triggers
            if (targetTab === 'tab-playroom') {
                // Initialize/Animate Love Meter
                setTimeout(animateLoveMeter, 200);
            }
            if (targetTab === 'tab-story') {
                // Read note again if tab is clicked
                startTypingLetter();
            }
        });
    });



    /* ==========================================================================
       6. Live Journey Counters (Real-time Count-up)
       ========================================================================== */
    function updateCounterHelper(startDate, daysEl, hoursEl, minsEl, secsEl) {
        const now = new Date();
        const diffMs = now - startDate;

        if (diffMs < 0) {
            daysEl.textContent = "000";
            hoursEl.textContent = "00";
            minsEl.textContent = "00";
            secsEl.textContent = "00";
            return;
        }

        const msPerDay = 1000 * 60 * 60 * 24;
        const msPerHour = 1000 * 60 * 60;
        const msPerMin = 1000 * 60;
        const msPerSec = 1000;

        const days = Math.floor(diffMs / msPerDay);
        const hours = Math.floor((diffMs % msPerDay) / msPerHour);
        const mins = Math.floor((diffMs % msPerHour) / msPerMin);
        const secs = Math.floor((diffMs % msPerMin) / msPerSec);

        // Format digits with leading zeros
        daysEl.textContent = String(days).padStart(3, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minsEl.textContent = String(mins).padStart(2, '0');
        secsEl.textContent = String(secs).padStart(2, '0');
    }

    function updateCounter() {
        // Update both counters
        updateCounterHelper(firstChatDate, chatDaysVal, chatHoursVal, chatMinsVal, chatSecsVal);
        updateCounterHelper(firstPhotoDate, photoDaysVal, photoHoursVal, photoMinsVal, photoSecsVal);
    }

    setInterval(updateCounter, 1000);
    updateCounter();

    /* ==========================================================================
       7. Typing Animation Note
       ========================================================================== */
    const noteContent = "Dear Best Human...\n\nI have something to tell you...\n\nYou make my life so much brighter! ❤️\n\nThanks for being my absolute favorite notification, my daily laugh, and my cozy place. You are truly certified cute. Valid forever! 😊";

    function startTypingLetter() {
        if (typingIntervalId) {
            clearInterval(typingIntervalId);
        }
        typingText.textContent = "";
        
        let index = 0;
        typingIntervalId = setInterval(() => {
            if (index < noteContent.length) {
                typingText.textContent += noteContent.charAt(index);
                index++;
            } else {
                clearInterval(typingIntervalId);
                typingIntervalId = null;
            }
        }, 40);
    }

    restartLetterBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        startTypingLetter();
        const rect = restartLetterBtn.getBoundingClientRect();
        spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 8, 'heart');
    });

    /* ==========================================================================
       8. Image Gallery Carousel Slider
       ========================================================================== */
    // Dynamic Carousel Renderer
    function initCarousel() {
        carouselSlide.innerHTML = '';
        const dotsContainer = document.getElementById('carousel-dots');
        dotsContainer.innerHTML = '';

        const captions = [
            "Simply Beautiful 😍",
            "Smiling Bright ✨",
            "Soft & Elegant 🌸",
            "Cute Thinking Pose 🤔❤️",
            "Radiant & Traditional 💛",
            "Breathtaking Blooms 💐",
            "Elegant and Bold 🖤",
            "Adorable Expressions 🥰",
            "Vibrant Energy ⚡"
        ];

        photos.forEach((src, idx) => {
            const item = document.createElement('div');
            item.classList.add('gallery-item');
            if (idx === 0) item.classList.add('active');

            const img = document.createElement('img');
            img.src = src;
            img.alt = `Pose ${idx + 1}`;

            const caption = document.createElement('div');
            caption.classList.add('gallery-caption');
            caption.textContent = captions[idx] || `Pose ${idx + 1} ❤️`;

            item.appendChild(img);
            item.appendChild(caption);
            carouselSlide.appendChild(item);

            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (idx === 0) dot.classList.add('active');
            dot.setAttribute('data-index', idx);
            dot.addEventListener('click', (e) => {
                e.stopPropagation();
                currentGalleryIndex = idx;
                updateCarousel();
            });
            dotsContainer.appendChild(dot);
        });

        carouselSlide.style.width = `${photos.length * 100}%`;
        const galleryItems = carouselSlide.querySelectorAll('.gallery-item');
        galleryItems.forEach(item => {
            item.style.width = `${100 / photos.length}%`;
        });
    }

    function updateCarousel() {
        const translatePct = currentGalleryIndex * (100 / photos.length);
        carouselSlide.style.transform = `translateX(-${translatePct}%)`;
        
        const allDots = document.querySelectorAll('#carousel-dots .dot');
        allDots.forEach((dot, idx) => {
            if (idx === currentGalleryIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });

        frontPhotoImg.src = photos[currentGalleryIndex];
    }

    initCarousel();

    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentGalleryIndex = (currentGalleryIndex - 1 + photos.length) % photos.length;
        updateCarousel();
    });

    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentGalleryIndex = (currentGalleryIndex + 1) % photos.length;
        updateCarousel();
    });

    // Touch Swipe support for gallery
    let touchStartX = 0;
    let touchEndX = 0;
    
    carouselSlide.addEventListener('touchstart', (e) => {
        e.stopPropagation();
        touchStartX = e.changedTouches[0].screenX;
    }, {passive: true});

    carouselSlide.addEventListener('touchend', (e) => {
        e.stopPropagation();
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, {passive: true});

    function handleSwipe() {
        if (touchStartX - touchEndX > 50) {
            // Swipe Left -> Next
            currentGalleryIndex = (currentGalleryIndex + 1) % photos.length;
            updateCarousel();
        } else if (touchEndX - touchStartX > 50) {
            // Swipe Right -> Prev
            currentGalleryIndex = (currentGalleryIndex - 1 + photos.length) % photos.length;
            updateCarousel();
        }
    }

    /* ==========================================================================
       9. HTML5 Scratch Card Component
       ========================================================================== */
    const canvasCtx = scratchCanvas.getContext('2d');
    
    function initScratchCard() {
        scratchCanvas.width = scratchCanvas.offsetWidth;
        scratchCanvas.height = scratchCanvas.offsetHeight;
        
        // Fill canvas with shiny gradient
        const grad = canvasCtx.createLinearGradient(0, 0, scratchCanvas.width, scratchCanvas.height);
        grad.addColorStop(0, '#ff758c');
        grad.addColorStop(0.5, '#ff7eb3');
        grad.addColorStop(1, '#83306f');
        
        canvasCtx.fillStyle = grad;
        canvasCtx.fillRect(0, 0, scratchCanvas.width, scratchCanvas.height);
        
        // Draw scratch hint overlay pattern (hearts/sparkles)
        canvasCtx.strokeStyle = 'rgba(255,255,255,0.15)';
        canvasCtx.lineWidth = 2;
        for (let i = 0; i < scratchCanvas.width; i += 30) {
            canvasCtx.beginPath();
            canvasCtx.moveTo(i, 0);
            canvasCtx.lineTo(i + 30, scratchCanvas.height);
            canvasCtx.stroke();
        }

        // Add instructions text on top of scratch surface
        canvasCtx.fillStyle = '#ffffff';
        canvasCtx.font = '600 16px Quicksand, sans-serif';
        canvasCtx.textAlign = 'center';
        canvasCtx.textBaseline = 'middle';
        canvasCtx.shadowColor = 'rgba(0,0,0,0.3)';
        canvasCtx.shadowBlur = 4;
        canvasCtx.fillText('Scratch Me! ✨', scratchCanvas.width / 2, scratchCanvas.height / 2);
        
        // Reset canvas shadow for painting
        canvasCtx.shadowBlur = 0;
        
        scratchPercentage = 0;
        scratchCanvas.style.opacity = '1';
        scratchCanvas.style.pointerEvents = 'auto';
    }

    // Set scratch drawing event handling
    function getMousePos(canvasDom, clientX, clientY) {
        const rect = canvasDom.getBoundingClientRect();
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    }

    function scratch(x, y) {
        canvasCtx.globalCompositeOperation = 'destination-out';
        canvasCtx.beginPath();
        canvasCtx.arc(x, y, 20, 0, Math.PI * 2);
        canvasCtx.fill();
        
        // Check scratch progress occasionally
        checkScratchedPercentage();
    }

    function checkScratchedPercentage() {
        const imgData = canvasCtx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height);
        const pixels = imgData.data;
        let transparentPixels = 0;
        
        // Loop through alpha channel bytes (every 4th byte)
        for (let i = 3; i < pixels.length; i += 4) {
            if (pixels[i] === 0) {
                transparentPixels++;
            }
        }
        
        scratchPercentage = (transparentPixels / (pixels.length / 4)) * 100;
        
        if (scratchPercentage > 55) {
            // Auto reveal secret with fade animation!
            scratchCanvas.style.transition = 'opacity 0.6s ease';
            scratchCanvas.style.opacity = '0';
            scratchCanvas.style.pointerEvents = 'none';
            
            // Trigger explosion!
            const rect = scratchCanvas.getBoundingClientRect();
            spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 25, 'heart');
            spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 15, 'confetti');
        }
    }

    // Canvas Events
    scratchCanvas.addEventListener('mousedown', (e) => {
        e.stopPropagation();
        isDrawing = true;
        const pos = getMousePos(scratchCanvas, e.clientX, e.clientY);
        scratch(pos.x, pos.y);
    });

    scratchCanvas.addEventListener('mousemove', (e) => {
        e.stopPropagation();
        if (!isDrawing) return;
        const pos = getMousePos(scratchCanvas, e.clientX, e.clientY);
        scratch(pos.x, pos.y);
    });

    window.addEventListener('mouseup', () => {
        isDrawing = false;
    });

    // Touch events for mobile
    scratchCanvas.addEventListener('touchstart', (e) => {
        e.stopPropagation();
        isDrawing = true;
        const touch = e.touches[0];
        const pos = getMousePos(scratchCanvas, touch.clientX, touch.clientY);
        scratch(pos.x, pos.y);
    }, {passive: true});

    scratchCanvas.addEventListener('touchmove', (e) => {
        e.stopPropagation();
        if (!isDrawing) return;
        const touch = e.touches[0];
        const pos = getMousePos(scratchCanvas, touch.clientX, touch.clientY);
        scratch(pos.x, pos.y);
    }, {passive: true});

    resetScratchBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        initScratchCard();
        const rect = resetScratchBtn.getBoundingClientRect();
        spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 10, 'heart');
    });

    // Initialize scratch card layout
    setTimeout(initScratchCard, 500);

    /* ==========================================================================
       10. Interactive Love Quiz
       ========================================================================== */
    quizOptions.forEach(opt => {
        opt.addEventListener('click', (e) => {
            e.stopPropagation();
            const ans = opt.getAttribute('data-answer');

            if (ans === 'right') {
                opt.classList.add('correct');
                quizResultText.textContent = "Exactly! You ❤️ are 100% the cutest, warmest, and most wonderful person ever! 😍🎉";
                quizResult.className = "hidden-quiz-result show";
                
                // Explosions!
                const rect = opt.getBoundingClientRect();
                spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 25, 'heart');
                spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 20, 'confetti');
                
                // Disable options
                quizOptions.forEach(b => b.disabled = true);
            } else {
                opt.classList.add('incorrect');
                
                // Mini shake of button
                opt.style.animation = 'shakeElements 0.3s ease';
                setTimeout(() => opt.style.animation = '', 300);
                
                // Spawn a few teasing hearts
                const rect = opt.getBoundingClientRect();
                spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 5, 'heart');
            }
        });
    });

    /* ==========================================================================
       11. Compliment & Funny Warning Generators
       ========================================================================== */
    complimentBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const currentComp = complimentText.textContent;
        let newComp = currentComp;
        
        while (newComp === currentComp) {
            newComp = compliments[Math.floor(Math.random() * compliments.length)];
        }
        
        complimentText.textContent = newComp;
        
        // Spawn small confetti pop
        const rect = complimentBtn.getBoundingClientRect();
        spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 12, 'confetti');
        spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 12, 'heart');
    });

    funnyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const currentMsg = funnyText.textContent;
        let newMsg = currentMsg;

        while (newMsg === currentMsg) {
            newMsg = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
        }

        funnyText.textContent = newMsg;

        // Small shake animation on box
        funnyText.parentElement.style.animation = 'shakeElements 0.3s ease';
        setTimeout(() => funnyText.parentElement.style.animation = '', 300);
    });

    /* ==========================================================================
       12. Love Meter Progress Bar Animation
       ========================================================================== */
    function animateLoveMeter() {
        meterFill.style.width = '0%';
        meterText.textContent = '0%';
        meterSubtitle.textContent = 'Analyzing cuddle coefficients...';

        setTimeout(() => {
            meterFill.style.width = '100%';
            meterText.textContent = '101%';
            meterSubtitle.textContent = 'Overflow Detected ❤️ - Too much love!';
            
            // Spawn fireworks
            const rect = meterFill.getBoundingClientRect();
            spawnBurst(rect.left + rect.width, rect.top + rect.height / 2, 15, 'heart');
        }, 400);
    }

    /* ==========================================================================
       13. Gift & Secrets (Hugs, Surprises, Certificates)
       ========================================================================== */
    
    // Hug generator - launches flying emojis
    function sendVirtualHug(e) {
        e.stopPropagation();
        
        // Notification message
        const rect = hugBtn.getBoundingClientRect();
        spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 20, 'heart');

        // Launch 15 emojis upwards
        const icons = ['🤗', '💖', '✨', '🌸', '🥰', '🦋', '🧸', '💋', '❤️'];
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const em = document.createElement('div');
                em.classList.add('emoji-fly');
                em.textContent = icons[Math.floor(Math.random() * icons.length)];
                
                // Random position and drift
                em.style.left = (Math.random() * 80 + 10) + 'vw';
                em.style.setProperty('--drift', (Math.random() * 100 - 50) + 'px');
                
                // Random size & speed
                const size = Math.random() * 1.5 + 1;
                em.style.transform = `scale(${size})`;
                em.style.animationDuration = (Math.random() * 2 + 3) + 's';
                
                emojisContainer.appendChild(em);
                
                // Cleanup
                setTimeout(() => em.remove(), 5000);
            }, i * 150);
        }

        // Update button text temporarily
        const originalText = hugBtn.textContent;
        hugBtn.textContent = "Virtual Hug Sent! ❤️";
        hugBtn.disabled = true;
        setTimeout(() => {
            hugBtn.textContent = originalText;
            hugBtn.disabled = false;
        }, 2000);
    }

    hugBtn.addEventListener('click', sendVirtualHug);

    // Surprise Modal opener
    const surprisePool = [
        {
            type: 'text',
            content: '🎁 SURPRISE!\n\nYou owe me a hot cup of coffee and a long stroll in the park! ☕🍂'
        },
        {
            type: 'sticker',
            content: '🤗',
            message: 'You are officially the softest teddy bear in my life!'
        },
        {
            type: 'compliment',
            content: '❤️ Special Fact: 8 billion people, and you are my absolute favorite human.'
        }
    ];

    surpriseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        
        const randomSurprise = surprisePool[Math.floor(Math.random() * surprisePool.length)];
        surpriseElement.innerHTML = ''; // clear

        if (randomSurprise.type === 'sticker') {
            surpriseElement.innerHTML = `
                <div style="font-size: 5rem; animation: heartbeat 1s infinite">${randomSurprise.content}</div>
                <div class="surprise-message">${randomSurprise.message}</div>
            `;
        } else {
            surpriseElement.innerHTML = `
                <div class="surprise-message" style="white-space: pre-line;">${randomSurprise.content}</div>
            `;
        }

        surpriseModal.classList.remove('hidden');
        
        // Spawn particles
        const rect = surpriseBtn.getBoundingClientRect();
        spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 20, 'confetti');
    });

    closeSurpriseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        surpriseModal.classList.add('hidden');
    });

    // Close modal when clicking background
    surpriseModal.addEventListener('click', (e) => {
        if (e.target === surpriseModal) {
            surpriseModal.classList.add('hidden');
        }
    });

    // Secret heart triggers Certificate
    secretHeart.addEventListener('click', (e) => {
        e.stopPropagation();
        secretClickCount++;

        // Add visual reaction to clicking
        secretHeart.style.transform = 'scale(1.4)';
        setTimeout(() => secretHeart.style.transform = '', 150);

        const rect = secretHeart.getBoundingClientRect();
        spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 8, 'heart');

        if (secretClickCount >= 5 && certificateBox.classList.contains('hidden')) {
            // Unlock secret certificate
            certificateBox.classList.remove('hidden');
            secretHeart.style.display = 'none'; // hide heart trigger
            document.getElementById('secret-hint-text').innerHTML = "🎉 Secret Unlocked!<br>You are my favorite human ❤️";
            
            // Huge fireworks pop
            spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 40, 'confetti');
            spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 40, 'heart');
        }
    });

    // Print certificate handler
    downloadCertBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        window.print();
    });

    /* ==========================================================================
       21. Polaroid Reveal Overlay Logic (Phone and PC Rubbing)
       ========================================================================== */
    let revealProgress = 0;
    let isRevealed = false;
    let lastX = null;
    let lastY = null;

    function handleRevealMove(x, y) {
        if (isRevealed) return;

        if (lastX !== null && lastY !== null) {
            const distance = Math.sqrt(Math.pow(x - lastX, 2) + Math.pow(y - lastY, 2));
            // Cap single contribution to avoid huge touch jumps
            if (distance > 1 && distance < 100) {
                revealProgress += distance * 0.15; // sensitivity coefficient
                
                // Spawn tiny sparkles where they rub
                const rect = polaroidOverlay.getBoundingClientRect();
                createSparkleAt(x - rect.left, y - rect.top);

                if (revealProgress >= 100) {
                    revealProgress = 100;
                    isRevealed = true;
                    polaroidOverlay.classList.add('revealed');
                    
                    // Trigger massive heart burst from card center
                    const cardRect = memoryCard.getBoundingClientRect();
                    spawnBurst(cardRect.left + cardRect.width / 2, cardRect.top + cardRect.height / 2, 40, 'heart');
                    spawnBurst(cardRect.left + cardRect.width / 2, cardRect.top + cardRect.height / 2, 20, 'confetti');

                    // Play music automatically!
                    if (bgMusic && bgMusic.paused) {
                        bgMusic.play().then(updateJukeboxReels).catch(err => {
                            console.log("Audio playback failed: ", err);
                        });
                    }
                } else {
                    polaroidOverlay.style.opacity = (1 - (revealProgress / 100)).toFixed(2);
                }
            }
        }
        lastX = x;
        lastY = y;
    }

    function createSparkleAt(x, y) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkle.style.animationDuration = '0.8s';
        sparklesContainer.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 800);
    }

    // Mouse Move on PC
    if (polaroidOverlay) {
        polaroidOverlay.addEventListener('mousemove', (e) => {
            handleRevealMove(e.clientX, e.clientY);
        });

        // Touch Move on Mobile
        polaroidOverlay.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0) {
                const touch = e.touches[0];
                handleRevealMove(touch.clientX, touch.clientY);
            }
        });

        polaroidOverlay.addEventListener('touchend', () => {
            lastX = null;
            lastY = null;
        });
        polaroidOverlay.addEventListener('mouseleave', () => {
            lastX = null;
            lastY = null;
        });
    }

    /* ==========================================================================
       22. Jukebox Tape Player Control
       ========================================================================== */
    function updateJukeboxReels() {
        if (bgMusic && !bgMusic.paused) {
            jukeboxPlayBtn.textContent = '⏸️ Pause';
            reelL.classList.add('spinning');
            reelR.classList.add('spinning');
        } else {
            jukeboxPlayBtn.textContent = '▶️ Play';
            reelL.classList.remove('spinning');
            reelR.classList.remove('spinning');
        }
    }

    if (jukeboxPlayBtn) {
        jukeboxPlayBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (bgMusic.paused) {
                bgMusic.play().then(updateJukeboxReels).catch(err => {
                    console.log("Music play error: ", err);
                });
            } else {
                bgMusic.pause();
                updateJukeboxReels();
            }
        });
    }

    if (bgMusic) {
        // Sync Jukebox button states when audio plays/pauses
        bgMusic.addEventListener('play', updateJukeboxReels);
        bgMusic.addEventListener('pause', updateJukeboxReels);
    }

    /* ==========================================================================
       23. Virtual Memory Star Jar Logic
       ========================================================================== */
    const starNotes = [
        "You are my favorite notification. ❤️",
        "My heart is and always will be yours. 💖",
        "Distance means so little when someone means so much. 🗺️",
        "I love you more than words can say. 🥰",
        "You are my home and my adventure all in one. 🏡",
        "Every single second with you is a treasure. ⏳",
        "No matter the distance, we are under the same sky. 🌌",
        "You make me the happiest person alive. 😊",
        "Your laugh is my absolute favorite sound. 🎵",
        "One day, the distance between us will be zero. 📍"
    ];

    if (starJar) {
        starJar.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Add shake animation class
            starJar.classList.add('shaking');
            
            // Spawn tiny yellow stars flying out
            const rect = starJar.getBoundingClientRect();
            spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 8, 'confetti');

            setTimeout(() => {
                starJar.classList.remove('shaking');
                
                // Show star popup
                const randomNote = starNotes[Math.floor(Math.random() * starNotes.length)];
                starNoteText.textContent = randomNote;
                
                starNotePopup.classList.remove('hidden');
                setTimeout(() => {
                    starNotePopup.classList.add('show');
                }, 50);
            }, 600);
        });
    }

    function closeStarPopup() {
        starNotePopup.classList.remove('show');
        setTimeout(() => {
            starNotePopup.classList.add('hidden');
        }, 500);
    }

    if (closeStarNoteBtn) {
        closeStarNoteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeStarPopup();
        });
    }

    if (starNotePopup) {
        starNotePopup.addEventListener('click', (e) => {
            e.stopPropagation();
            closeStarPopup();
        });
    }
});
