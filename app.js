/**
 * Spotify Personality - app.js
 *
 * the brain behind the operation. generates fake-but-realistic listening data,
 * computes personality metrics, and renders everything into those sweet cards.
 *
 * no frameworks, no build tools, just vibes and vanilla js.
 */

// ============================================
// DEMO DATA GENERATION
// simulating ~6 months of listening history
// ============================================

const GENRES = [
    'Indie Rock', 'Bedroom Pop', 'Alt R&B', 'Lo-fi Hip Hop', 'Dream Pop',
    'Synthwave', 'Jazz Hop', 'Neo Soul', 'Shoegaze', 'Art Pop',
    'Hyperpop', 'Post-Punk', 'Ambient', 'City Pop', 'Midwest Emo',
    'Darkwave', 'Trip Hop', 'Electronica', 'Folk', 'Grunge'
];

const ARTISTS = {
    'Indie Rock': ['Arctic Monkeys', 'Tame Impala', 'Mac DeMarco', 'Radiohead', 'The Strokes'],
    'Bedroom Pop': ['Clairo', 'boy pablo', 'Gus Dapperton', 'mxmtoon', 'Cuco'],
    'Alt R&B': ['Frank Ocean', 'SZA', 'Daniel Caesar', 'Steve Lacy', 'Jorja Smith'],
    'Lo-fi Hip Hop': ['Joji', 'Rex Orange County', 'Keshi', 'Powfu', 'eaJ'],
    'Dream Pop': ['Beach House', 'Cocteau Twins', 'Alvvays', 'Men I Trust', 'Mazzy Star'],
    'Synthwave': ['The Midnight', 'FM-84', 'Gunship', 'Timecop1983', 'HOME'],
    'Jazz Hop': ['Nujabes', 'Tom Misch', 'FKJ', 'Masego', 'BadBadNotGood'],
    'Neo Soul': ['Erykah Badu', 'Anderson .Paak', 'Hiatus Kaiyote', 'Thundercat', 'D\'Angelo'],
    'Shoegaze': ['My Bloody Valentine', 'Slowdive', 'Ride', 'Nothing', 'DIIV'],
    'Art Pop': ['Bjork', 'Kate Bush', 'St. Vincent', 'Grimes', 'FKA twigs'],
    'Hyperpop': ['100 gecs', 'Charli XCX', 'SOPHIE', 'Dorian Electra', 'AG Cook'],
    'Post-Punk': ['Fontaines D.C.', 'IDLES', 'Shame', 'Dry Cleaning', 'Squid'],
    'Ambient': ['Brian Eno', 'Tycho', 'Stars of the Lid', 'Aphex Twin', 'Boards of Canada'],
    'City Pop': ['Mariya Takeuchi', 'Tatsuro Yamashita', 'Anri', 'Taeko Onuki', 'Miki Matsubara'],
    'Midwest Emo': ['American Football', 'Mom Jeans', 'Modern Baseball', 'Tiny Moving Parts', 'Marietta'],
    'Darkwave': ['Drab Majesty', 'Boy Harsher', 'Lebanon Hanover', 'Molchat Doma', 'Twin Tribes'],
    'Trip Hop': ['Massive Attack', 'Portishead', 'Tricky', 'Morcheeba', 'Hooverphonic'],
    'Electronica': ['Bonobo', 'Four Tet', 'Jamie xx', 'Caribou', 'Jon Hopkins'],
    'Folk': ['Bon Iver', 'Iron & Wine', 'Fleet Foxes', 'Phoebe Bridgers', 'Big Thief'],
    'Grunge': ['Nirvana', 'Alice in Chains', 'Soundgarden', 'Pearl Jam', 'Stone Temple Pilots']
};

// tracks that qualify as "guilty pleasures" - mainstream pop everyone pretends not to like
const GUILTY_PLEASURES = [
    { name: 'Espresso - Sabrina Carpenter', emoji: '☕' },
    { name: 'Shake It Off - Taylor Swift', emoji: '💃' },
    { name: 'Levitating - Dua Lipa', emoji: '🪩' },
    { name: 'Blinding Lights - The Weeknd', emoji: '🌃' },
    { name: 'drivers license - Olivia Rodrigo', emoji: '🚗' },
    { name: 'Heat Waves - Glass Animals', emoji: '🌊' },
    { name: 'As It Was - Harry Styles', emoji: '🎭' },
    { name: 'Anti-Hero - Taylor Swift', emoji: '🦹' },
    { name: 'Flowers - Miley Cyrus', emoji: '🌸' },
    { name: 'Cruel Summer - Taylor Swift', emoji: '☀️' }
];

// personality archetypes based on listening patterns
const PERSONALITY_PHASES = [
    { mood: 'Melancholic Explorer', color: '#4d79ff', gradient: 'linear-gradient(135deg, #4d79ff, #667eea)' },
    { mood: 'Nostalgic Drifter', color: '#c44dff', gradient: 'linear-gradient(135deg, #c44dff, #f093fb)' },
    { mood: 'Chaotic Energy', color: '#ff6b9d', gradient: 'linear-gradient(135deg, #ff6b9d, #ff8c42)' },
    { mood: 'Chill Vibes Only', color: '#00d4aa', gradient: 'linear-gradient(135deg, #00d4aa, #4facfe)' },
    { mood: 'Main Character Era', color: '#ff8c42', gradient: 'linear-gradient(135deg, #ff8c42, #f5576c)' },
    { mood: 'Introspective Night Owl', color: '#667eea', gradient: 'linear-gradient(135deg, #667eea, #764ba2)' }
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

// music twins - artists whose catalogs match certain taste profiles
const MUSIC_TWINS = [
    { name: 'Phoebe Bridgers', emoji: '🌙', matchTraits: ['melancholic', 'indie', 'lyrical', 'atmospheric', 'introspective'] },
    { name: 'Tyler, the Creator', emoji: '🌺', matchTraits: ['eclectic', 'bold', 'genre-fluid', 'artistic', 'unpredictable'] },
    { name: 'Tame Impala', emoji: '🌀', matchTraits: ['psychedelic', 'layered', 'danceable', 'nostalgic', 'immersive'] },
    { name: 'Billie Eilish', emoji: '🖤', matchTraits: ['dark', 'minimal', 'intimate', 'bass-heavy', 'whispered'] },
    { name: 'Frank Ocean', emoji: '🌊', matchTraits: ['vulnerable', 'smooth', 'poetic', 'experimental', 'timeless'] },
    { name: 'Radiohead', emoji: '🔮', matchTraits: ['complex', 'avant-garde', 'emotional', 'progressive', 'cerebral'] }
];


// ============================================
// DATA GENERATION
// builds a fake but believable listening profile
// ============================================

function generateListeningData() {
    // pick 4-6 "core" genres the user loves (loyalty)
    const numCoreGenres = randomInt(4, 6);
    const coreGenres = shuffle(GENRES).slice(0, numCoreGenres);

    // pick 3-5 "exploration" genres they've been dabbling in
    const remainingGenres = GENRES.filter(g => !coreGenres.includes(g));
    const explorationGenres = shuffle(remainingGenres).slice(0, randomInt(3, 5));

    // generate personality phases per month (shows evolution over time)
    const personalityShifts = MONTHS.map((month, i) => {
        const phase = PERSONALITY_PHASES[i % PERSONALITY_PHASES.length];
        // each month has a "dominance" score showing how strong that mood was
        const intensity = randomInt(45, 95);
        return { month, ...phase, intensity };
    });

    // guilty pleasure data
    const guiltyTracks = shuffle(GUILTY_PLEASURES).slice(0, 4).map(track => ({
        ...track,
        plays: randomInt(23, 89)
    }));
    const guiltyScore = randomInt(42, 78); // 0-100, higher = more guilty listens

    // loyalty ratio (what % of listening is core genres vs new stuff)
    const loyaltyPercent = randomInt(55, 78);
    const explorationPercent = 100 - loyaltyPercent;

    // time-of-day patterns - what you listen to at different hours
    const lateNightGenre = shuffle(['Lo-fi Hip Hop', 'Ambient', 'Dream Pop', 'Darkwave', 'Trip Hop'])[0];
    const morningGenre = shuffle(['Indie Rock', 'Folk', 'Neo Soul', 'City Pop', 'Jazz Hop'])[0];

    const timePatterns = {
        lateNight: {
            genre: lateNightGenre,
            artist: shuffle(ARTISTS[lateNightGenre])[0],
            mood: shuffle(['vulnerable', 'reflective', 'dissociating', 'existential'])[0]
        },
        morning: {
            genre: morningGenre,
            artist: shuffle(ARTISTS[morningGenre])[0],
            mood: shuffle(['optimistic', 'caffeinated', 'motivated', 'peaceful'])[0]
        }
    };

    // music twin calculation
    const twin = MUSIC_TWINS[randomInt(0, MUSIC_TWINS.length - 1)];
    const matchPercent = randomInt(73, 94);

    // hourly listening distribution for the clock viz (24 hours)
    const hourlyListening = Array.from({ length: 24 }, (_, hour) => {
        // realistic distribution: low at 3-6am, peaks at 9am, 2pm, 10pm
        let base;
        if (hour >= 2 && hour <= 5) base = randomInt(5, 15);
        else if (hour >= 7 && hour <= 9) base = randomInt(40, 70);
        else if (hour >= 12 && hour <= 14) base = randomInt(50, 75);
        else if (hour >= 17 && hour <= 19) base = randomInt(55, 80);
        else if (hour >= 21 && hour <= 23) base = randomInt(60, 90);
        else base = randomInt(20, 45);
        return base;
    });

    // figure out peak listening hour
    const peakHour = hourlyListening.indexOf(Math.max(...hourlyListening));

    return {
        coreGenres,
        explorationGenres,
        personalityShifts,
        guiltyTracks,
        guiltyScore,
        loyaltyPercent,
        explorationPercent,
        timePatterns,
        twin,
        matchPercent,
        hourlyListening,
        peakHour
    };
}


// ============================================
// RENDERING FUNCTIONS
// takes computed data and makes it look good
// ============================================

function renderPersonalityCard(data) {
    const container = document.getElementById('personalityTimeline');
    container.innerHTML = data.personalityShifts.map(shift => `
        <div class="personality-month">
            <span class="month-label">${shift.month}</span>
            <div class="mood-bar-container">
                <div class="mood-bar" style="width: 0%; background: ${shift.gradient};">
                    <span class="mood-label">${shift.mood}</span>
                </div>
            </div>
        </div>
    `).join('');

    // animate the bars in with a slight stagger
    setTimeout(() => {
        container.querySelectorAll('.mood-bar').forEach((bar, i) => {
            setTimeout(() => {
                bar.style.width = `${data.personalityShifts[i].intensity}%`;
            }, i * 100);
        });
    }, 300);

    // set the insight text
    const currentPhase = data.personalityShifts[data.personalityShifts.length - 1];
    document.getElementById('personalityInsight').textContent =
        `You're currently in your "${currentPhase.mood}" era. Your taste has shifted ${data.personalityShifts.length} times in 6 months - you contain multitudes.`;
}

function renderGuiltyCard(data) {
    // animate the ring
    const circle = document.getElementById('guiltCircle');
    const circumference = 534; // 2 * PI * 85
    const offset = circumference - (circumference * data.guiltyScore / 100);

    setTimeout(() => {
        circle.style.strokeDashoffset = offset;
    }, 500);

    // animate the score number
    animateCounter('guiltScore', data.guiltyScore, 1500);

    // render guilty tracks
    const tracksContainer = document.getElementById('guiltyTracks');
    tracksContainer.innerHTML = data.guiltyTracks.map(track => `
        <div class="guilty-track">
            <span class="guilty-emoji">${track.emoji}</span>
            <span class="guilty-name">${track.name}</span>
            <span class="guilty-plays">${track.plays} plays</span>
        </div>
    `).join('');

    // insight
    const level = data.guiltyScore > 65 ? "You're basically a pop stan in disguise"
        : data.guiltyScore > 45 ? "You have a secret mainstream side"
        : "You're surprisingly committed to the underground";
    document.getElementById('guiltyInsight').textContent =
        `Shame score: ${data.guiltyScore}/100. ${level}. We won't tell anyone about the Taylor Swift.`;
}

function renderLoyaltyCard(data) {
    const container = document.getElementById('loyaltyViz');

    // render genre bubbles - core genres as "loyal", exploration as "exploring"
    const loyalBubbles = data.coreGenres.map(g => `<span class="genre-bubble loyal">${g}</span>`);
    const exploreBubbles = data.explorationGenres.map(g => `<span class="genre-bubble exploring">${g}</span>`);
    container.innerHTML = [...loyalBubbles, ...exploreBubbles].join('');

    // render the ratio bar
    const ratioContainer = document.getElementById('loyaltyRatio');
    ratioContainer.innerHTML = `
        <div style="flex: 1;">
            <div class="ratio-bar">
                <div class="ratio-loyal" style="width: 0%;"></div>
                <div class="ratio-explore" style="width: 0%;"></div>
            </div>
            <div class="ratio-labels">
                <span class="ratio-label" style="color: #1db954;">Loyal ${data.loyaltyPercent}%</span>
                <span class="ratio-label" style="color: #c44dff;">Explorer ${data.explorationPercent}%</span>
            </div>
        </div>
    `;

    // animate ratio bar
    setTimeout(() => {
        ratioContainer.querySelector('.ratio-loyal').style.width = `${data.loyaltyPercent}%`;
        ratioContainer.querySelector('.ratio-explore').style.width = `${data.explorationPercent}%`;
    }, 400);

    // insight
    const descriptor = data.loyaltyPercent > 70 ? "a genre loyalist - you know what you like and you commit"
        : data.loyaltyPercent > 60 ? "mostly loyal with a curious streak"
        : "an adventurous listener always chasing the next sound";
    document.getElementById('loyaltyInsight').textContent =
        `You're ${descriptor}. ${data.coreGenres.length} core genres, ${data.explorationGenres.length} new discoveries this period.`;
}

function renderTimeCard(data) {
    const container = document.getElementById('timeComparison');
    container.innerHTML = `
        <div class="time-slot">
            <div class="time-icon">🌙</div>
            <div class="time-label">2:00 AM</div>
            <div class="time-genre">${data.timePatterns.lateNight.genre}</div>
            <div class="time-artist">${data.timePatterns.lateNight.artist}</div>
            <span class="time-mood">${data.timePatterns.lateNight.mood}</span>
        </div>
        <div class="time-slot">
            <div class="time-icon">☀️</div>
            <div class="time-label">8:00 AM</div>
            <div class="time-genre">${data.timePatterns.morning.genre}</div>
            <div class="time-artist">${data.timePatterns.morning.artist}</div>
            <span class="time-mood">${data.timePatterns.morning.mood}</span>
        </div>
    `;

    document.getElementById('timeInsight').textContent =
        `Late-night you craves ${data.timePatterns.lateNight.genre.toLowerCase()} while morning you reaches for ${data.timePatterns.morning.genre.toLowerCase()}. You're basically two different people.`;
}

function renderTwinCard(data) {
    const container = document.getElementById('twinReveal');
    container.innerHTML = `
        <div class="twin-avatar" style="background: rgba(196, 77, 255, 0.1);">
            ${data.twin.emoji}
        </div>
        <div class="twin-name">${data.twin.name}</div>
        <div class="twin-match">
            <span class="twin-match-score">${data.matchPercent}%</span> taste overlap
        </div>
        <div class="twin-traits">
            ${data.twin.matchTraits.map(t => `<span class="twin-trait">${t}</span>`).join('')}
        </div>
    `;

    document.getElementById('twinInsight').textContent =
        `If ${data.twin.name} made a playlist, ${data.matchPercent}% of it would already be in your library. You share their ${data.twin.matchTraits[0]} and ${data.twin.matchTraits[1]} tendencies.`;
}

function renderClockCard(data) {
    const container = document.getElementById('clockViz');
    const maxVal = Math.max(...data.hourlyListening);

    // build an SVG clock visualization
    const size = 200;
    const center = size / 2;
    const outerRadius = 90;
    const innerRadius = 40;

    let paths = '';
    data.hourlyListening.forEach((val, hour) => {
        const normalized = val / maxVal;
        const radius = innerRadius + (outerRadius - innerRadius) * normalized;
        const startAngle = (hour / 24) * Math.PI * 2 - Math.PI / 2;
        const endAngle = ((hour + 1) / 24) * Math.PI * 2 - Math.PI / 2;

        const x1 = center + Math.cos(startAngle) * radius;
        const y1 = center + Math.sin(startAngle) * radius;
        const x2 = center + Math.cos(endAngle) * radius;
        const y2 = center + Math.sin(endAngle) * radius;
        const ix1 = center + Math.cos(startAngle) * innerRadius;
        const iy1 = center + Math.sin(startAngle) * innerRadius;
        const ix2 = center + Math.cos(endAngle) * innerRadius;
        const iy2 = center + Math.sin(endAngle) * innerRadius;

        // color based on time of day
        let color;
        if (hour >= 22 || hour <= 4) color = 'rgba(77, 121, 255, 0.7)';    // night: blue
        else if (hour >= 5 && hour <= 9) color = 'rgba(255, 140, 66, 0.7)'; // morning: orange
        else if (hour >= 10 && hour <= 16) color = 'rgba(0, 212, 170, 0.7)'; // day: green
        else color = 'rgba(196, 77, 255, 0.7)'; // evening: purple

        paths += `<path d="M ${ix1} ${iy1} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} L ${ix2} ${iy2} A ${innerRadius} ${innerRadius} 0 0 0 ${ix1} ${iy1}" fill="${color}" stroke="rgba(10,10,15,0.5)" stroke-width="0.5"/>`;
    });

    // format peak hour nicely
    const peakFormatted = data.peakHour === 0 ? '12 AM' :
        data.peakHour < 12 ? `${data.peakHour} AM` :
        data.peakHour === 12 ? '12 PM' :
        `${data.peakHour - 12} PM`;

    container.innerHTML = `
        <div class="clock-ring">
            <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
                ${paths}
                <!-- hour markers -->
                <text x="${center}" y="18" text-anchor="middle" fill="rgba(255,255,255,0.3)" font-size="8" font-family="Inter">12a</text>
                <text x="${size - 10}" y="${center + 3}" text-anchor="middle" fill="rgba(255,255,255,0.3)" font-size="8" font-family="Inter">6a</text>
                <text x="${center}" y="${size - 8}" text-anchor="middle" fill="rgba(255,255,255,0.3)" font-size="8" font-family="Inter">12p</text>
                <text x="12" y="${center + 3}" text-anchor="middle" fill="rgba(255,255,255,0.3)" font-size="8" font-family="Inter">6p</text>
            </svg>
            <div class="clock-center">
                <div class="clock-peak">${peakFormatted}</div>
                <div class="clock-peak-label">peak hour</div>
            </div>
        </div>
    `;

    document.getElementById('clockInsight').textContent =
        `Your peak listening hits at ${peakFormatted}. The outer ring shows volume throughout the day - looks like you're a ${data.peakHour >= 20 ? 'night owl' : data.peakHour <= 9 ? 'morning person' : 'midday listener'}.`;
}


// ============================================
// APP FLOW / STATE MANAGEMENT
// ============================================

const app = {
    state: 'hero', // hero -> loading -> dashboard
    data: null
};

function startAnalysis() {
    app.state = 'loading';
    document.querySelector('.hero').style.display = 'none';
    document.getElementById('loadingScreen').classList.add('active');

    // fake loading sequence with fun messages
    const messages = [
        'Analyzing your listening patterns...',
        'Detecting guilty pleasures...',
        'Calculating your vibe shifts...',
        'Finding your music twin...',
        'Building your personality profile...'
    ];

    let progress = 0;
    const fill = document.getElementById('loadingFill');
    const text = document.getElementById('loadingText');
    let msgIndex = 0;

    const loadInterval = setInterval(() => {
        progress += randomInt(8, 18);
        if (progress > 100) progress = 100;
        fill.style.width = `${progress}%`;

        // cycle through messages
        if (progress > (msgIndex + 1) * 20 && msgIndex < messages.length - 1) {
            msgIndex++;
            text.style.opacity = '0';
            setTimeout(() => {
                text.textContent = messages[msgIndex];
                text.style.opacity = '1';
            }, 200);
        }

        if (progress >= 100) {
            clearInterval(loadInterval);
            setTimeout(showDashboard, 600);
        }
    }, 300);
}

function showDashboard() {
    document.getElementById('loadingScreen').classList.remove('active');
    document.getElementById('dashboard').classList.add('active');
    app.state = 'dashboard';

    // generate the data fresh each time for variety
    app.data = generateListeningData();

    // render all cards
    renderPersonalityCard(app.data);
    renderGuiltyCard(app.data);
    renderLoyaltyCard(app.data);
    renderTimeCard(app.data);
    renderTwinCard(app.data);
    renderClockCard(app.data);
}


// ============================================
// SHARE FUNCTIONALITY
// creates a nicely formatted card for screenshots
// ============================================

function showToast(message) {
    // remove existing toast if any
    const existing = document.querySelector('.share-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'share-toast';
    toast.innerHTML = `<span>📋</span> ${message}`;
    document.body.appendChild(toast);

    // animate in
    requestAnimationFrame(() => {
        toast.classList.add('visible');
    });

    // auto-dismiss
    setTimeout(() => {
        toast.classList.remove('visible');
        setTimeout(() => toast.remove(), 400);
    }, 2500);
}

function shareCard(cardId) {
    // in a real app this would use html2canvas or similar
    // for demo we'll copy a text summary to clipboard
    const card = document.getElementById(cardId);
    const title = card.querySelector('.card-title')?.textContent || '';
    const insight = card.querySelector('.card-insight')?.textContent || '';

    const shareText = `🎵 My Spotify Personality\n\n${title}\n${insight}\n\nspotify-personality.app`;

    navigator.clipboard.writeText(shareText).then(() => {
        showToast('Card text copied! Ready to share.');
    }).catch(() => {
        // fallback: just show the toast anyway since we're in demo
        showToast('Screenshot this card to share!');
    });
}


// ============================================
// UTILITY FUNCTIONS
// the usual grab bag
// ============================================

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(arr) {
    // fisher-yates, nothing fancy
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function animateCounter(elementId, target, duration) {
    const el = document.getElementById(elementId);
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // easeOutExpo for that satisfying deceleration
        const eased = 1 - Math.pow(2, -10 * progress);
        const current = Math.round(start + (target - start) * eased);

        el.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}


// ============================================
// EVENT LISTENERS
// wire everything up
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // main CTA button
    document.getElementById('startBtn').addEventListener('click', startAnalysis);

    // individual card share buttons
    document.querySelectorAll('.card-share-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const cardId = btn.dataset.card;
            shareCard(cardId);
        });
    });

    // share all button
    document.getElementById('shareAllBtn').addEventListener('click', () => {
        const shareText = `🎵 My Spotify Personality Results\n\n` +
            `Music Twin: ${app.data?.twin?.name || 'Unknown'} (${app.data?.matchPercent || 0}% match)\n` +
            `Guilty Pleasure Score: ${app.data?.guiltyScore || 0}/100\n` +
            `Genre Loyalty: ${app.data?.loyaltyPercent || 0}%\n` +
            `Current Era: ${app.data?.personalityShifts?.[5]?.mood || 'Unknown'}\n\n` +
            `spotify-personality.app`;

        navigator.clipboard.writeText(shareText).then(() => {
            showToast('Full summary copied to clipboard!');
        }).catch(() => {
            showToast('Screenshot the page to share your results!');
        });
    });

    // keyboard shortcut: press Enter to start
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && app.state === 'hero') {
            startAnalysis();
        }
    });
});
