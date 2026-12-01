# Build in Public: A Grounded AI Portfolio Chat

I made Hamid's portfolio chat more than a chat-shaped interface. One real
engineering decision was to give it a **bounded project-search tool**.
The Next.js `/api/chat` route streams a Google Gemini response, but a tool
named `searchPortfolioProjects` can search only a static set of two curated
records: MedNoviAI patient-side work and FocusBoard. The tool has a 2–100
character query, a limit from 1–5, and no arbitrary internet or database
access. It also leaves the API key on the server.

That decision matters because the chat is meant to answer portfolio
questions without inventing roles or metrics. The route also caps request
bytes, message count, individual message length, conversation text, and
generated output. The chat UI reflects those limits and keeps conversation
state in the browser.

There is still a genuine limitation: the request caps do not provide
distributed or per-IP rate limiting. A public deployment could still receive
repeated provider calls, and live chat availability and cost depend on
Google/Gemini account configuration and service status. A mocked Playwright
test proves the UI flow, not a live provider response.

The most useful next evidence would be a real, credentialed chat test plus
provider-failure testing and a deployed rate-limit strategy. The current
implementation is explicit about those boundaries instead of presenting an
assistant as universally reliable.
