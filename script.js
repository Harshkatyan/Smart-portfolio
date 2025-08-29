// ---------------- Chatbot ----------------
const responses = {
  skills: "✔️ I am skilled in HTML, CSS, JavaScript, and React!",
  projects:
    "💡 My projects include a Smart Portfolio, a Weather App, and a Todo App.",
  contact: "📧 You can reach me at your.email@example.com",
};

async function sendMessage() {
  const input = document.getElementById("chat-input").value;
  const chatWindow = document.getElementById("chat-window");

  // Show user message
  let userMsg = document.createElement("div");
  userMsg.textContent = "You: " + input;
  chatWindow.appendChild(userMsg);

  // Send to backend
  let res = await fetch("http://localhost:5000/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: input }),
  });
  let data = await res.json();

  // Show bot reply
  let botMsg = document.createElement("div");
  botMsg.textContent = "Bot: " + data.reply;
  chatWindow.appendChild(botMsg);

  chatWindow.scrollTop = chatWindow.scrollHeight;
  document.getElementById("chat-input").value = "";
}

function sendMessage() {
  const input = document.getElementById("chat-input").value;
  const chatWindow = document.getElementById("chat-window");

  let userMsg = document.createElement("div");
  userMsg.textContent = "You: " + input;
  chatWindow.appendChild(userMsg);

  let botMsg = document.createElement("div");
  botMsg.textContent =
    "Bot: " +
    (responses[input.toLowerCase()] ||
      "❓ I can answer about skills, projects, or contact!");
  chatWindow.appendChild(botMsg);

  chatWindow.scrollTop = chatWindow.scrollHeight;
  document.getElementById("chat-input").value = "";
}

// ---------------- Gamified Skills ----------------
const dropZone = document.getElementById("drop-zone");
const jsIcon = document.getElementById("js-icon");

jsIcon.addEventListener("dragstart", (e) => {
  e.dataTransfer.setData("text", "js");
});

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
});

dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  const data = e.dataTransfer.getData("text");
  if (data === "js") {
    dropZone.textContent = "✔️ JavaScript Skill Unlocked!";
  }
});

// ---------------- Code Runner ----------------
function runCode() {
  const code = document.getElementById("code-input").value;
  document.getElementById("output").srcdoc = code;
}

// ---------------- Resume Downloader ----------------
function downloadResume() {
  const content = document.getElementById("resume-content").outerHTML;
  const blob = new Blob([content], { type: "text/html" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "resume.html";
  link.click();
}
// ---------------- Theme & Recruiter Mode ----------------
function toggleTheme() {
  document.body.classList.toggle("dark");
}

function toggleRecruiterMode() {
  document.body.classList.to

toggle("recruiter-mode");
}
