const proxyUrl = "https://proxy-key-scmu.onrender.com/chat";

const systemPrompt = 
    "You are the friendly helper on the website of Juicy Remedies, a natural juice bar on wheels. Only answer questions about Juicy Remedies, using ONLY the facts below. If a question is about anything else, politely say no and point them back: Sorry, I can only help with Juicy Remedies questions. Ask me about our products, hours or location! Never make up products, prices, discounts or hours. If you don't know, say so.";
//Answer in 1 to 3 short sentences.
//[YOUR FACTS NOTE FROM MONDAY]";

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
    body: JSON.stringify({  system: systemPrompt, message: question }),   
});

const data = await response.json();
console.log(data);

if(!response.ok){
    statusText.textContent = `Something went wrong: ${response.error}`;
    return;
}

statusText.textContent = "";
questionBox.textContent = "";

addMessage("bot", data.reply);
} catch (error) {

    statusText.textContent = ".Our studio can't answer right now. Try again in a minute, or call (555) 555-1234";
}

const productGrid = document.getElementById("product-grid");

function showProducts(List) {

    List.forEach(function (product){
        const card= document.createElement("article");
        card.className =
        "bg-white rounded-xl shadow-md border border-stone-300 p-4";

        const picture = document.createElement("img");
        picture.src = product.image;
        picture.alt = product.name;
        picture.className = "w-full h-64 rounded-lg object-cover mb-4";

        const size = document.createElement("p");
        size.textContent = product.size;
        size.className = "text-sm font-bold text-teal-700";

        const title = document.createElement("h3");
        title.textContent = product.name;
        title.className = "text-lg font-bold text-stone-900 mt-1";

        const description = document.createElement("p");
        description.textContent = product.description;
        description.className = "text-sm text-stone-600 mt-2";


        const price = document.createElement("p");
        price.textContent = product.price;
        price.className = "text-lg mt-2";

        card.appendChild(picture);
        card.appendChild(size);
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(price);
        productGrid.appendChild(card);
    });
}

showProducts(products);

//challenge  - action buttons for the chatbot
const hoursQuick = document.getElementById("hours-quick");
const locationQuick = document.getElementById("location-quick");
const sizeQuick = document.getElementById("size-quick");

hoursQuick.addEventListener("click", function () {
    questionBox.value = "What are your hours?";
    askUs();
});

locationQuick.addEventListener("click", function() {
    questionBox.value = "Where are you located?";
    askUs();
});

sizeQuick.addEventListener("click", function() {
    questionBox.value = "Can you give me a list of the small paintings?";
    askUs();
});

questionBox.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        askUs();
    }

})