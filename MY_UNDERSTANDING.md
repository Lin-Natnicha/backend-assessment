# My Understanding

## Submission Links

**Loom Video (must be set to public — anyone with the link):**
[paste your Loom video URL here]
I'm sorry that I can't solve my API running/testing error yet and understand everything, to take a video in time.

---

## Questions

Answer each question in your own words. There are no trick questions.

The goal is not a perfect answer — it is an honest one. Write as if you are explaining to a friend who has never used Express. Completing this will prepare you for your video walkthrough.

Do not copy from documentation, your code comments, or AI output. If you are unsure about something, write what you do understand and note where the gap is.

---

**1. What does each HTTP method in your API mean — GET, POST, PUT or PATCH, and DELETE? Why do we use different methods instead of just using POST for everything?**

*Your answer:*
HTTP methods are like verbs for an action.

GET: Means "Read" or "Give me data."

POST: Means "Create something new."

PUT or PATCH: Means "Update or change something that already exists."

DELETE: Means "Destroy or remove something."

We use different methods instead of just POSTing everything so that our API is organized and predictable. If a developer sees a DELETE request, they immediately know something is being removed without having to read the payload.
---

**2. What is `express.json()` and what would happen if you left it out?**

*Your answer:*
express.json() is a translator. When you send data (like a new product) from your REST Client to the server, it arrives as a raw text format called JSON.

express.json() automatically catches that raw text and translates it into a standard JavaScript object so your code can read it. If you left it out, your server wouldn't understand the incoming data, and req.body would just show up as undefined, causing your app to break when you try to add or update a product.
---

**3. Wh