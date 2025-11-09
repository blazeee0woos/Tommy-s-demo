 const correctPassword = "TomminRommi"; // vaihda omaan
 const lockScreen = document.getElementById("lock-screen");
 const mainContent = document.getElementById("main-content");
 const unlockBtn = document.getElementById("unlockBtn");
 const passwordInput = document.getElementById("passwordInput");
 const error = document.getElementById("error");

 unlockBtn.addEventListener("click", () => {
   if (passwordInput.value === correctPassword) {
     lockScreen.classList.add("fade-out");
     setTimeout(() => {
       lockScreen.style.display = "none";
       document.body.style.overflow = "auto"; // sallitaan scroll
       mainContent.style.display = "block";
     }, 800);
   } else {
     error.textContent = "Väärä salasana!";
   }
});



const dynamicWord = document.getElementById("dynamic-word");

const synonyms = [
  "demo",
  "prototype",
  "showcase",
  "beta",
  "trial version",
  "mockup",
  "preview",
  "concept build"
];

const fonts = [
  "'Poppins', sans-serif",
  "'Courier New', monospace",
  "'Georgia', serif",
  "mono signature",
  "'Impact', sans-serif",
  "'Playfair Display', serif",
  "'Orbitron', sans-serif",
  "pt serif"
];

const blues = ["#007BFF", "#00BFA5", "#FF4081", "#FFC400", "#7C4DFF"];

let index = 0;

function smoothChange() {
  dynamicWord.classList.add("fade-out");

  setTimeout(() => {
    index = (index + 1) % synonyms.length;
    dynamicWord.textContent = synonyms[index];
    dynamicWord.style.color = blues[Math.floor(Math.random() * blues.length)];
    dynamicWord.style.fontFamily = fonts[Math.floor(Math.random() * fonts.length)];

    dynamicWord.classList.remove("fade-out");
    dynamicWord.classList.add("fade-in");
  }, 600);

  setTimeout(() => dynamicWord.classList.remove("fade-in"), 1200);
}

setInterval(smoothChange, 4000);



// --- Elementit ---
const startBtn = document.getElementById('startBtn');
const chatBox = document.getElementById('chatBox');
const setupDiv = document.getElementById('setupDiv');
const messagesDiv = document.getElementById('messages');
const sendBtn = document.getElementById('sendBtn');
const userInput = document.getElementById('userInput');
const micBtn = document.getElementById('micBtn');
const progressBar = document.getElementById('progressBar');

// --- AI typing indicator messages ---
const typingMessagesCycle = [
  "Thinking...",
  "Building plan...",
  "Finalizing..."
];
let typingCycleIndex = 0;
let typingIntervalId = null;
let typingIndicator = null;

// --- Create typing indicator element ---
function createTypingIndicator() {
  const indicator = document.createElement('div');
  indicator.id = 'typingIndicator';
  indicator.style.background = "#e3f2fd";
  indicator.style.margin = "6px 0";
  indicator.style.padding = "10px";
  indicator.style.borderRadius = "10px";
  indicator.style.maxWidth = "80%";
  indicator.style.alignSelf = "flex-start";
  indicator.style.boxShadow = "0 2px 5px rgba(0,0,0,0.1)";
  indicator.style.opacity = '0';
  indicator.style.transition = 'opacity 0.4s ease';
  indicator.style.fontStyle = "italic";
  indicator.style.color = "#555";
  return indicator;
}

function startTypingIndicator(afterElement) {
  if (typingIndicator) {
    stopTypingIndicator();
  }
  typingCycleIndex = 0;
  typingIndicator = createTypingIndicator();
  typingIndicator.textContent = typingMessagesCycle[typingCycleIndex];
  // Insert typing indicator immediately after the given element
  if (afterElement && afterElement.parentNode === messagesDiv) {
    if (afterElement.nextSibling) {
      messagesDiv.insertBefore(typingIndicator, afterElement.nextSibling);
    } else {
      messagesDiv.appendChild(typingIndicator);
    }
  } else {
    messagesDiv.appendChild(typingIndicator);
  }
  // Fade in
  setTimeout(() => {
    typingIndicator.style.opacity = '1';
  }, 10);

  if (typingIntervalId) clearInterval(typingIntervalId);
  typingIntervalId = setInterval(() => {
    typingCycleIndex = (typingCycleIndex + 1) % typingMessagesCycle.length;
    // Fade out current text
    typingIndicator.style.opacity = '0';
    setTimeout(() => {
      if (!typingIndicator) return;
      typingIndicator.textContent = typingMessagesCycle[typingCycleIndex];
      typingIndicator.style.opacity = '1';
    }, 400);
  }, 800);
}

function stopTypingIndicator() {
  if (!typingIndicator) return;
  if (typingIntervalId) {
    clearInterval(typingIntervalId);
    typingIntervalId = null;
  }
  // Fade out indicator
  typingIndicator.style.opacity = '0';
  setTimeout(() => {
    if (typingIndicator && typingIndicator.parentNode) {
      typingIndicator.parentNode.removeChild(typingIndicator);
    }
    typingIndicator = null;
  }, 400);
}

// --- Sessio ---
let userSession = {
  currentPhase: 1,
  progress: 0,
  ended: false,
  previousMessages: []
};

// --- Lisää viesti DOMiin ---
function addMessage(msg, isUser = false) {
  const div = document.createElement('div');
  div.textContent = msg;
  div.style.background = isUser ? "#cfd8dc" : "#e3f2fd";
  div.style.color = isUser ? "#000000" : "#555555";
  div.style.margin = "6px 0";
  div.style.padding = "10px";
  div.style.borderRadius = "10px";
  div.style.maxWidth = "80%";
  div.style.alignSelf = isUser ? "flex-end" : "flex-start";
  div.style.boxShadow = "0 2px 5px rgba(0,0,0,0.1)";
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// --- Päivitä edistymisen tila ---
function updateProgressStatus() {
  if (progressBar) {
    progressBar.value = userSession.progress;
  }
}

// --- Etene vaiheittain ---
function advancePhase() {
  userSession.currentPhase++;
  if (userSession.currentPhase > 5) userSession.currentPhase = 5;

  userSession.progress = (userSession.currentPhase / 5) * 100;

  updateProgressStatus();
}

// --- Aloita sessio ---
startBtn.onclick = async () => {
  const approach = document.getElementById('approach').value.trim();
  const goal = document.getElementById('goal').value.trim();

  if (!approach || !goal) {
    alert("Please fill in both fields to start your session.");
    return;
  }

  userSession.currentPhase = 1;
  userSession.progress = 0;
  userSession.ended = false;
  userSession.previousMessages = [];

  setupDiv.style.display = 'none';
  chatBox.style.display = 'flex';
  messagesDiv.innerHTML = '';
  addMessage(`🧠 Aloitetaan ${approach}-terapiaistunto. Tavoitteesi: "${goal}".`);
  updateProgressStatus();

  // --- Pyydetään AI:ta aloittamaan keskustelu automaattisesti ---
  try {
    startTypingIndicator(); // Show typing indicator at bottom before AI response

    // Compose system message content with detailed Phase 1 plan
    let systemContent = `You are an AI therapist guiding a ${approach} therapy session. The user's goal is: "${goal}".
Detect the language of the user's goal and respond in the same language.
Provide a detailed plan for Phase 1, including the steps and exercises that the user will do.
Begin the session by introducing yourself, describing exactly what will happen in Phase 1, and inviting the user to participate.`;

    // If previousMessages exist, prepend them to provide context
    let messagesPayload = [];
    if (userSession.previousMessages.length > 0) {
      messagesPayload = [...userSession.previousMessages];
      // Add system message at the start
      messagesPayload.unshift({ role: "system", content: systemContent });
    } else {
      messagesPayload = [{ role: "system", content: systemContent }];
    }

    const res = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: messagesPayload })
    });

    const data = await res.json();
    if (data.reply) {
      stopTypingIndicator();
      addMessage(data.reply, false);
      // Save AI reply to previousMessages
      userSession.previousMessages.push({ role: "assistant", content: data.reply });
      advancePhase();
    } else {
      stopTypingIndicator();
    }
  } catch (e) {
    stopTypingIndicator();
    addMessage("⚠️ Failed to start AI session. Check backend.", false);
  }
};

// --- Lähetä viesti käyttäjältä ---
sendBtn.onclick = async () => {
  if(userSession.ended) {
    alert("This session has ended. Please start a new session.");
    return;
  }
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, true);
  userInput.value = '';

  // Save user message to previousMessages
  userSession.previousMessages.push({ role: "user", content: text });

  // Show typing indicator immediately after user's message
  const lastUserMessage = messagesDiv.lastElementChild;
  startTypingIndicator(lastUserMessage);

  try {
    // Append system message with explicit language detection instruction for each request
    let messagesForRequest = [
      {
        role: "system",
        content: "Detect the language of the latest user message and respond in that same language. Do not default to any other language."
      },
      ...userSession.previousMessages.slice(-10) // limit context to last 10 messages for performance
    ];

    const res = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: messagesForRequest })
    });
    const data = await res.json();
    const reply = data.reply;
    if (!reply) throw new Error("No reply from AI");
    stopTypingIndicator();
    addMessage(reply, false);

    // Save AI reply to previousMessages
    userSession.previousMessages.push({ role: "assistant", content: reply });

    // For demo, just advance phase
    advancePhase();
  } catch (e) {
    stopTypingIndicator();
    console.error("Error calling AI:", e);
    addMessage("⚠️ Error calling AI. Please try again.", false);
  }
};

// --- Äänentunnistus ---
let recognition;
if ('webkitSpeechRecognition' in window) {
  recognition = new webkitSpeechRecognition();
  recognition.lang = 'en-US';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onresult = (event) => {
    const text = event.results[0][0].transcript;
    userInput.value = text;
    sendBtn.onclick();
    micBtn.classList.remove('active');
  };

  recognition.onend = () => micBtn.classList.remove('active');
}

micBtn.onclick = () => {
  if (recognition) {
    micBtn.classList.add('active');
    recognition.start();
  } else {
    alert("Speech recognition not supported in this browser.");
  }
};

// --- Alustetaan näkymä ---

chatBox.style.display = 'none';
if(progressBar) progressBar.value = 0;

// --- Ensure input text is visible for user fields ---
// CSS override for goal, approach, userInput fields
window.addEventListener('DOMContentLoaded', () => {
  const inputs = [
    document.getElementById('goal'),
    document.getElementById('approach'),
    document.getElementById('userInput')
  ];
  inputs.forEach(input => {
    if (input) {
      input.style.color = "#000000";      // Black text
      input.style.backgroundColor = "#ffffff"; // White background
      input.style.fontSize = "16px";
    }
  });
});
