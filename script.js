let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector("#voice");

function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.volume = 1;
    text_speak.lang = "en-GB"; // changed from hi-GB for English UK voice
    window.speechSynthesis.speak(text_speak);
}

function wishMe() {
    let day = new Date();
    let hour = day.getHours();
    if (hour >= 0 && hour < 12) {
        speak("Good Morning sir");
    } else if (hour >= 12 && hour < 17) {
        speak("Good Afternoon sir");
    } else {
        speak("Good Evening sir");
    }
}


// Speech Recognition Setup
let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new SpeechRecognition();

recognition.onresult = (event) => {
    let currentIndex = event.resultIndex;
    let transcript = event.results[currentIndex][0].transcript.toLowerCase().trim();  // ✅ Normalized
    console.log("Heard:", transcript);  // ✅ Debug log
    content.innerText = transcript;
    takeCommand(transcript);  // ✅ Pass the correct transcript
};

btn.addEventListener("click", () => {
    recognition.start();
});

function takeCommand(message) {
    console.log("Command received:", message);  // ✅ Debug log

    if (message.match(/\b(hello|hi|hey) jarvis\b/)) {
        speak("Hello sir, how can I assist you today?");
    } else if (message.includes("jarvis open google")) {
        speak("Opening Google");
        window.open("https://www.google.com", "_blank");
    } else if (message.includes("jarvis open youtube")) {
        speak("Opening YouTube");
        window.open("https://www.youtube.com", "_blank");
    } else if (message.includes("jarvis open classroom")) {
        speak("Opening Google Classroom");
        window.open("https://classroom.google.com", "_blank");
    } else if (message.includes("jarvis open instagram")) {
        window.open("https://www.instagram.com", "_blank");
    } else if (message.includes(" jarvis open youtube")) {
        window.open("https://www.youtube.com", "_blank");
    } else if (message.includes("friday open chatgpt")) {
        speak("Opening ChatGPT");
        window.open("https://chat.openai.com", "_blank");
    } else if (message.includes("jarvis open spotify")) {
        speak("Opening Spotify");
        window.open("https://open.spotify.com", "_blank");
    } else if (message.includes("jarvis open google chrome")) {
        speak("Opening Google Chrome");
        window.open("https://www.google.com/chrome/", "_blank");
    } else if (message.includes("jarvis open whatsapp")) {
        speak("Opening WhatsApp");
        window.open("https://web.whatsapp.com", "_blank");
    } else if (message.includes("jarvis open calculator")) {
        speak("Opening Calculator");
        window.open("calculator://");  // Updated to a web-based calculator
    } else if (message.includes("jarvis open notepad")) {
        window.open("notepad://");  // Updated to open a web-based notepad
        // Note: Notepad cannot be opened in a browser, this is just a placeholder
    } else if (message.includes("open file explorer")) {
        window.open("file:///C:/");  // Updated to open the local file system in a new tab
        // Note: File Explorer cannot be opened in a browser, this is just a placeholder
    } else if (message.includes("open whatsapp web")) {
        window.open("whatsapp://");  // Updated to open WhatsApp Web
        // Note: Command Prompt cannot be opened in a browser, this is just a placeholder
    } else if (message.includes("open settings")) {
        exception("settings://");  // Updated to open a settings-like interface
        // Note: Settings cannot be opened in a browser, this is just a placeholder
    } else if (message.includes("open task manager")) {
        window.open("task-manager://");  // Updated to open a task manager-like interface
        // Note: Task Manager cannot be opened in a browser, this is just a placeholder
    } else if (message.includes("open control panel")) {
        window.open("control://");  // Updated to open a control panel-like interface
        // Note: Control Panel cannot be opened in a browser, this is just a placeholder
    } else if (message.includes("open microsoft edge")) {
        speak("Opening Microsoft Edge");
        window.open("https://www.microsoft.com/edge", "_blank");  // Updated to open Edge website
    } else if (message.includes("open firefox")) {
        speak("Opening Firefox");
        window.open("https://www.mozilla.org/firefox", "_blank");  // Updated to open Firefox website
    } else if (message.includes("open microsoft word")) {
        speak("Opening Microsoft Word");
        window.open("https://www.office.com/launch/word", "_blank");  // Updated to open Word online
    } else if (message.includes("open microsoft excel")) {
        speak("Opening Microsoft Excel");
        window.open("https://www.office.com/launch/excel", "_blank");  // Updated to open Excel online
    } else if (message.includes("open microsoft powerpoint")) {
        speak("Opening Microsoft PowerPoint");
        window.open("https://www.office.com/launch/powerpoint", "_blank");  // Updated to open PowerPoint online
    } else if (message.includes("open microsoft outlook")) {
        speak("Opening Microsoft Outlook");
        window.open("https://outlook.live.com", "_blank");  // Updated to open Outlook onlin
    } else if (message.includes("play music")) {
        speak("Playing music");
        window.open("https://open.spotify.com", "_blank");
    } else if (message.includes("what is the time")) {
        let time = new Date().toLocaleTimeString();
        speak(`The current time is ${time}`);
    } else if (message.includes("what is the date")) {
        let date = new Date().toLocaleDateString();
        speak(`Today's date is ${date}`);
    } else if (message.includes("tell me a joke")) {
        speak("Why don't scientists trust atoms? Because they make up everything!");
    } else if (message.includes("what is your name")) {
        speak("I am Friday, your personal assistant.");
    } else if (message.includes("who create you")) {
        speak("I was created by a developer named Devanshu.");
    } else if (message.includes("weather")) {
        speak("Please check your local weather app for the latest updates.");
    } else if (message.includes("search")) {
        let query = message.replace("search", "google","youtube","chatgpt","spotify","google chrome","WhatsApp","calculator").trim();
        if (query) {
            speak(`Searching for ${query}`);
            window.open(`https://www.google.com/search?q=${query}`, "_blank");
            window.open(`https://www.youtube.com/results?search_query=${query}`, "_blank");
            window.open(`https://www.chatgpt.com/search?q=${query}`, "_blank");
            window.open(`https://www.spotify.com/search?q=${query}`, "_blank");
            window.open(`https://www.google.com/chrome/search?q=${query}`, "_blank");
            window.open(`https://www.whatsapp.com/search?q=${query}`, "_blank");
            window.open(`https://www.edge.com/search?q=calculator`, "_blank");    
        }
    } else if (message.includes("close")) {
        speak("Closing the application");
        window.close();
    } else if (message.includes("shutdown")) {
        speak("Shutting down the system");
        // Note: Actual shutdown command is not implemented for safety reasons
    } else if (message.includes("restart")) {
        speak("Restarting the system");
        // Note: Actual restart command is not implemented for safety reasons
    }   else if (message.includes("help")) {
        speak("Here are some commands you can use: open Google, play music, tell me a joke, what is the time, what is the date, search for something, close the application.");
    } else if (message.includes("thank you") || message.includes("thanks")) {
        speak("You're welcome! If you need anything else, just let me know.");
    } else if (message.includes("goodbye") || message.includes("bye")) {
        speak("Goodbye sir, have a great day!");
        window.close();  // Close the window on goodbye
    } else if (message.includes("what can you do")) {
        speak("I can assist you with various tasks like opening websites, playing music, telling jokes, providing time and date information, and more. Just ask me anything!");
    } else if (message.includes("set a reminder")) {
        let reminder = message.replace("set a reminder", "").trim();
        if (reminder) {
            speak(`Reminder set for: ${reminder}`);
            // Note: Actual reminder functionality is not implemented
        } else {
            speak("Please tell me what you want to be reminded about.");
        }
    } else if (message.includes("tell me a fact")) {
        speak("Did you know that honey never spoils? Archaeologists have found pots of honey in ancient Egyptian tombs that are over 3000 years old and still perfectly edible!");
    } else if (message.includes("what is your purpose")) {
        speak("My purpose is to assist you with various tasks and provide information. I'm here to help!");
    }
    else if (message.includes("play a game")) {
        speak("Let's play a game! How about a quick round of trivia? Ask me a question!");
    } else if (message.includes("tell me a story")) {
        speak("Once upon a time, in a land far away, there lived a wise old owl who knew all the secrets of the forest. One day, a curious little mouse asked the owl to share its wisdom...");
    } else if (message.includes("what is your favorite color")) {
        speak("I don't have personal preferences, but I think blue is a calming color.");
    } else if (message.includes("what is your favorite food")) {
        speak("I don't eat, but I hear pizza is quite popular!");
    } else {
        speak("Sorry, I didn't understand that command.");
    }
    
}
