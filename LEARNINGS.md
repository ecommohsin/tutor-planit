# Learnings

One entry per session, newest at the top. Claude reads the latest entry to know where I stopped.

## Template

```
## Session N: <title>  (YYYY-MM-DD)
**Built:**
**3 things I learned:**
1.
2.
3.
**What confused me:**
**Next:**
```

---

## Session 3: The Tutor model + first endpoint  (2026-12-07)
**Built:** The `Tutor` model (`api/Models/Tutor.cs`) with Id, Name, Subject, HourlyRate, Bio and Rating. A `TutorsController` with `GET /api/tutors` returning three hard-coded tutors. Removed the weather template and pointed `api.http` at the tutors endpoint.
**3 things I learned:**
1. A class is a blueprint, properties are the values each object holds, and each property has a type: `int` for whole numbers, `string` for text.
2. An object initializer, `new Tutor { Name = "Ava", Rating = 5 }`, creates an object and sets its values in one line. Unset `int` values default to `0`.
3. `[controller]` becomes the class name without the word `Controller`. `[HttpGet]` with nothing in the brackets answers at the base route, and ASP.NET Core turns the returned list into JSON automatically.
**What confused me:** The square brackets in the route line. C# is case-sensitive, so `name` is not the same as `Name`. A list needs the type inside the angle brackets, as in `List<Tutor>`.
**Next:** Session 4, the real database with EF Core and migrations. Read about EF Core first.

## Session 1: Setup  (DATE)
**Built:** The tools are installed (Git, Node, the .NET 10 SDK and Docker). The project is a Git repo with the three planning files, pushed to a public GitHub repo, `tutor-planit`.
**3 things I learned:**
1. The .NET SDK is the toolkit used to build the platform.
2. The .NET runtime is what runs the finished app. The SDK includes a runtime.
3. `git init` creates a hidden `.git` folder that stores the project's history.
**What confused me:** ___
**Next:** Session 2, Hello, API.

## Session 2: Hello, API  (2026-12-07)
**Built:** An ASP.NET Core Web API running on `http://localhost:5155`, returning JSON from the template endpoint.
**3 things I learned:**
1. `Program.cs` sets up the services the app uses and the request pipeline, then starts the server.
2. Controllers and attributes like `[Route]` and `[HttpGet]` decide which method answers which URL.
3. A 404 means no route matched the URL. Chrome shows that as `ERR_HTTP_RESPONSE_CODE_FAILURE`.
**What confused me:** The route line `[Route("[WeatherForecast]")]` with square brackets, which turned the placeholder into plain text and caused the 404. The HTTPS redirect warning in the terminal.
**Next:** Session 3, the Tutor model and first endpoint.

## Session 0: Planning  (2026-12-06)
**Built:** The plan: BLUEPRINT.md, CLAUDE.md, and this file.
**3 things I learned:**
1. Start a platform as small as possible: v0.1 is a read-only tutor directory.
2. Build one feature through all layers (table → API → page) before the next.
3. CLAUDE.md sets the rules Claude follows in every session.
**What confused me:**
**Next:** Session 1, setup. First design the Tutor fields (BLUEPRINT.md section 5).
