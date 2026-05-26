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

**3. What is the difference between `req.body`, `req.params`, and `req.query`? Give a real example from your API for each one.**

*Your answer:*
req.body (The Package): This is the actual hidden data payload you send to the server, usually when creating or updating.

Example: In our POST route, req.body holds the { "name": "Keyboard", "price": 49.99 } data we sent.

req.params (The Specific ID): This is part of the URL path used to point to one specific item.

Example: In GET /products/1716886435000, the number at the end is a parameter (req.params.id), telling the server exactly which product to find.

req.query (The Filter): These are optional extras attached to the end of a URL after a question mark ? to sort or filter data.

Example: In GET /products?sort=price, sort=price is the query (req.query.sort).
---

**4. What are HTTP status codes? List every status code you used in your API and explain why you chose it for that situation.**

*Your answer:*
Status codes are quick summary badges the server sends back so the client knows immediately if the request succeeded or failed.

200 (OK): Used for standard successes, like when successfully getting all products, fetching a single product, updating, or deleting.

201 (Created): Used specifically in our POST route to confirm a new product was successfully made.

400 (Bad Request): Used in our validation middleware. If the user forgets to include a price, the server says, "I can't do this, you gave me bad data."

404 (Not Found): Used when the user tries to GET, PATCH, or DELETE an ID that doesn't exist in our array.

500 (Internal Server Error): Placed in the final error handler just in case our server code crashes completely.
---

**5. What is middleware? Describe what it does in your own words and give one example from your code.**

*Your answer:*
Middleware is like a checkpoint or a bouncer at a club. Before a request is allowed to reach its final destination (like the route to fetch products), it has to pass through the middleware. The middleware can inspect the request, change it, or even reject it.

Example: In our code, we wrote a requestLogger. Every single time a request comes in, this "bouncer" stops it for a split second, prints the time and the URL to the terminal, and then says next() to let it pass through to the actual route.
---

**6. Why does the order of middleware matter in Express? What could go wrong if it were in the wrong order?**

*Your answer:*
Express reads code from top to bottom, like a book. A request goes through the middleware in the exact order it is written.

If you put the error-handling middleware at the very top of your file, it would do absolutely nothing because no errors have had the chance to happen yet. Similarly, if you put express.json() after your routes, your routes would try to read the data before the translator had a chance to convert it, causing a crash.
---

**7. Walk through what happens on the server, step by step, when a POST request is sent to `/products`.**

*Your answer:*
1) Incoming Request: The server receives the POST request.

2) Middlewares: It passes through express.json() (translating the data) and the custom logger (printing the time to the terminal).

3) Validation: It hits the validateProduct middleware. The server checks to make sure the product has a valid name and a positive price. If it looks good, it calls next().

4) Route Handler: It enters the router.post('/') block.

5) Model Logic: It sends the data to Product.create(), which generates a unique ID, applies the default quantity of 1, and pushes the new product into the in-memory array.

6) Response: The server sends back a 201 Created status code along with the JSON object of the newly created product.
---

**8. What is CRUD? Map each operation to the HTTP method and route you used in your API.**

*Your answer:*
CRUD is an acronym for the 4 basic things you can do with data: Create, Read, Update, Delete.

Create: POST /products

Read: GET /products (for all) and GET /products/:id (for just one)

Update: PATCH /products/:id

Delete: DELETE /products/:id
---

**9. How does your API respond when something goes wrong — for example, when a product with a given ID does not exist?**

*Your answer:*s
Our API is programmed to handle this gracefully rather than crashing. If someone asks for a product ID that doesn't exist, the route logic (Product.findById or similar) returns undefined or null. Our if statement catches this, stops processing, and responds with a 404 Not Found status code and a clear error message: { "error": "Product with ID [id] not found." }
---

**10. What was the hardest part of building this API and what did you do to get past it?**

*Your answer:*
Coding this whole API. I got an error for "npm run dev" many times to run and test my API.