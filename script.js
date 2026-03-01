// ------ TYPING/TEXT ANIMATION ------
function typeWriter(elementId, text, speed=80, callback) {
  const element = document.getElementById(elementId);
  element.innerHTML = '';
  let i = 0;
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      if(callback) callback();
    }
  }
  type();
}

// ------ PAGE NAVIGATION ------
function showPage(pageId) {
  document.querySelectorAll('.card').forEach(card => card.style.display = 'none');
  document.getElementById(pageId).style.display = 'block';

  // Cover page typing
  if (pageId === 'cover-page') {
    typeWriter('cover-type', 'A surprise for you 💗', 90);
  }
  // Wish page typing - FULL WISH
  if (pageId === 'wish-page') {
    typeWriter('wish-type', 'Happy Birthday Mohd Thaqif ❤️🎂', 75, () => {
      const wishMessage = "On this special day, I just want you to know how grateful I am to have you in my life. You are not only my boyfriend, but also my comfort, my strength, and my happiness. Being with you makes my world feel warmer and more meaningful.\n\nThank you for loving me, understanding me, and always being there when I need you. I pray that this new year brings you success, good health, and endless happiness. May all your dreams come true and may you always be surrounded by love and positivity.\n\nI’m so proud of you and grateful to walk beside you through life. Happy birthday, my love. ❤️✨";
      setTimeout(()=> typeWriter('wish-full', wishMessage, 27), 330);
    });
  }
  // Closure page: typing and floating hearts!
  if (pageId === 'closure-page') {
    closureTypeMessage();
    startFloatingEmojis();
  }

  if (pageId === 'game-page') startGame();
  if (pageId === 'pin-page') {
    document.getElementById('pin-input').value = '';
    document.getElementById('pin-status').textContent = '';
  }
}

// ------ ON LOAD ------
document.addEventListener('DOMContentLoaded', () => {
  showPage('cover-page');
  // PIN pad grid
  let pinArea = document.querySelector('.pin-buttons');
  pinArea.innerHTML = '';
  let btnOrder = [1,2,3,4,5,6,7,8,9,'',0,''];
  for (let i=0; i < btnOrder.length; i++) {
    if (btnOrder[i] === '') {
      pinArea.innerHTML += `<span style="opacity:0;"></span>`;
      continue;
    }
    pinArea.innerHTML += `<button class="pin-btn" onclick="addPin('${btnOrder[i]}')">${btnOrder[i]}</button>`;
  }
});

// ------ PIN PAD LOGIC ------
function addPin(num) {
  let pinInput = document.getElementById('pin-input');
  if(pinInput.value.length < 4){
    pinInput.value += num;
  }
}

function submitPin() {
  let pin = document.getElementById('pin-input').value;
  let pinStatus = document.getElementById('pin-status');
  if(pin === "0203"){ // <-- change your secret PIN here!
    pinStatus.textContent = "Access granted! 🎉";
    setTimeout(() => showPage('game-page'), 800);
  } else {
    pinStatus.textContent = "Wrong PIN, try again!";
  }
}

// ------ HEARTS GAME ------
let score = 0;
const requiredScore = 5;
const emojis = ['💗', '💔', '😊', '😍', '🥺', '🍀', '⭐', '😻'];
const goodEmoji = '💗';
let heartsFallingTimer = null;

function startGame() {
  score = 0;
  updateScore();
  document.getElementById('gameArea').innerHTML = '';
  document.getElementById('game-next-btn').style.display = 'none';
  startFallingHearts();
}

function startFallingHearts() {
  clearInterval(heartsFallingTimer); // stop previous game
  heartsFallingTimer = setInterval(dropEmoji, 900);
}

function dropEmoji() {
  if(score >= requiredScore) {
    clearInterval(heartsFallingTimer);
    document.getElementById('game-next-btn').style.display = 'inline-block';
    return;
  }
  const em = emojis[Math.floor(Math.random() * emojis.length)];
  const card = document.getElementById('gameArea');
  const emojiElem = document.createElement('span');
  emojiElem.textContent = em;
  emojiElem.style.position = 'absolute';
  emojiElem.style.left = Math.random() * (card.clientWidth - 40) + 'px';
  emojiElem.style.top = '0px';
  emojiElem.style.fontSize = '2em';
  emojiElem.style.cursor = 'pointer';

  emojiElem.onclick = () => {
    if(em === goodEmoji) {
      score++;
      updateScore();
      emojiElem.remove();
      if(score >= requiredScore) {
        clearInterval(heartsFallingTimer);
        document.getElementById('game-next-btn').style.display = 'inline-block';
      }
    } else {
      emojiElem.style.animation = 'shake 0.3s';
      setTimeout(() => emojiElem.style.animation = '', 300);
    }
  };
  card.appendChild(emojiElem);
  // Animate down
  let pos = 0;
  const speed = 2 + Math.random() * 2.5;
  const fallInterval = setInterval(() => {
    if(score >= requiredScore) {
      clearInterval(fallInterval);
      emojiElem.remove();
      return;
    }
    pos += speed;
    emojiElem.style.top = pos + 'px';
    if(pos > card.clientHeight) {
      emojiElem.remove();
      clearInterval(fallInterval);
    }
  }, 20);
}
function updateScore() {
  document.getElementById('score').textContent = `${score} / ${requiredScore}`;
}

// --- Floating Love Emojis for closure page ---
function startFloatingEmojis() {
  const emojiContainer = document.getElementById('floating-emojis');
  emojiContainer.innerHTML = '';
  const emoji = '💗';
  for(let i=0; i<9; i++) {
    setTimeout(()=> {
      const span = document.createElement('span');
      span.textContent = emoji;
      span.style.position = 'absolute';
      span.style.left = (15 + Math.random()*70) + '%';
      span.style.bottom = '-30px';
      span.style.fontSize = (38 + Math.random()*22) + 'px';
      span.style.opacity = '0.73';
      span.style.pointerEvents = 'none';
      span.style.zIndex = '2';
      emojiContainer.appendChild(span);
      // Animate up
      let pos = -30;
      let opacity = 0.8;
      const interval = setInterval(() => {
        pos += 2 + Math.random()*1.5;
        opacity -= 0.025;
        span.style.bottom = pos + 'px';
        span.style.opacity = opacity;
        if (opacity <= 0.1 || pos > 160) {
          clearInterval(interval);
          emojiContainer.removeChild(span);
        }
      }, 36);
    }, 450*i + Math.random()*170);
  }
}
// --- Closure Page Typing ---
function closureTypeMessage() {
  const text = "Thank you for sharing these moments with me. I’m so lucky to have someone as wonderful as you. I hope this little surprise made you smile as much as you make me smile every day. Happy birthday again, my love! 🎂❤️";
  typeWriter('closure-message', text, 33);
}