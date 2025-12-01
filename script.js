// ==============================
// Morning Motivation Quiz - Upgraded (Audio Removed)
// ==============================
const questions = [
    { q: "How are you feeling this morning?", a: ["🙂 Happy", "😐 Neutral", "😴 Tired", "😕 Unsure"], emoji: ["🙂","😐","😴","😕"] },
    { q: "What will fuel your energy today?", a: ["☕ Coffee","🍵 Tea","💧 Water","😎 Just vibes"], emoji: ["☕","🍵","💧","😎"] },
    { q: "What mindset will you carry today?", a: ["💪 I can do this","🌱 I will try my best","🚶 One step at a time","🔥 I am unstoppable"], emoji: ["💪","🌱","🚶","🔥"] },
    { q: "What are you grateful for?", a: ["👨‍👩‍👧 Family","💖 Health","🌟 Opportunities","🌍 Life"], emoji: ["👨‍👩‍👧","💖","🌟","🌍"] },
    { q: "What will be your intention today?", a: ["🧘 Stay calm","🎯 Stay focused","💛 Be kind","🌱 Grow"], emoji: ["🧘","🎯","💛","🌱"] },
    { q: "What vibe do you want for today?", a: ["🏆 Winning","📚 Learning","🌸 Healing","🌍 Adventure"], emoji: ["🏆","📚","🌸","🌍"] }
];

const tips = [
    "Take small steps, big things will follow.",
    "Smile at someone today.",
    "Stay hydrated and keep moving.",
    "Believe in yourself, even if today feels slow.",
    "A little kindness goes a long way."
];

let current = 0;
let selections = [];
let userName = "";

const nameBox = document.getElementById("name-box");
const startBtn = document.getElementById("start-btn");
const userInput = document.getElementById("user-name");

const questionBox = document.getElementById("question-box");
const qText = document.getElementById("question");
const moodEmoji = document.getElementById("mood-emoji");
const btnBox = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");

const finalBox = document.getElementById("final-box");
const finalMessage = document.getElementById("final-message");
const dailyTip = document.getElementById("daily-tip");
const shareBtn = document.getElementById("share-btn");

startBtn.onclick = () => {
    const nameVal = userInput.value.trim();
    if(nameVal) { userName = nameVal; startQuiz(); }
    else alert("Please enter your name!");
};

function startQuiz() {
    nameBox.classList.add("hidden");
    questionBox.classList.remove("hidden");
    nextBtn.classList.add("hidden");
    showQuestion();
}

function showQuestion() {
    const q = questions[current];
    qText.innerText = q.q;
    btnBox.innerHTML = "";
    moodEmoji.innerText = "";

    q.a.forEach((ans,i) => {
        const btn = document.createElement("button");
        btn.innerText = ans;
        btn.classList.add("btn");
        btn.onclick = () => handleSelection(ans, q.emoji[i]);
        btnBox.appendChild(btn);
    });

    nextBtn.classList.add("hidden");
}

function handleSelection(ans, emoji){
    selections.push(ans);
    moodEmoji.innerText = emoji;

    Array.from(btnBox.children).forEach(btn => btn.disabled=true);

    nextBtn.classList.remove("hidden");

    // Optional: change background color based on emoji
    const colors = { "🙂":"#fff8b3", "😐":"#d3d3d3", "😴":"#a0c4ff", "😕":"#ffc0cb", "☕":"#ffe0b3","🍵":"#d4f0d4","💧":"#b3e0ff","😎":"#ffd699" };
    document.body.style.background = colors[emoji] || "#fff8e7";
}

nextBtn.onclick = () => {
    current++;
    if(current<questions.length) showQuestion();
    else showFinal();
};

// Confetti generator
function createConfetti(){
    for(let i=0;i<30;i++){
        const c = document.createElement("div");
        c.classList.add("confetti");
        c.style.left = Math.random()*100 + "%";
        c.style.background = ["#ff0","#ff69b4","#00f","#0f0","#ffa500"][Math.floor(Math.random()*5)];
        document.body.appendChild(c);
        setTimeout(()=> c.remove(), 4000);
    }
}

function showFinal(){
    questionBox.classList.add("hidden");
    nextBtn.classList.add("hidden");
    finalBox.classList.remove("hidden");

    // Count positive answers (e.g., containing 🙂 💪 🏆 🌟)
    const positive = selections.filter(s => /🙂|💪|🏆|🌟|🔥/.test(s)).length;

    if(positive>=4) createConfetti();

    const randomTip = tips[Math.floor(Math.random()*tips.length)];

    finalMessage.innerText = `Good morning, ${userName}! Today you chose: ${selections.join(", ")}. Your day looks bright and full of possibilities!`;
    dailyTip.innerText = `💡 Daily tip: ${randomTip}`;
}

// Share button
shareBtn.onclick = () => {
    const text = `${finalMessage.innerText} ${dailyTip.innerText}`;
    navigator.clipboard.writeText(text).then(()=>alert("Message copied!"));
};
