# Tutor Planit — Blueprint

A platform that connects students with tutors. Built step by step to learn
C#, .NET, React, TypeScript and SQL properly.

> Name: `tutor-planit` (local folder: `~/repos/Tutor-Planit`).

---

## 1. The big picture

```
 ┌────────────────────┐   HTTP + JSON   ┌─────────────────────┐   EF Core   ┌──────────────┐
 │  React + TypeScript│ ──────────────▶ │ ASP.NET Core Web API│ ──────────▶ │  PostgreSQL  │
 │  (web/)            │ ◀────────────── │ (api/)  C#          │ ◀────────── │  (Docker)    │
 │  what users see    │                 │  rules + endpoints  │             │  the data    │
 └────────────────────┘                 └─────────────────────┘             └──────────────┘
```

**One sentence for interviews:** "The React frontend calls a C# Web API, which uses
Entity Framework Core to read and write a PostgreSQL database."

## 2. Tech stack

| Layer | Tool | Why |
|---|---|---|
| Frontend | React + TypeScript, built with Vite | Most common frontend combination in job listings |
| Backend | ASP.NET Core Web API on .NET 10 (LTS) | C# for the API; LTS means long-term support |
| ORM | Entity Framework Core | Lets you work with tables as C# classes |
| Database | PostgreSQL 16 in Docker | Official image runs natively on Apple Silicon (SQL Server would not run on this Mac; see decisions log) |
| Version control | Git + GitHub (public repo) | Portfolio project |
| Editor | VS Code + C# Dev Kit extension + Claude Code | |

## 3. Repo layout (target)

```
tutor-planit/
├── api/            ← C# Web API
├── web/            ← React + TypeScript app
├── BLUEPRINT.md    ← this file: the plan
├── CLAUDE.md       ← tutor rules Claude follows
├── LEARNINGS.md    ← your log, one entry per session
└── README.md       ← written at the end, for interviews
```

## 4. Roadmap

Build one feature at a time through all three layers: **table → API → page**.

| Version | Feature | New skills |
|---|---|---|
| **v0.1** | Students browse tutors, filter by subject, view a profile | GET endpoints, one table, React list, TS types |
| v0.2 | Tutors create and edit their profile | Forms, POST/PUT, validation |
| v0.3 | Students send a lesson request | Second table, foreign keys, relationships |
| v0.4 | Tutors accept or decline requests | Status changes, conditional UI |
| v0.5 | Login with Student and Tutor roles | Authentication, protected endpoints |
| v1.0 | Put it online | Deployment, environment config |
| Later | Payments and invoices, reviews, messaging | Your choice |

Only v0.1 is planned in detail. We plan the next version once v0.1 is done.

## 5. Data model for v0.1

```
Tutor
- Id            int       (primary key)
- Name          string
- Subject       string
- ???           ← YOUR DESIGN: add 3–4 fields a student needs to choose a tutor
```

Hint: think about what you would look at before paying for a tutor.

---

## 6. v0.1 sessions

Every session follows the same loop:

1. **Explain**: Claude explains the idea in a few lines
2. **Predict**: you guess what the code needs
3. **Type**: you write it, with hints from Claude (never whole files)
4. **Run**: run it and fix the errors together
5. **Explain back**: answer 2–3 short questions ⏸
6. **Commit**: a verb-first message, plus an entry in `LEARNINGS.md`

⏸ = **pause point**: stop, answer the question, and continue only when it makes sense.

---

### Session 1: Setup

**Goal:** The tools are installed, the repo exists, and these plan files are committed.

Steps:
1. Check what is already installed: `git --version`, `node --version`, `dotnet --version`, `docker --version`
2. Install anything missing (.NET 10 SDK, Node LTS, Docker Desktop)
3. VS Code extensions: **C# Dev Kit**
4. Create the folder `~/repos/Tutor-Planit` and put `BLUEPRINT.md`, `CLAUDE.md` and `LEARNINGS.md` in it
5. `git init`, then make the first commit
6. Create a **public** GitHub repo `tutor-planit` and push

⏸ **Check:** What is the difference between the .NET **SDK** and the .NET **runtime**?
⏸ **Check:** What does `git init` actually create?

**Done when:** the repo is on GitHub with three files.
**Commit:** `Add project blueprint and learning notes`

---

### Session 2: Hello, API

**Goal:** A C# Web API that runs and answers a request.

Steps:
1. `dotnet new webapi` inside `api/`, using controllers
2. Look through the generated files together: `Program.cs`, the `.csproj` file, `Controllers/`
3. Run it with `dotnet run` and call the sample endpoint from the browser or a `.http` file
4. Change something small, run it again, and see the change

⏸ **Check:** What does `Program.cs` do when the app starts?
⏸ **Check:** What is an *endpoint*, in your own words?

**Done when:** you can call an endpoint and see JSON.
**Commit:** `Create ASP.NET Core Web API project`

---

### Session 3: The Tutor model + first endpoint

**Goal:** `GET /api/tutors` returns a list of made-up tutors (no database yet).

Concepts: C# classes and properties, `List<T>`, controllers, attributes like `[HttpGet]`, how C# objects become JSON.

Steps:
1. Create `Models/Tutor.cs` with the fields you designed
2. Create `TutorsController` with one `GET` method
3. Return a hard-coded list of 3–4 tutors

⏸ **Check:** Why is `Tutor` a class? What is a *property*?
⏸ **Check:** Who turns your C# list into JSON?

**Done when:** `/api/tutors` shows your tutors as JSON.
**Commit:** `Add Tutor model and GET tutors endpoint`

---

### Session 4: Real database

**Goal:** The tutors come from PostgreSQL instead of the hard-coded list.

Concepts: Docker containers, connection strings, `DbContext`, migrations, seed data.

Steps:
1. Run PostgreSQL 16 in Docker using the official `postgres` image, with a password and port 5432
2. Add the EF Core packages, including the PostgreSQL provider (Npgsql)
3. Create `AppDbContext` with `DbSet<Tutor>`
4. Create and apply the first migration, and look at the table it creates
5. Seed tutors, and change the controller to read from the database
6. Write one SQL query yourself: `SELECT * FROM "Tutors" WHERE ...` (PostgreSQL needs the double quotes, because EF Core names the table with a capital T)

⏸ **Check:** What is a migration, and why not just create the table by hand?
⏸ **Check:** Where should the connection string live, and why not in the code?

**Done when:** the endpoint returns data from the database.
**Commit:** `Store tutors in PostgreSQL with EF Core`

---

### Session 5: First React page

**Goal:** A web page that lists the tutors from your API.

Concepts: Vite, components, JSX, `useState`, `useEffect`, `fetch`, TypeScript `type`, CORS.

Steps:
1. `npm create vite@latest web` with the React + TypeScript template
2. Write a `Tutor` type in TypeScript that matches your C# class
3. Fetch `/api/tutors` and render a list
4. Hit the CORS error, understand why it happens, and fix it in `Program.cs`

⏸ **Check:** Why does the TypeScript `Tutor` type need to match the C# class?
⏸ **Check:** What does `useEffect` do here, and what if you left it out?

**Done when:** your tutors show up on the page.
**Commit:** `Add React app that lists tutors`

---

### Session 6: Filter by subject

**Goal:** Choose a subject and see only those tutors.

Concepts: query strings (`?subject=Maths`), LINQ `Where`, controlled inputs in React.

⏸ **Check:** Should the filtering happen in React or in the API? What are the trade-offs?

**Commit:** `Filter tutors by subject`

---

### Session 7: Tutor profile page

**Goal:** Click a tutor to open their profile.

Concepts: `GET /api/tutors/{id}`, returning `404 Not Found`, React Router, URL parameters.

⏸ **Check:** What should the API return for a tutor ID that doesn't exist, and why?

**Commit:** `Add tutor profile page`

---

**🎉 v0.1 done:** write a short README and demo it to someone. Then we plan v0.2.

## 7. Decisions log

| Date | Decision | Why |
|---|---|---|
| 2026-12-06 | React + TS / .NET 10 / SQL Server | Matches the PwC stack; in demand |
| 2026-12-06 | Start with a read-only tutor directory | Smallest slice that touches every layer |
| 2026-12-06 | Build one feature through all layers before the next | See results every session; learn how the layers connect |
| 2026-12-06 | Name the project `tutor-planit` | Matches the local folder; lowercase + hyphens for the GitHub URL |
| 2026-12-08 | Switch the database from SQL Server to PostgreSQL 16 | The SQL Server image crashed (segmentation fault) under emulation on Apple Silicon, even with Rosetta-capable settings. PostgreSQL runs natively, and EF Core and SQL work the same way |
