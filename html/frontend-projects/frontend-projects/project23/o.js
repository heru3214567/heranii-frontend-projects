const chatInput = document.querySelector(".chat-input textarea");
const sendChatBtn = document.querySelector(".chat-input span");
const chatbot = document.querySelector(".chatbot");
const chatbotToggle = document.querySelector(".chatbot-toggle");
const chatbotCloseBtn = document.querySelector(".close-btn");

let userMessage;

const API_KEY = "YOUR_API_KEY_HERE";

const createChatLi = (message, className) => {
    const chatLi = document.createElement("li");
    chatLi.classList.add("chat", className);

    let chatContent =
        className === "outgoing"
            ? `<p>${message}</p>`
            : `<span class="material-symbols-outlined">smart_toy</span><p>${message}</p>`;

    chatLi.innerHTML = chatContent;
    return chatLi;
};

const generateResponse = (incomingChatLi) => {
    const API_URL = "https://api.openai.com/v1/chat/completions";

    const messageElement = incomingChatLi.querySelector("p");

    const requestOptions = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${API_KEY}`
        },
        body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "user",
                    content: userMessage
                }
            ]
        })
    };

    fetch(API_URL, requestOptions)
        .then(res => res.json())
        .then(data => {
            messageElement.textContent =
                data.choices[0].message.content.trim();
        })
        .catch(() => {
            messageElement.textContent = "Oops! Something went wrong.";
        })
        .finally(() => {
            chatbot.scrollTo(0, chatbot.scrollHeight);
        });
};

const handleChat = () => {
    userMessage = chatInput.value.trim();

    if (!userMessage) return;

    chatInput.value = "";

    chatbot.appendChild(createChatLi(userMessage, "outgoing"));
    chatbot.scrollTo(0, chatbot.scrollHeight);

    setTimeout(() => {
        const incomingChatLi = createChatLi("Thinking...", "incoming");
        chatbot.appendChild(incomingChatLi);
        chatbot.scrollTo(0, chatbot.scrollHeight);

        generateResponse(incomingChatLi);
    }, 600);
};

sendChatBtn.addEventListener("click", handleChat);

chatbotCloseBtn.addEventListener("click", () => {
    document.body.classList.remove("show-chatbot");
});

chatbotToggle.addEventListener("click", () => {
    document.body.classList.toggle("show-chatbot");
});