import { useState } from "react";
import { FaRobot, FaTimes } from "react-icons/fa";

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi 👋 I'm Naga Vinay's AI Assistant. Ask me about skills, projects, resume, or contact info.",
    },
  ]);

  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input,
    };

    let botReply = "Sorry, I don't understand that yet.";

   

    // ABOUT
    const lowerInput = input.toLowerCase();

// PROJECTS
if (
  lowerInput.includes("project") ||
  lowerInput.includes("projects")
) {
  botReply =
    "Naga Vinay worked on multiple projects including: AI Sports Talent Assessment Platform for Smart India Hackathon 2025, AI Weather App, Student Management System using Spring Boot & MySQL, and an Online Quiz App built with React.js.";
}

// SKILLS
else if (
  lowerInput.includes("skill") ||
  lowerInput.includes("skills")
) {
  botReply =
    "Skills include React.js, JavaScript, Java, Spring Boot, REST APIs, MySQL, PostgreSQL, Firebase, Supabase, GitHub, and Tailwind CSS.";
}

// ABOUT
else if (
  lowerInput.includes("about") ||
  lowerInput.includes("who are you")
) {
  botReply =
    "Naga Vinay is a passionate Full Stack Developer and B.Tech IT student focused on React.js, Java, backend development, and AI-powered applications.";
}

// CONTACT
else if (
  lowerInput.includes("contact") ||
  lowerInput.includes("email")
) {
  botReply =
    "You can contact Naga Vinay at parepallinagavinay1234@gmail.com";
}

// PHONE
else if (
  lowerInput.includes("phone") ||
  lowerInput.includes("number") ||
  lowerInput.includes("call")
) {
  botReply =
    "Phone Number: +91 6305481019";
}

// GITHUB
else if (lowerInput.includes("github")) {
  botReply =
    "GitHub: https://github.com/ParepalliNagavinay";
}

// LINKEDIN
else if (lowerInput.includes("linkedin")) {
  botReply =
    "LinkedIn: https://linkedin.com/in/parepalli-nagavinay-3a2063248";
}

// RESUME
else if (lowerInput.includes("resume")) {
  botReply =
    "You can download the resume directly from the Resume button in the portfolio.";
}

    const botMessage = {
      sender: "bot",
      text: botReply,
    };

    setMessages([...messages, userMessage, botMessage]);
    setInput("");
  };

  return (
    <>
      {/* CHAT BUTTON */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-indigo-600 text-white p-5 rounded-full shadow-2xl hover:bg-indigo-700 transition z-50"
      >
        {isOpen ? <FaTimes size={22} /> : <FaRobot size={22} />}
      </button>

      {/* CHAT WINDOW */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[350px] bg-white rounded-3xl shadow-2xl overflow-hidden z-50">

          {/* HEADER */}
          <div className="bg-indigo-600 text-white p-5 font-bold text-lg">
            AI Portfolio Assistant
          </div>

          {/* MESSAGES */}
          <div className="h-[400px] overflow-y-auto p-4 bg-gray-100">

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-4 flex ${
                  msg.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`px-4 py-3 rounded-2xl max-w-[80%] ${
                    msg.sender === "user"
                      ? "bg-indigo-600 text-white"
                      : "bg-white text-gray-800"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

          </div>

          {/* INPUT */}
          <div className="flex border-t">

            <input
              type="text"
              placeholder="Ask something..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-4 py-3 outline-none"
            />

            <button
              onClick={handleSend}
              className="bg-indigo-600 text-white px-6 hover:bg-indigo-700 transition"
            >
              Send
            </button>

          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;