# Concepts: Tutor Planit study guide

A running glossary of what we've learned, with quiz questions.
Built from the sessions in `LEARNINGS.md`. Add to it after each session.

**To use it with voice or a new chat:** paste this whole file and say:
"Quiz me on the sections I choose. Ask one question at a time, wait for my answer, then tell me what I got right and what to fix."

---

## How to read this file
- **Concept** = the plain-English idea.
- **Why it matters** = why we need it in this project.
- **Quiz** = questions to answer out loud or in writing. Answers are at the bottom of each section.

---

## 1. The big picture

**Concept:** A web app has three layers. React (the page the user sees) asks the C# API for data. The API asks the database. The database stores the data.

**Why it matters:** Every feature we build touches all three. We build one feature through all three layers before starting the next.

**Quiz**
1. Name the three layers, in order from the user's screen to the data.
2. Why do we build one feature all the way through before starting another?

**Answers:** 1. React → C# API → PostgreSQL. 2. You see working results each session and learn how the layers connect.

---

## 2. Setup tools

**SDK vs runtime (.NET):** The **SDK** is the toolkit you use to build an app. The **runtime** is what runs the finished app. The SDK includes a runtime.

**`git init`:** Creates a hidden `.git` folder that stores the project's history. Once the project is tracked, you can commit changes and push them to GitHub.

**Quiz**
1. Which one do you need to build the app: the SDK or the runtime?
2. What is inside the `.git` folder?

**Answers:** 1. SDK. 2. The project's history of commits.

---

## 3. HTTP, endpoints and JSON

**Concept:** A browser sends an HTTP request to a URL, such as `GET http://localhost:5155/api/tutors`. The server sends back a response. An **endpoint** is one URL the server answers to, with one method that runs for it.

**JSON:** A text format for data, made of key-value pairs. ASP.NET Core turns your C# objects and lists into JSON automatically.

**Status codes:** `200` means success. `404` means no route matched the URL.

**Quiz**
1. What does a 404 mean?
2. Who turns the C# list into JSON?

**Answers:** 1. No route matched the URL. 2. ASP.NET Core, using its built-in JSON converter.

---

## 4. Program.cs and the request pipeline

**Concept:** `Program.cs` runs first. It sets up the services the app needs (such as controllers), then the request pipeline (the steps each request passes through), then starts the server.

**Why it matters:** `app.MapControllers()` connects your controller routes to the server. Without it, every URL returns 404.

**Quiz**
1. What does `app.MapControllers()` do?
2. What is the first thing `Program.cs` does when the app starts?

**Answers:** 1. Connects the controller routes so requests reach them. 2. Creates the app builder and registers services.

---

## 5. Controllers and routes

**Controller:** A C# class that handles web requests. Its name ends in `Controller`.

**`[Route("[controller]")]`:** The `[controller]` placeholder becomes the class name without the word `Controller`. So `TutorsController` becomes `Tutors`.

**`[Route("api/[controller]")]`:** Adds `api/` in front, so the base URL is `/api/Tutors`.

**`[HttpGet]`:** Marks a method that answers a GET request. With nothing in the brackets, it answers at the base route.

**Common mistake:** Square brackets around plain text, such as `[Route("[WeatherForecast]")]`. Only `[controller]` is a placeholder. Other text in brackets is treated as plain text, and the URL won't match.

**Quiz**
1. For `[Route("api/[controller]")]` on `TutorsController`, what is the full URL of the list?
2. Why did `[Route("[WeatherForecast]")]` cause a 404?

**Answers:** 1. `/api/Tutors` (URLs are not case-sensitive). 2. The brackets were treated as plain text, so the URL never matched the route.

---

## 6. Classes, properties and types

**Class:** A blueprint for an object. You reuse one class to make many objects, such as many `Tutor`s.

**Property:** A value an object holds, like `Name` or `Rating`. Written as `public int Id { get; set; }`.

**Types we use:**
- `int`: whole numbers (`Id`, `HourlyRate`, `Rating`)
- `string`: text (`Name`, `Subject`, `Bio`)
- `List<Tutor>`: a list that can only hold `Tutor` objects

**Default values:** An unset `int` is `0`. An unset `string` is `null` unless we give it a value, like `= string.Empty`.

**Object initializer:** A short way to create an object and set its properties in one line:
`new Tutor { Name = "Ava", Rating = 5 }`

**C# is case-sensitive:** `name` and `Name` are different.

**Quiz**
1. What is the difference between a class and an object?
2. What is the default value of an `int` you never set?
3. Write, in words, what `new Tutor { Name = "Ava", Rating = 5 }` does.

**Answers:** 1. A class is the blueprint, and an object is one thing made from it. 2. `0`. 3. Creates one tutor and sets its name to Ava and rating to 5.

---

## 7. Folders and architecture

**Folders:** `Models/` holds data shapes. `Controllers/` holds request handlers. `Program.cs` holds setup.

**Dependency direction:** Controllers use models. Models don't know about controllers. This keeps each part independent.

**Clean up as you go:** Delete template code when you no longer need it.

**Quiz**
1. Which folder holds `Tutor.cs`, and why there?
2. Which way do dependencies point: controllers use models, or models use controllers?

**Answers:** 1. `Models/`, because it describes the data. 2. Controllers use models.

---

## 8. Docker, containers and images

**Container:** A program packed with everything it needs, running in isolation from the rest of your computer.

**Image:** The sealed package. A container is a running copy of an image.

**Why we use one for the database:** The database stays separate from your Mac. If it breaks, you delete the container and start a new one.

**Virtual machine (VM):** A computer inside your computer. Containers on a Mac run inside a small Linux VM, because containers need Linux.

**VMM:** The software that runs that VM. Our setting is `docker-vmm` or Apple Virtualization framework.

**Port mapping (`-p 5432:5432`):** The left number is the port on your Mac. The right number is the port inside the container.

**Quiz**
1. What is the difference between an image and a container?
2. In `-p 5432:5432`, which number is the port on your Mac?

**Answers:** 1. An image is the package. A container is a running copy. 2. The left number.

---

## 9. Emulation, Rosetta and why we switched databases

**Apple Silicon vs Intel:** Newer Macs use Apple's own chips (arm64). Older Macs use Intel chips (x86_64). Programs built for Intel don't run directly on Apple Silicon.

**Emulation:** Running a program built for another chip by translating it. Rosetta is Apple's translator. `qemu` is a slower software translator.

**What happened:** The SQL Server image is built for Intel. It crashed with a segmentation fault under emulation, even after we turned on Docker's Virtualization framework. Docker kept using `qemu`, not Rosetta.

**The decision:** We switched to PostgreSQL. Its official image runs natively on Apple Silicon. The decision is in `BLUEPRINT.md`'s decisions log.

**Lesson:** When a container crashes, check the logs and exit code (`139` means a segmentation fault) before blaming the password or your code.

**Quiz**
1. Why did SQL Server crash on this Mac?
2. What does exit code `139` mean?
3. Why did we switch to PostgreSQL?

**Answers:** 1. It's an Intel image, and Docker's emulation couldn't run it. 2. Segmentation fault: the program crashed by accessing memory it wasn't allowed to use. 3. PostgreSQL runs natively on Apple Silicon.

---

## 10. Connection strings and ports

**Connection string:** The address and login your app uses to reach the database. It includes the server host, the port, the database name and the username and password.

**Port:** The door a program listens on. Like a phone number: both sides must agree on it.

**Why not put it in code:** Anyone with the code can see the password. Keep it in config files that are not pushed to GitHub.

**Quiz**
1. What four things does a connection string usually include?
2. Why shouldn't the password be written into the C# code?

**Answers:** 1. Host, port, database name, and username and password. 2. The code is in Git and may be shared, so anyone can see it.

---

## 11. SQL, EF Core and migrations

**SQL:** The language for reading and writing data in a relational database. Tables have columns and rows. Example: `SELECT * FROM "Tutors" WHERE "Subject" = 'Maths'`.

**EF Core (Entity Framework Core):** A C# library that sits between your code and the database. It writes the SQL for you, sends it over the connection, and turns the rows back into C# objects.

**DbContext:** The C# class that connects to the database. It has a `DbSet<Tutor>` for each table.

**Migration:** A file generated from your C# classes that describes the table. Applying it creates the table. You don't write it by hand, but you can read it.

**Chain:** `Tutor.cs` → migration (generated C#) → EF Core → SQL → PostgreSQL table.

**Quiz**
1. Who writes the SQL: EF Core or PostgreSQL?
2. What does applying a migration do?
3. What is the role of `DbContext`?

**Answers:** 1. EF Core writes it, and PostgreSQL runs it. 2. Creates or updates the table in the database. 3. Connects to the database and holds a `DbSet` for each table.

---

## 12. Why ORMs were a big change

**Before:** You wrote SQL as text in your code and copied rows into objects by hand. Problems: typos only showed up at runtime, user input could inject SQL, and mapping code was repeated.

**After (ORMs, such as Entity Framework):** You write queries in C#. The compiler checks them, values are sent safely, rows become objects automatically, and migrations track schema changes in version control.

**Trade-off:** ORMs can write slow SQL. You still need to understand SQL to fix that.

**Quiz**
1. What is SQL injection, and how does an ORM help?
2. Name one benefit of writing queries in C# instead of SQL strings.

**Answers:** 1. Attacker text inside an SQL string runs as SQL. ORMs send values separately, so they aren't run as SQL. 2. The compiler checks them for typos.

---

## 13. Interview questions

Answer each one out loud in your own words first, then check the key points. Don't memorize the key points word for word.

### About the project
**Q: What did you build, and why?**
- A tutor directory where students browse and filter tutors.
- A learning project that builds one feature through all three layers at a time.

**Q: How do the parts fit together?**
- React calls a C# API over HTTP and JSON. The API uses EF Core to read and write a PostgreSQL database.

### C#
**Q: How did you use C# in this project?**
- A `Tutor` model class with properties for each field.
- A controller that handles `GET /api/tutors` and returns a list.
- Object initializers to create the tutors.

**Q: What does a controller do?**
- Receives an HTTP request, runs a method, and returns the result. ASP.NET Core converts the result to JSON.

**Q: Why is `Tutor` a class?**
- It's a blueprint. Many tutor objects can be made from it, each with its own values.

**Q: What is `string.Empty` for?**
- It gives a text property a default value instead of `null`, so it can't crash code that expects text.

### ASP.NET Core
**Q: How does a URL reach the right method?**
- Routing: `[Route]` sets the base path, `[controller]` fills in the class name, and `[HttpGet]` picks the method.

**Q: What does `Program.cs` do?**
- Registers services, sets up the request pipeline, and starts the server.

### SQL and EF Core
**Q: What did you use SQL for?**
- Storing tutors in a PostgreSQL table. Session 4 covers the tables and queries.

**Q: What did you do with tables?**
- Create the table from a migration.
- Read rows with a `SELECT ... WHERE` query.
- Seed sample data into the table.

**Q: What is EF Core, and why use it?**
- A library that writes the SQL for you and turns rows into C# objects. It lets the compiler check queries and blocks SQL injection.

**Q: What is a migration?**
- A generated file that describes the table. Applying it creates the table, and migrations track changes over time.

**Q: What is a `DbContext`?**
- The C# class that connects to the database and holds a `DbSet` for each table.

### Tools and decisions
**Q: Why use Docker for the database?**
- It keeps the database separate from the computer and is easy to reset.

**Q: Why did you switch from SQL Server to PostgreSQL?**
- The SQL Server image crashed under emulation on Apple Silicon. PostgreSQL runs natively. Mention this as a debugging story, not a failure.

**Q: How did you use Git?**
- One commit per logical change, with verb-first messages. Pushed to GitHub, so the history shows the progress.

### Problem-solving
**Q: Tell me about a bug you fixed.**
- The route with square brackets: `[Route("[WeatherForecast]")]` gave a 404 because the brackets were plain text. I found it by reading the URL and the route together.
- The SQL Server crash: I checked the logs and exit code before blaming the password. Exit code `139` pointed to the emulation layer.

**Q: What would you change next?**
- Use DTOs so internal fields don't leak into the API.
- Add a service layer between the controller and the database as the project grows.
- Add tests and authentication (v0.5).

## Progress

| Session | Covered sections |
|---|---|
| 0: Planning | 1 |
| 1: Setup | 2 |
| 2: Hello, API | 3, 4, 5 |
| 3: Tutor model + endpoint | 6, 7 |
| 4: Real database | 8, 9, 10, 11, 12 (in progress) |
| Ongoing | 13 (interview questions): add answers as each session finishes |
