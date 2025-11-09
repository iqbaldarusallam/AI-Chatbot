const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");
/**
 * Menambahkan pesan baru ke dalam kotak chat.
 * @param {string} sender
 * @param {string} text
 * @returns {HTMLElement}
 */
function appendMessage(sender, text) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatBox.appendChild(msg);

  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}
form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage("user", userMessage);
  input.value = "";

  const thinkingMessage = appendMessage("bot", "Thinking...");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: [{ role: "user", text: userMessage }],
      }),
    });

    if (!response.ok) {
      thinkingMessage.textContent = "Gagal mendapatkan respons dari server.";
      return;
    }

    const data = await response.json();

    if (data && data.result) {
      thinkingMessage.textContent = data.result;
    } else {
      thinkingMessage.textContent = "Maaf, tidak ada respons yang diterima.";
    }
  } catch (error) {
    console.error("Error:", error);
    thinkingMessage.textContent = "Gagal mendapatkan respons dari server.";
  }
});
