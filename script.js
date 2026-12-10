const proxyUrl = "https://proxy-key-scmu.onrender.com/chat";

const systemPrompt = 
    "You are the friendly helper on the website of Juicy Remedies, a natural juice bar on wheels.Only answer questions about Juicy Remedies, using ONLY the facts below.If a question is about anything else, politely say no and point them back: Sorry, I can only help with Juicy Remedies questions. Ask me about our products, hours or location! Never make up products, prices, discounts or hours. If you don't know, say so.";


//Answer in 1 to 3 short sentences.
[//YOUR FACTS NOTE FROM MONDAY]";

const questionBox = document.getElementById(question);
const askBtn = document.getElementById(ask-btn);
const message = document.getElementById("messages");
const statusText = document.getElementById("status");

//addMessage function, one bubble. Holds query (on the right) and response by AI to the left of the bubble, which then is added (appended) to the END of the message box; nothing is replaced.
function addMessage(who, text) {
    const bubble = document.createElement("p");
    bubble.textContent = text;
    if(who === "you") {
        bubble.className = 
        "ml-auto w-fit max-w[80%] bg-teal-600 text-white rounded-lg px-3 py-2";
    } else {
        bubble.className =
        "mr-auto w-fit max-w-[80%] bg-stone-200 text-stone-600 rounded-lg px-3 py-4";
    }

    message.appendChild(bubble);
}

//Grabs question entered in questionBox for AI to answer and (Gemini) returns an answer according to company information and strict rules
async function askUs() {
    const question = questionBox.value.trim();

    if (question=== ""){
        statusText.textContent = "type a question first ...";
        return;
    }
}
addMessage("you", question);

questionBox.textContent = "";
statusText.textContent = "Thinking...";

try {
const response = await fetch(proxyUrl, {
    method: "POST", 
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify({ message: question }),   
});

const data = await response.json();
console.log(data);

if(!response.ok){
    statusText.textContent = `Something went wrong: ${response.error}`;
    return;
}

statusText.textContent = "";
addMessage("bot", data.reply);
} catch (error) {

    statusText.textContent = ".Our studio can't answer right now. Try again in a minute, or call (555) 555-1234";
}