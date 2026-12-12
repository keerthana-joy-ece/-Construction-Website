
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

    if (!toggle || !chatWindow) {
        console.error("Alex chatbot HTML is missing!");
        return;
    }

    // OPEN CHATBOT
    toggle.addEventListener("click", function () {
        chatWindow.classList.add("active");
        details.style.display = "block";
        conversation.classList.remove("active");
    });

    // CLOSE CHATBOT
    close.addEventListener("click", function () {
        chatWindow.classList.remove("active");
    });

    // BOT MESSAGE
    function botMessage(message) {
        const div = document.createElement("div");
        div.className = "alex-bot-message";

        const img = document.createElement("img");
        img.src = "/static/images/chatbot.webp";
        img.alt = "Alex";

        const p = document.createElement("p");
        p.textContent = message;

        div.append(img, p);
        messages.appendChild(div);

        messages.scrollTop = messages.scrollHeight;
    }

    // USER MESSAGE
    function userMessage(message) {
        const div = document.createElement("div");
        div.className = "alex-user-message";

        const p = document.createElement("p");
        p.textContent = message;

        div.appendChild(p);
        messages.appendChild(div);

        messages.scrollTop = messages.scrollHeight;
    }

    // START CHAT
    start.addEventListener("click", function () {

        if (!project.value || !location.value) {
            alert("Please select project type and location.");
            return;
        }

        details.style.display = "none";
        conversation.classList.add("active");

        messages.innerHTML = "";

        botMessage("Great! Let's plan your dream project 😊");

        botMessage(
            "You selected " + project.value +
            " in " + location.value + "."
        );

        botMessage(
            "First, please tell me your plot size (in sq ft)?"
        );

        input.focus();
    });

    // SEND MESSAGE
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
            question++;
        } else {
            botMessage(
                "Thank you for sharing your details! " +
                "Our BluePeak team will be happy to assist you."
            );
        }
    }

    send.addEventListener("click", sendMessage);

    input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            sendMessage();
        }
    });

});
