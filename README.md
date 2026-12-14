## juicyremedies-site

A one page website for a food truck with health drinks inspired by Dr. Laaila'a Africa
African Holistic Health book and AI helper that answers questions about the food truck.

## Business theme

A Truckload of Juicy Remedies sells remedial drinks from a food truck, caters and runs small classes teaching adults and children how to prepare healthy drinks inspired by Dr. Laaila'a Africa's book, African Holistic Health. The page shows:
-images of each drink type: herbal tea, mocha, latte
-class
-truck hours and location
-a chatbot helper that answers questions about the hours/location

## Live GitHub Pages link [A Truckload of Juicy Remedies]

## GitHub repo link

![A Truckload of Juicy Remedies' Homepage](images/juicyRemediesHomepage.png)

## Short note on how proxy-key is used

1. The user asks a question and click **Ask Us**.
2. `script.js` sends the question and the system prompt to the proxy to the **proxy-key** server on Render.
3. _proxy-key_ adds my Gemini key and asks Gemini.
4. The answer com

> My API key is not in my repo. It lives only on Render.

## Short note on what the system prompt allows the chatbot to answer

- Answer **only** questions about Tony's Art Studio.
- Use only facts that I gave it, never makes up prices or locations.
- Politely says no to anything else.

## My Challenges (2 challenges you completed)

| Challenge | What it does              | Where the code is                            |
| --------- | ------------------------- | -------------------------------------------- |
| A         | Builds product cards w/JS | `showProducts(list)`                         |
| H         | Quick questions           | Event listeners at the bottom of `script.js` |

## What I used:

- HTML
- Tailwind CSS
- JavaScript (`fetch`, `async/await`)
- My proxy-key server on Render + Gemini

## What I learned

How ro keep an API key out of my code using a proxy server.
How to give my chatbot rules, using a system prompt.
