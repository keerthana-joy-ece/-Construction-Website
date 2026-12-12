document.addEventListener("DOMContentLoaded", function () {
    const toggle = document.getElementById("alexToggle");
    const chatWindow = document.getElementById("alexWindow");
    const close = document.getElementById("alexClose");
    const details = document.getElementById("alexDetails");
    const conversation = document.getElementById("alexConversation");
    const start = document.getElementById("alexStart");
    const project = document.getElementById("alexProject");
    const location = document.getElementById("alexLocation");
    const messages = document.getElementById("alexMessages");
    const input = document.getElementById("alexInput");
    const send = document.getElementById("alexSend");

    if (!toggle || !chatWindow) return;

    toggle.addEventListener("click", function () {
        chatWindow.classList.toggle("active");
    });

    if (close) {
        close.addEventListener("click", function () {
            chatWindow.classList.remove("active");
        });
    }

    function botMessage(message) {
        const item = document.createElement("div");
        item.className = "alex-bot-message";

        const avatar = document.createElement("img");
        avatar.src = "/static/images/chatbot.webp";
        avatar.alt = "Alex";

        const bubble = document.createElement("p");
        bubble.textContent = message;
        item.append(avatar, bubble);
        messages.appendChild(item);
        messages.scrollTop = messages.scrollHeight;
    }

    function userMessage(message) {
        const item = document.createElement("div");
        item.className = "alex-user-message";

        const bubble = document.createElement("p");
        bubble.textContent = message;
        item.appendChild(bubble);
        messages.appendChild(item);
        messages.scrollTop = messages.scrollHeight;
    }

    if (start) {
        start.addEventListener("click", function () {
            if (!project.value || !location.value) {
                alert("Please select project type and location.");
                return;
            }

            details.style.display = "none";
            conversation.classList.add("active");
            messages.innerHTML = "";
            botMessage("Great! Let's plan your dream project 😊");
            botMessage("You selected " + project.value + " in " + location.value + ".");
            botMessage("First, please tell me your plot size (in sq ft)?");
            input.focus();
        });
    }

    let question = 0;
    const questions = [
        "Thank you! What is your approximate construction budget?",
        "When are you planning to start your project?",
        "Would you like our expert team to contact you?"
    ];

    function sendMessage() {
        const answer = input.value.trim();
        if (!answer) return;

        userMessage(answer);
        input.value = "";

        if (question < questions.length) {
            botMessage(questions[question]);
            question += 1;
        } else {
            botMessage("Thank you for sharing your details! Our BluePeak team will be happy to assist you.");
        }
    }

    if (send) send.addEventListener("click", sendMessage);
    if (input) {
        input.addEventListener("keydown", function (event) {
            if (event.key === "Enter") sendMessage();
        });
    }
});
