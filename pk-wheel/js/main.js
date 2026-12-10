// === MONEY SVG (transparent bg) ===
var MONEY_SVG_SM = '<img class="money-svg" src="img/rs.png" width="24" height="24" alt="Rs">';

// === CONFIG ===
var SEGMENTS = [
  { text: '10 000 000\nRs', amount: '10,000,000', color: '#5B2D8E', isWin: false },
  { text: 'Try Again', amount: '', color: '#2D1050', isWin: false },
  { text: '5 000 000\nRs', amount: '5,000,000', color: '#7B3FB8', isWin: false },
  { text: 'Try Again', amount: '', color: '#2D1050', isWin: false },
  { text: '100,000\nRs', amount: '100,000', color: '#1565C0', isWin: true },
  { text: '2 500 000\nRs', amount: '2,500,000', color: '#9B59B6', isWin: false },
  { text: 'Try Again', amount: '', color: '#2D1050', isWin: false },
  { text: '1 000 000\nRs', amount: '1,000,000', color: '#7B3FB8', isWin: false },
];

var LOSE_INDICES = [1, 3, 6];
var WIN_INDEX = 4;
var TOTAL_SEGMENTS = SEGMENTS.length;
var SEGMENT_ANGLE = 360 / TOTAL_SEGMENTS;

// === STATE ===
var currentRotation = 0;
var isSpinning = false;
var spinCount = 0;
var maxSpins = 3;

// === PARTICIPANTS FEED DATA ===
var pkNames = [
  'Ahmed R.', 'Fatima K.', 'Zain M.', 'Rabia N.', 'Kamran A.',
  'Sana I.', 'Hassan S.', 'Ayesha T.', 'Bilal A.', 'Usman K.',
  'Nadia P.', 'Imran H.', 'Hira F.', 'Adeel M.', 'Saima B.',
  'Tariq J.', 'Amna Z.', 'Rizwan S.', 'Mehwish Q.', 'Faisal N.',
  'Samia R.', 'Waqar A.', 'Zara K.', 'Kashif M.', 'Bushra T.',
  'Asad L.', 'Maryam H.', 'Naveed I.', 'Sobia A.', 'Junaid K.'
];
var pkCities = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Sialkot', 'Hyderabad'];
var feedColors = ['#E91E63', '#9C27B0', '#2196F3', '#4CAF50', '#FF9800', '#00BCD4', '#3F51B5', '#795548', '#607D8B', '#F44336'];
var feedActions = [
  'spun the wheel',
  'won Rs.100,000!',
  'spun the wheel',
  'spun the wheel',
  'won Rs.100,000!',
  'spun the wheel',
  'spun the wheel',
  'claimed their prize!',
  'spun the wheel',
  'won Rs.100,000!'
];

// === REVIEWS DATA (with photo avatars) ===
var winnerReviews = [
  {
    name: 'Hassan Sheikh',
    avatar: 'img/man1.jpg',
    stars: 5,
    text: 'Received Rs.100,000 in my JazzCash account yesterday! Subscription is totally worth it — unlimited PSL, Champions Trophy, and Ten Sports. Absolutely amazing!',
    time: '3 hours ago',
    likes: 63
  },
  {
    name: 'Ayesha Tariq',
    avatar: 'img/woman2.jpg',
    stars: 5,
    text: 'I was skeptical but my cousin won last week so I tried. WON Rs.100,000! Now I watch everything — dramas, sports, shows. Best entertainment app in Pakistan!',
    time: '6 hours ago',
    likes: 38
  },
  {
    name: 'Bilal Ahmad',
    avatar: 'img/man2.jpg',
    stars: 5,
    text: 'Yaar ye sach hai! Rs.100,000 ka prize mila. Live matches dekhta hoon ab. PSL season mein best deal hai ye! Subscribe karo abhi!',
    time: '12 hours ago',
    likes: 72
  },
  {
    name: 'Rabia Noor',
    avatar: 'img/woman3.jpg',
    stars: 5,
    text: 'My husband told me about this and I won too! We both watch sports and dramas now. The prize money came within 2 days. Very happy!',
    time: '1 day ago',
    likes: 45
  },
  {
    name: 'Kamran Ali',
    avatar: 'img/man4.jpg',
    stars: 5,
    text: 'Maine 3 baar try kiya aur Rs.100,000 jeeta! Cricket dekhna ab free hai aur paise bhi mil gaye. What a deal! Best thing this week!',
    time: '1 day ago',
    likes: 56
  }
];

// === INIT ===
document.addEventListener('DOMContentLoaded', function () {
  buildWheel();
  buildFrameBulbs();
  renderWinnerReviews();
  buildFeed();
  setPostDate();
  startPromoTimer();
  startLiveCounters();
  startBulbAnimation();
  startFeedUpdates();

  setTimeout(function () {
    showPopup('popupIntro');
  }, 800);

  setupBackTrap();
});

// === BUILD WHEEL ===
function buildWheel() {
  var wheel = document.getElementById('wheel');
  wheel.innerHTML = '';

  for (var i = 0; i < TOTAL_SEGMENTS; i++) {
    var seg = SEGMENTS[i];
    var rotation = i * SEGMENT_ANGLE;

    var segEl = document.createElement('div');
    segEl.className = 'wheel-segment';
    segEl.style.transform = 'rotate(' + (rotation - 90) + 'deg) skewY(-' + (90 - SEGMENT_ANGLE) + 'deg)';
    segEl.style.background = seg.color;

    var content = document.createElement('div');
    content.className = 'wheel-segment-content';
    content.style.transform = 'skewY(' + (90 - SEGMENT_ANGLE) + 'deg) rotate(' + (SEGMENT_ANGLE / 2) + 'deg)';

    if (seg.amount) {
      var lines = seg.text.split('\n');
      content.innerHTML =
        '<img class="prize-icon" src="img/rs.png" width="42" height="42" alt="Rs">' +
        '<div class="prize-text' + (seg.isWin ? ' prize-amount' : '') + '">' + lines[0] + '<br>' + (lines[1] || '') + '</div>';
    } else {
      content.innerHTML =
        '<div class="prize-text" style="padding-top: 4px; opacity: 0.7;"><span style="font-size:16px; display:block; margin-bottom:2px;">&#128260;</span><span style="font-size:10px;">' + seg.text + '</span></div>';
    }

    segEl.appendChild(content);
    wheel.appendChild(segEl);
  }
}

// === FRAME BULBS ===
function buildFrameBulbs() {
  var frame = document.getElementById('wheelFrame');
  var count = 24;
  var radius = 155;
  var center = 160;

  for (var i = 0; i < count; i++) {
    var angle = (i / count) * 360 - 90;
    var rad = angle * Math.PI / 180;
    var x = center + radius * Math.cos(rad) - 5;
    var y = center + radius * Math.sin(rad) - 5;

    var bulb = document.createElement('div');
    bulb.className = 'frame-bulb';
    bulb.style.left = x + 'px';
    bulb.style.top = y + 'px';
    if (i % 2 === 0) bulb.classList.add('off');
    frame.appendChild(bulb);
  }
}

function startBulbAnimation() {
  setInterval(function () {
    var bulbs = document.querySelectorAll('.frame-bulb');
    for (var i = 0; i < bulbs.length; i++) bulbs[i].classList.toggle('off');
  }, 600);
}

// === SPIN LOGIC ===
//
// GEOMETRY EXPLAINED:
// - buildWheel() places segment i with: rotate(i*45 - 90) skewY(...)
//   Segment i center is at visual angle: P(i) = i*45 - 67.5 degrees
//   (measured clockwise from 12 o'clock on the static wheel)
//
// - transform: rotate(X deg) on wheel-inner rotates the ENTIRE wheel
//   clockwise by X degrees. A point at visual angle P moves to P+X.
//
// - Pointer is at 0° (top). To land on segment i:
//   P(i) + X ≡ 0 (mod 360)  =>  X = -P(i) mod 360 = (360 - P(i)) % 360
//   X = (360 - (i*45 - 67.5)) % 360 = (427.5 - i*45) % 360
//
// Verification table (targetRotation % 360 should equal):
//   Seg 0 (10M):     (427.5 -   0) % 360 =  67.5°
//   Seg 1 (Try):     (427.5 -  45) % 360 =  22.5°
//   Seg 2 (5M):      (427.5 -  90) % 360 = 337.5°
//   Seg 3 (Try):     (427.5 - 135) % 360 = 292.5°
//   Seg 4 (100K WIN):(427.5 - 180) % 360 = 247.5°
//   Seg 5 (2.5M):    (427.5 - 225) % 360 = 202.5°
//   Seg 6 (Try):     (427.5 - 270) % 360 = 157.5°
//   Seg 7 (1M):      (427.5 - 315) % 360 = 112.5°
//
function getSegmentVisualCenter(segIndex) {
  return (427.5 - segIndex * SEGMENT_ANGLE) % 360;
}

function handleSpin() {
  if (isSpinning) return;

  spinCount++;
  isSpinning = true;

  var btn = document.getElementById('spinBtn');
  var centerBtn = document.getElementById('spinBtnCenter');
  btn.disabled = true;
  centerBtn.classList.add('disabled');

  var targetIndex;
  var extraSpins;
  var durationSec;

  if (spinCount < maxSpins) {
    // Spins 1 & 2: ALWAYS lose (Try Again)
    targetIndex = LOSE_INDICES[Math.floor(Math.random() * LOSE_INDICES.length)];
    extraSpins = 4 + Math.floor(Math.random() * 3); // 4-6 full rotations
    durationSec = 5 + Math.random() * 1.5;
  } else {
    // Spin 3: ALWAYS win Rs.100,000 (index 4) — STRICT!
    targetIndex = WIN_INDEX; // = 4
    extraSpins = 5 + Math.floor(Math.random() * 2); // 5-6 full rotations
    durationSec = 6 + Math.random() * 1;
  }

  // Visual center of the target segment (see table above)
  var visualCenter = getSegmentVisualCenter(targetIndex);
  // Small wobble so it doesn't land dead-center (looks more natural)
  var wobble = (Math.random() - 0.5) * (SEGMENT_ANGLE * 0.5);
  var targetAngleMod = ((visualCenter + wobble) % 360 + 360) % 360;

  // Calculate target rotation:
  // We need targetRotation such that:
  //   1) targetRotation % 360 === targetAngleMod (lands on correct segment)
  //   2) targetRotation > currentRotation + extraSpins * 360 (enough full rotations)
  //   3) targetRotation > currentRotation (always goes forward)
  var minTarget = currentRotation + extraSpins * 360;
  // Find the smallest multiple-of-360 + targetAngleMod that exceeds minTarget
  var targetRotation = Math.ceil((minTarget - targetAngleMod) / 360) * 360 + targetAngleMod;
  // Extra safety: ensure at least 1 full rotation forward from current
  while (targetRotation < currentRotation + 360) {
    targetRotation += 360;
  }

  // DEBUG: verify the math — check which segment the pointer actually lands on
  var finalMod = ((targetRotation % 360) + 360) % 360;
  // Reverse: X = (427.5 - i*45) % 360 => i*45 = (427.5 - X) % 360 => i = floor(((427.5 - X) % 360) / 45)
  var landedSegment = Math.floor(((427.5 - finalMod + 360) % 360) / SEGMENT_ANGLE);
  console.log('[WHEEL] Spin #' + spinCount +
    ' | Target: seg ' + targetIndex + ' (' + SEGMENTS[targetIndex].text.replace('\n', ' ') + ')' +
    ' | visualCenter=' + visualCenter.toFixed(1) + '°' +
    ' | targetAngleMod=' + targetAngleMod.toFixed(1) + '°' +
    ' | totalRotation=' + targetRotation.toFixed(1) + '°' +
    ' | finalMod=' + finalMod.toFixed(1) + '°' +
    ' | Lands on seg ' + landedSegment + ' (' + SEGMENTS[landedSegment].text.replace('\n', ' ') + ')' +
    ' | MATCH=' + (landedSegment === targetIndex));

  animateSpin(targetRotation, durationSec, function () {
    currentRotation = targetRotation;

    var dot = document.getElementById('dot' + spinCount);
    if (dot) dot.classList.add('used');

    if (spinCount < maxSpins) {
      setTimeout(function () {
        isSpinning = false;
        btn.disabled = false;
        centerBtn.classList.remove('disabled');
        document.getElementById('attemptsLeft').textContent = maxSpins - spinCount;

        if (spinCount === 1) {
          showPopup('popupRetry');
        } else {
          showPopup('popupRetry2');
        }
      }, 500);
    } else {
      // WIN! — STRICT: this is always Rs.100,000
      setTimeout(function () {
        launchConfetti();
        setTimeout(function () {
          showPopup('popupWin');
        }, 1200);
      }, 400);
    }
  });
}

function animateSpin(targetRotation, durationSec, callback) {
  var wheel = document.getElementById('wheel');
  var startRotation = currentRotation;
  var totalAngle = targetRotation - startRotation;
  var durationMs = durationSec * 1000;
  var startTime = null;

  function easeOutCubic(t) {
    // Smooth deceleration: fast start, gradual slowdown, no jerks
    return 1 - Math.pow(1 - t, 3);
  }

  function frame(time) {
    if (startTime === null) startTime = time;
    var elapsed = time - startTime;
    var progress = Math.min(elapsed / durationMs, 1);

    var eased = easeOutCubic(progress);
    var rotation = startRotation + totalAngle * eased;
    wheel.style.transform = 'rotate(' + rotation + 'deg)';

    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      wheel.style.transform = 'rotate(' + targetRotation + 'deg)';
      if (callback) callback();
    }
  }

  requestAnimationFrame(frame);
}

// === RESULT PAGE ===
function showResultPage() {
  document.getElementById('loader').classList.add('active');

  setTimeout(function () {
    document.getElementById('introPage').style.display = 'none';
    // Hide queue bar and promo timer on result page
    document.querySelector('.queue-bar').style.display = 'none';
    document.querySelector('.promo-timer').style.display = 'none';
    document.getElementById('resultPage').classList.add('active');

    setTimeout(function () {
      document.getElementById('loader').classList.remove('active');
      startResultTimer();
      launchConfetti();
      // Scroll to top so CTA is visible
      window.scrollTo(0, 0);
    }, 800);
  }, 1500);
}

// === TIMERS ===
function startResultTimer() {
  var seconds = 300;
  var el = document.getElementById('resultTimer');

  function tick() {
    var m = Math.floor(seconds / 60);
    var s = seconds % 60;
    el.textContent = m + ':' + (s < 10 ? '0' : '') + s;
    if (seconds > 0) { seconds--; setTimeout(tick, 1000); }
    else { window.location.href = '#'; }
  }
  tick();
}

function startPromoTimer() {
  var seconds = 899;
  var el = document.getElementById('promoTimer');

  function tick() {
    var m = Math.floor(seconds / 60);
    var s = seconds % 60;
    el.textContent = m + ':' + (s < 10 ? '0' : '') + s;
    if (seconds > 0) { seconds--; setTimeout(tick, 1000); }
  }
  tick();
}

// === LIVE COUNTERS ===
function startLiveCounters() {
  setInterval(function () {
    var el = document.getElementById('liveCount');
    var count = parseInt(el.textContent);
    count += Math.floor(Math.random() * 5) - 2;
    if (count < 100) count = 100 + Math.floor(Math.random() * 50);
    el.textContent = count;

    var qEl = document.getElementById('queueCount');
    var qCount = parseInt(qEl.textContent.replace(/,/g, ''));
    qCount += Math.floor(Math.random() * 20) - 8;
    qEl.textContent = qCount.toLocaleString();
  }, 3000);
}

// === PARTICIPANTS FEED ===
function buildFeed() {
  var list = document.getElementById('feedList');
  var html = '';

  for (var i = 0; i < 8; i++) {
    var nameIdx = Math.floor(Math.random() * pkNames.length);
    var cityIdx = Math.floor(Math.random() * pkCities.length);
    var actionIdx = Math.floor(Math.random() * feedActions.length);
    var colorIdx = Math.floor(Math.random() * feedColors.length);
    var mins = Math.floor(Math.random() * 55) + 1;
    var initials = pkNames[nameIdx].charAt(0);
    var isWon = feedActions[actionIdx].indexOf('won') > -1 || feedActions[actionIdx].indexOf('claimed') > -1;

    html += '<div class="feed-item">' +
      '<div class="feed-avatar" style="background:' + feedColors[colorIdx] + '">' + initials + '</div>' +
      '<div class="feed-info">' +
      '<div class="feed-name">' + pkNames[nameIdx] + ' <span style="color:var(--secondary);font-weight:400;font-size:11px">from ' + pkCities[cityIdx] + '</span></div>' +
      '<div class="feed-action">' + (isWon ? '<span class="won">' + feedActions[actionIdx] + '</span>' : feedActions[actionIdx]) + '</div>' +
      '</div>' +
      '<div class="feed-time">' + mins + 'm ago</div>' +
      '</div>';
  }
  list.innerHTML = html;
}

function startFeedUpdates() {
  setInterval(function () {
    var list = document.getElementById('feedList');
    var nameIdx = Math.floor(Math.random() * pkNames.length);
    var cityIdx = Math.floor(Math.random() * pkCities.length);
    var actionIdx = Math.floor(Math.random() * feedActions.length);
    var colorIdx = Math.floor(Math.random() * feedColors.length);
    var isWon = feedActions[actionIdx].indexOf('won') > -1 || feedActions[actionIdx].indexOf('claimed') > -1;
    var initials = pkNames[nameIdx].charAt(0);

    var item = document.createElement('div');
    item.className = 'feed-item';
    item.innerHTML =
      '<div class="feed-avatar" style="background:' + feedColors[colorIdx] + '">' + initials + '</div>' +
      '<div class="feed-info">' +
      '<div class="feed-name">' + pkNames[nameIdx] + ' <span style="color:var(--secondary);font-weight:400;font-size:11px">from ' + pkCities[cityIdx] + '</span></div>' +
      '<div class="feed-action">' + (isWon ? '<span class="won">' + feedActions[actionIdx] + '</span>' : feedActions[actionIdx]) + '</div>' +
      '</div>' +
      '<div class="feed-time">just now</div>';

    list.insertBefore(item, list.firstChild);

    // Remove last if too many
    if (list.children.length > 10) {
      list.removeChild(list.lastChild);
    }
  }, 4000);
}

// === CONFETTI ===
function launchConfetti() {
  var colors = ['#FFD700', '#5B2D8E', '#FF4444', '#00C853', '#2196F3', '#FF9800', '#E91E63'];
  var container = document.body;

  for (var burst = 0; burst < 5; burst++) {
    (function (b) {
      setTimeout(function () {
        for (var i = 0; i < 40; i++) {
          var piece = document.createElement('div');
          piece.className = 'confetti-piece';
          piece.style.width = (Math.random() * 10 + 5) + 'px';
          piece.style.height = (Math.random() * 10 + 5) + 'px';
          piece.style.background = colors[Math.floor(Math.random() * colors.length)];
          piece.style.left = (Math.random() * 100) + 'vw';
          piece.style.top = '-20px';
          piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';

          container.appendChild(piece);

          var xDrift = (Math.random() - 0.5) * 200;
          var duration = 2000 + Math.random() * 2000;
          var rotation = Math.random() * 720 - 360;

          piece.animate([
            { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
            { transform: 'translate(' + xDrift + 'px, ' + (window.innerHeight + 50) + 'px) rotate(' + rotation + 'deg)', opacity: 0 }
          ], {
            duration: duration,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
          }).onfinish = function () { piece.remove(); };
        }
      }, b * 300);
    })(burst);
  }
}

// === POPUPS ===
function showPopup(id) { document.getElementById(id).classList.add('active'); }
function closePopup(id) { document.getElementById(id).classList.remove('active'); }

// === WINNER REVIEWS RENDER (with photo avatars) ===
function renderWinnerReviews() {
  var container = document.getElementById('winnerReviewsList');
  var starSvg = '<svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>';

  var html = '';
  for (var i = 0; i < winnerReviews.length; i++) {
    var r = winnerReviews[i];
    var stars = '';
    for (var s = 0; s < r.stars; s++) stars += starSvg;

    html += '<div class="review-card">' +
      '<div class="review-avatar"><img src="' + r.avatar + '" alt="' + r.name + '"></div>' +
      '<div class="review-body">' +
      '<div class="review-name">' + r.name + '</div>' +
      '<div class="review-stars">' + stars + '</div>' +
      '<div class="review-time">' + r.time + '</div>' +
      '<div class="review-text">' + r.text + '</div>' +
      '<div class="review-likes"><svg viewBox="0 0 24 24"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg> ' + r.likes + '</div>' +
      '</div>' +
      '</div>';
  }
  container.innerHTML = html;
}

// === DATE ===
function setPostDate() {
  var now = new Date();
  var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  document.getElementById('postDate').textContent =
    days[now.getDay()] + ', ' + now.getDate() + ' ' + months[now.getMonth()] + ' ' + now.getFullYear();
}

// === BACK BUTTON TRAP ===
function setupBackTrap() {
  history.pushState(null, '', location.href);
  history.pushState(null, '', location.href);
  history.pushState(null, '', location.href);

  window.addEventListener('popstate', function () {
    history.pushState(null, '', location.href);
    var toast = document.getElementById('backToast');
    toast.classList.add('show');
    setTimeout(function () { toast.classList.remove('show'); }, 3000);

    if (!window._backCount) window._backCount = 0;
    window._backCount++;
    if (window._backCount >= 2) window.location.href = '#';
  });
}

// === INACTIVITY REDIRECT ===
(function () {
  var inactivityTimer;
  var TIMEOUT = 30000;

  function resetTimer() {
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(function () {
      window.location.href = '#';
    }, TIMEOUT);
  }

  ['click', 'touchstart', 'scroll', 'keydown', 'mousemove'].forEach(function (evt) {
    document.addEventListener(evt, resetTimer, { passive: true });
  });
  resetTimer();
})();

// === LIKE TOGGLE ===
function toggleLike() {
  var btn = document.getElementById('likeBtn');
  var countEl = document.getElementById('likeCount');
  if (btn.classList.contains('liked')) {
    btn.classList.remove('liked');
    countEl.textContent = '3.2K';
  } else {
    btn.classList.add('liked');
    countEl.textContent = '3.3K';
  }
}