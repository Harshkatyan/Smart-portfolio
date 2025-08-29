// -------------------- IMPORTS --------------------
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

// -------------------- APP INIT --------------------
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// -------------------- MONGODB CONNECTION --------------------
const mongoURL =
  "mongodb+srv://harshkatyan02:QIAAfSJDL93n0dWJ@harshapi.f6r6tml.mongodb.net/myDatabase?retryWrites=true&w=majority";

mongoose
  .connect(mongoURL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// -------------------- CHAT SCHEMA & MODEL --------------------
const chatSchema = new mongoose.Schema({
  message: { type: String, required: true },
  reply: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// Third param = collection name in MongoDB
const Chat = mongoose.model("Chat", chatSchema, "chats");

// -------------------- ROUTES --------------------

// Root route
app.get("/", (req, res) => {
  res.send("🚀 Backend is running!");
});

// Chat route
app.post("/chat", async (req, res) => {
  const { message } = req.body || {};
  if (!message)
    return res.status(400).json({ reply: "❗ Please send a message field" });

  if (message.toLowerCase() === "skills") {
    try {
      const skills = await Skill.find({});
      const skillList = skills.map((s) => s.name).join(", ");
      return res.json({ reply: `✔️ I am skilled in ${skillList}` });
    } catch (err) {
      console.error("❌ Error fetching skills from DB:", err);
      return res
        .status(500)
        .json({ reply: "❌ Error fetching skills from database" });
    }
  }

  const responses = {
    projects: "💡 My projects include Smart Portfolio, Weather App, Todo App.",
    contact: "📧 You can reach me at your.email@example.com",
  };

  res.json({
    reply:
      responses[message.toLowerCase()] ||
      "❓ Ask me about skills, projects, or contact!",
  });
});

// -------------------- SERVER START --------------------
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});