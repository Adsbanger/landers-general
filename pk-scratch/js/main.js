
(function () {
    'use strict';

    // ===== Config =====
    const SCRATCH_COUNT = 9;
    const REQUIRED_SCRATCHES = 3;
    const REVEAL_THRESHOLD = 0.55;
    const TIMER_MINUTES = 3;

    // ===== Cell prizes (icons & labels) =====
    const emptyPrizes = [
        { icon: '❌', label: 'Try Again' },
        { icon: '💨', label: 'Empty' },
        { icon: '🙈', label: 'Not This One' },
        { icon: '😅', label: 'So Close!' },
        { icon: '🌀', label: 'Nothing Here' },
        { icon: '🎭', label: 'Better Luck' },
    ];
    const hintPrizes = [
        { icon: '🔥', label: 'Getting Warm!' },
        { icon: '⭐', label: 'Almost There!' },
    ];
    const winnerPrize = { icon: '🎁', label: 'PKR 100,000!' };

    // ===== Participants data =====
    const participants = [
        { name: 'Ahmed K.', city: 'Lahore', time: '2 min ago', prize: 'PKR 100,000' },
        { name: 'Fatima S.', city: 'Karachi', time: '5 min ago', prize: 'PKR 3,000' },
        { name: 'Usman R.', city: 'Islamabad', time: '8 min ago', prize: 'PKR 12,000' },
        { name: 'Ayesha M.', city: 'Faisalabad', time: '12 min ago', prize: 'PKR 100,000' },
        { name: 'Bilal H.', city: 'Rawalpindi', time: '15 min ago', prize: 'PKR 3,000' },
    ];

    const reviews = [
        { name: 'Zara A.', initials: 'ZA', date: 'Yesterday', stars: 5, text: 'I couldn\'t believe it at first, but I actually received the gift card! The process was straightforward. Highly recommended for everyone!' },
        { name: 'Hassan T.', initials: 'HT', date: '2 days ago', stars: 5, text: 'Won PKR 100,000 voucher. Had to complete a few simple steps after registration but it was worth it. Thank you!' },
        { name: 'Sana Q.', initials: 'SQ', date: '3 days ago', stars: 4, text: 'My friend told me about this and I was skeptical. But I scratched the card and got lucky! Great experience overall.' },
    ];

    // ===== State =====
    let scratchedCount = 0;
    let currentCell = null;
    let winnerIndex = -1;
    let cellStates = []; // 'hidden' | 'scratching' | 'revealed'

    // ===== Init =====
    document.addEventListener('DOMContentLoaded', init);

    function init() {
        generateParticles();
        renderParticipants();
        renderReviews();
        setupScratchGrid();
        startTimer();
        startOnlineCounter();
        document.getElementById('footerYear').textContent = new Date().getFullYear();

        // Hide loader
        setTimeout(() => {
            document.getElementById('pageLoader').classList.add('hidden');
        }, 1200);
    }

    // ===== Background particles =====
    function generateParticles() {
        const container = document.getElementById('particles');
        for (let i = 0; i < 20; i++) {
            const span = document.createElement('span');
            span.style.left = Math.random() * 100 + '%';
            span.style.animationDuration = (6 + Math.random() * 10) + 's';
            span.style.animationDelay = Math.random() * 8 + 's';
            span.style.width = span.style.height = (3 + Math.random() * 5) + 'px';
            container.appendChild(span);
        }
    }

    // ===== Render participants =====
    function renderParticipants() {
        const list = document.getElementById('participantsList');
        participants.forEach(p => {
            const initials = p.name.split(' ').map(w => w[0]).join('');
            list.insertAdjacentHTML('beforeend', `
                <div class="participant-row">
                    <div class="participant-avatar">${initials}</div>
                    <div class="participant-info">
                        <div class="participant-name">${p.name} - ${p.city}</div>
                        <div class="participant-time">${p.time}</div>
                    </div>
                    <div class="participant-prize">${p.prize}</div>
                </div>
            `);
        });
    }

    // ===== Render reviews =====
    function renderReviews() {
        const list = document.getElementById('reviewsList');
        reviews.forEach(r => {
            const stars = '★'.repeat(r.stars) + '☆'.repeat(5 - r.stars);
            list.insertAdjacentHTML('beforeend', `
                <div class="review-item">
                    <div class="review-top">
                        <div class="review-avatar">${r.initials}</div>
                        <div>
                            <div class="review-author">${r.name}</div>
                            <div class="review-date">${r.date}</div>
                        </div>
                        <div class="review-stars">${stars}</div>
                    </div>
                    <div class="review-text">${r.text}</div>
                </div>
            `);
        });
    }

    // ===== Setup scratch grid =====
    function setupScratchGrid() {
        const grid = document.getElementById('scratchGrid');

        // Decide winner cell: always on 3rd scratch
        winnerIndex = Math.floor(Math.random() * SCRATCH_COUNT);

        // Assign prizes to cells
        const shuffledEmpty = [...emptyPrizes].sort(() => Math.random() - 0.5);
        const shuffledHint = [...hintPrizes].sort(() => Math.random() - 0.5);

        for (let i = 0; i < SCRATCH_COUNT; i++) {
            cellStates.push('hidden');
            const cell = document.createElement('div');
            cell.className = 'scratch-cell';
            cell.dataset.index = i;

            // Content underneath
            let prize;
            if (i === winnerIndex) {
                prize = winnerPrize;
            } else {
                prize = shuffledEmpty[i % shuffledEmpty.length];
            }

            cell.innerHTML = `
                <div class="cell-content">
                    <div class="cell-icon">${prize.icon}</div>
                    <div class="cell-label">${prize.label}</div>
                </div>
            `;

            // Create canvas overlay
            const canvas = document.createElement('canvas');
            cell.appendChild(canvas);
            grid.appendChild(cell);

            // Setup after DOM render
            requestAnimationFrame(() => {
                setupCellCanvas(cell, canvas, i);
            });
        }
    }

    function setupCellCanvas(cell, canvas, index) {
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        const dpr = window.devicePixelRatio || 1;
        const w = cell.offsetWidth;
        const h = cell.offsetHeight;

        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.scale(dpr, dpr);

        // Silver gradient overlay
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#C0C0C0');
        grad.addColorStop(0.3, '#D8D8D8');
        grad.addColorStop(0.5, '#A8A8A8');
        grad.addColorStop(0.7, '#E0E0E0');
        grad.addColorStop(1, '#B0B0B0');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Diagonal shine lines
        ctx.strokeStyle = 'rgba(255,255,255,0.18)';
        ctx.lineWidth = 1;
        for (let i = -w; i < w * 2; i += 10) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + h, h);
            ctx.stroke();
        }

        // Noise
        for (let i = 0; i < w * h * 0.12; i++) {
            const nx = Math.random() * w;
            const ny = Math.random() * h;
            const b = 140 + Math.random() * 90;
            ctx.fillStyle = `rgba(${b},${b},${b},0.2)`;
            ctx.fillRect(nx, ny, 1.5, 1.5);
        }

        // Text
        ctx.fillStyle = 'rgba(100,100,100,0.45)';
        ctx.font = `bold ${Math.min(w, h) * 0.13}px Inter, Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SCRATCH', w / 2, h / 2);

        // Reset transform for scratch
        ctx.setTransform(1, 0, 0, 1, 0, 0);

        // Scratch state
        let isDrawing = false;
        let moveCount = 0;
        const scratchR = 14 * dpr;
        const totalArea = canvas.width * canvas.height;
        const circleArea = Math.PI * scratchR * scratchR;
        const threshold = Math.max(20, Math.ceil((totalArea * REVEAL_THRESHOLD) / circleArea));

        function getCoords(e) {
            const rect = canvas.getBoundingClientRect();
            const sx = canvas.width / rect.width;
            const sy = canvas.height / rect.height;
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            return {
                x: (clientX - rect.left) * sx,
                y: (clientY - rect.top) * sy
            };
        }

        function doScratch(x, y) {
            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(x, y, scratchR, 0, Math.PI * 2);
            ctx.fill();
            moveCount++;
        }

        function startScratch(e) {
            if (cellStates[index] !== 'hidden') return;
            if (currentCell !== null && currentCell !== index) return;
            e.preventDefault();
            isDrawing = true;
            currentCell = index;
            cellStates[index] = 'scratching';
        }

        function moveScratch(e) {
            if (!isDrawing || currentCell !== index) return;
            e.preventDefault();
            const { x, y } = getCoords(e);
            doScratch(x, y);
            if (moveCount % 4 === 0) checkReveal();
        }

        function endScratch() {
            isDrawing = false;
            checkReveal();
        }

        function checkReveal() {
            if (cellStates[index] !== 'scratching') return;
            if (moveCount < threshold) {
                if (!isDrawing && currentCell === index) currentCell = null;
                return;
            }

            // Reveal this cell
            scratchedCount++;
            cellStates[index] = 'revealed';
            currentCell = null;

            // Fade canvas
            canvas.style.transition = 'opacity 0.4s';
            canvas.style.opacity = '0';
            setTimeout(() => canvas.remove(), 400);

            // Show content
            cell.classList.add('revealed');

            // Update hint & attempts
            updateUI();

            // Determine outcome based on scratch count
            if (scratchedCount < REQUIRED_SCRATCHES) {
                // Empty cell
                cell.classList.add('is-empty');
                updateDot(scratchedCount - 1, 'scratched');
            } else {
                // 3rd scratch = always winner
                // Override content to show winner prize
                const content = cell.querySelector('.cell-content');
                content.querySelector('.cell-icon').textContent = winnerPrize.icon;
                content.querySelector('.cell-label').textContent = winnerPrize.label;
                cell.classList.add('is-winner');
                updateDot(scratchedCount - 1, 'winner');

                // Disable further scratching
                document.querySelectorAll('.scratch-cell').forEach(c => {
                    c.style.pointerEvents = 'none';
                });

                // Show result
                setTimeout(showResult, 800);
            }
        }

        canvas.addEventListener('mousedown', startScratch);
        canvas.addEventListener('mousemove', moveScratch);
        canvas.addEventListener('mouseup', endScratch);
        canvas.addEventListener('mouseleave', () => { isDrawing = false; });

        canvas.addEventListener('touchstart', startScratch, { passive: false });
        canvas.addEventListener('touchmove', moveScratch, { passive: false });
        canvas.addEventListener('touchend', endScratch);
    }

    function updateUI() {
        document.getElementById('attemptsLabel').textContent = scratchedCount + ' / ' + REQUIRED_SCRATCHES;
        const hint = document.getElementById('scratchHint');
        if (scratchedCount === 0) {
            hint.innerHTML = 'Scratch any card to begin <strong>&#x1F447;</strong>';
        } else if (scratchedCount === 1) {
            hint.innerHTML = 'Keep going! <strong>2 more</strong> to reveal your prize';
        } else if (scratchedCount === 2) {
            hint.innerHTML = '<strong>Last scratch!</strong> Your prize is waiting...';
            // Show hint on remaining cells
            document.querySelectorAll('.scratch-cell').forEach(c => {
                if (cellStates[parseInt(c.dataset.index)] === 'hidden') {
                    const content = c.querySelector('.cell-content');
                    const hint = hintPrizes[Math.floor(Math.random() * hintPrizes.length)];
                    content.querySelector('.cell-icon').textContent = hint.icon;
                    content.querySelector('.cell-label').textContent = hint.label;
                }
            });
        } else {
            hint.innerHTML = '🎉 <strong>You found it!</strong>';
        }
    }

    function updateDot(index, cls) {
        const dot = document.querySelector(`.progress-dots .dot[data-dot="${index}"]`);
        if (dot) dot.classList.add(cls);
    }

    // ===== Show result =====
    function showResult() {
        const overlay = document.getElementById('resultOverlay');
        overlay.classList.add('active');
        createConfetti();
        startClaimTimer();
    }

    // ===== Claim timer =====
    function startClaimTimer() {
        const el = document.getElementById('claimTimer');
        let remaining = 5 * 60;
        const tick = setInterval(() => {
            remaining--;
            if (remaining <= 0) { clearInterval(tick); remaining = 0; }
            const m = Math.floor(remaining / 60);
            const s = remaining % 60;
            el.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
        }, 1000);
    }

    // ===== Main timer =====
    function startTimer() {
        let remaining = TIMER_MINUTES * 60;
        const minEl = document.getElementById('timerMin');
        const secEl = document.getElementById('timerSec');
        setInterval(() => {
            remaining--;
            if (remaining < 0) remaining = 0;
            minEl.textContent = String(Math.floor(remaining / 60)).padStart(2, '0');
            secEl.textContent = String(remaining % 60).padStart(2, '0');
        }, 1000);
    }

    // ===== Online counter =====
    function startOnlineCounter() {
        const el = document.getElementById('onlineCount');
        setInterval(() => {
            let val = parseInt(el.textContent.replace(/,/g, ''));
            val += Math.floor(Math.random() * 5) - 2;
            el.textContent = val.toLocaleString('en-US');
        }, 3000);
    }

    // ===== Confetti =====
    function createConfetti() {
        const container = document.getElementById('confettiContainer');
        const colors = ['#DC2626', '#F59E0B', '#EF4444', '#6366F1', '#EC4899', '#FFFFFF'];

        for (let burst = 0; burst < 4; burst++) {
            setTimeout(() => {
                for (let i = 0; i < 80; i++) {
                    const el = document.createElement('div');
                    el.style.cssText = `
                        position: absolute;
                        width: ${6 + Math.random() * 8}px;
                        height: ${6 + Math.random() * 8}px;
                        background: ${colors[Math.floor(Math.random() * colors.length)]};
                        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
                        left: ${40 + Math.random() * 20}%;
                        top: ${30 + Math.random() * 20}%;
                    `;
                    container.appendChild(el);

                    const angle = Math.random() * Math.PI * 2;
                    const dist = 100 + Math.random() * 250;
                    const anim = el.animate([
                        { opacity: 1, transform: 'translate(0,0) rotate(0deg) scale(1)' },
                        { opacity: 1, transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px) rotate(${360 + Math.random() * 360}deg) scale(0.5)` },
                        { opacity: 0, transform: `translate(${Math.cos(angle) * (dist + 60)}px, ${Math.sin(angle) * (dist + 60) + 100}px) rotate(720deg) scale(0)` }
                    ], {
                        duration: 1400 + Math.random() * 600,
                        easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)'
                    });
                    anim.onfinish = () => el.remove();
                }
            }, burst * 350);
        }
    }

})();