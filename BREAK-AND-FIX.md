# Break and fix: a senior dev walks you through it

One file, everything in one place. Every exercise is hands-on: you change something, then look at what the app does. Each exercise has the same steps:

1. **Predict:** write down what you think will happen before you touch anything.
2. **Prompt:** the exact request to give Claude Code (or nothing, if the exercise only looks).
3. **Look:** what to open in Chrome (`http://localhost:5155/...`) and what to read in the terminal. Write down what you see.
4. **Explain:** why it happened, in two sentences, in your own words.
5. **Fix:** the prompt that repairs it, then look in Chrome again.

**Running the app for every exercise:** start the API in one terminal with `cd api && dotnet run`, and leave it running. When a change is made, stop it with `Ctrl+C` and start it again, so the new code is used.

This replaces `PRACTICE.md` and `PRACTICE-WITH-AI.md`. Do each exercise a few times until it feels easy.

---

## Setup before every exercise

```
git status        # should say "nothing to commit, working tree clean"
```
If it isn't clean, commit or stash first. At the end of every exercise you can always get back with:
```
git restore .
```

**Three prompts you will reuse**
- **Break (tame):** "In `<file>`, change `<one thing>`. Change nothing else. Do not touch other files. Do not fix anything. Show me the diff first."
- **Diagnose (no fixing):** "Here is the error: `<paste>`. Explain the cause in two sentences. Do not change any files."
- **Fix (tame):** "Fix only this cause: `<one sentence>`. Change as few lines as possible. Show me the diff."

**After you break it, always check:** `git diff`. It should match what the exercise says. If more than that changed, undo with `git restore .` and tighten the prompt.

---

## Exercise 1: The missing `api/`

**Question:** The route is `api/[controller]`. Will these three addresses work?

**Predict:** write `200` (works) or `404` (not found) next to each one:
- `http://localhost:5155/tutors`
- `http://localhost:5155/api/tutors`
- `http://localhost:5155/API/Tutors`

**Prompt:** none. Nothing changes in this exercise.

**Look:**
1. Start the API: `cd api && dotnet run`.
2. In Chrome, open each address in its own tab.
3. For `/tutors`, you should see a "404 Not Found" page.
4. For `/api/tutors` and `/API/Tutors`, you should see the list of three tutors as JSON.
5. Compare the JSON with your prediction. Which addresses did you get wrong, if any?

**Explain:** The route is `api/[controller]`, so every URL has to start with `api/`. URLs aren't case-sensitive, so `API/Tutors` still matches. A 404 means no route matched the address.

**Fix:** Nothing is broken. The lesson is to check the route before you check the code.

**Later:** Once the React page is built (Session 5), the same list will show as a page, not just JSON.

---

## Exercise 2: The wrong brackets

**Question:** What happens if the route is `[Route("api/[Tutors]")]`? Will the app still start, and will `/api/tutors` still work?

**Predict:**
- Does the app start without an error? (yes / no)
- What does `http://localhost:5155/api/tutors` show: `200` or `404`?

**Prompt:** `In TutorsController.cs, change only the [Route(...)] line to [Route("api/[Tutors]")]. Change nothing else.`

**Look:**
1. Stop the running API. Press `Ctrl+C` in its terminal, or tell me to stop it.
2. Start it again with `cd api && dotnet run`, and watch the terminal.
3. Refresh `http://localhost:5155/api/tutors` in Chrome.
4. Check the terminal for any red error text. Write down what you see, or say that it's clean.

**Explain:** Only `[controller]` is a real placeholder. `[Tutors]` isn't recognised, so it doesn't become `Tutors`. No route matches the address, so you get a 404. Nothing crashes, which is why this bug is easy to miss.

**Fix:** `Fix only the Route attribute so [controller] is used as the placeholder. Change nothing else.`
Restart the API, refresh the tab, and check that `/api/tutors` returns the list again.

---

## Exercise 3: The missing `MapControllers()`

**Question:** If the controller is perfect but `MapControllers()` is gone, does `/api/tutors` still work?

**Break it:**
- In `Program.cs`, comment out or delete the line `app.MapControllers();`.
- AI prompt: "In `Program.cs`, comment out the line `app.MapControllers();`. Change nothing else."

**What to look for:**
- App starts with no errors. `/api/tutors` returns `404`.
- The controller still exists and compiles.
- Diff: one line in `Program.cs`.

**Diagnose:** Controllers are registered with `AddControllers()`, but `MapControllers()` is what connects their routes to the server. Without it nobody sends requests to the receptionist's desk.
- AI prompt: "`/api/tutors` returns 404 but `TutorsController` looks right. What in `Program.cs` could cause that? Explain in two sentences. Do not change files."

**Fix it:** Put `app.MapControllers();` back, before `app.Run();`.
- AI prompt: "Add `app.MapControllers();` back to `Program.cs` before `app.Run();`. Change nothing else."

---

## Exercise 4: Two endpoints, one address

**Question:** What happens if two methods both use plain `[HttpGet]`?

**Break it:**
- First add a count endpoint properly (the good version):
  ```csharp
  [HttpGet("count")]
  public int GetCount() => 3;
  ```
  Request `/api/tutors/count`. It works. The text in `[HttpGet("...")]` is added to the base route.
- Now break it: change `[HttpGet("count")]` to `[HttpGet]`.
- AI prompt: "In `TutorsController.cs`, change `[HttpGet("count")]` to `[HttpGet]`. Change nothing else."

**What to look for:**
- Requesting `/api/tutors` returns `500` and the terminal shows `AmbiguousMatchException: The request matched multiple endpoints`.
- Diff: one line.

**Diagnose:** Two methods now answer the same URL with the same verb, so ASP.NET Core can't choose.
- AI prompt: "I get AmbiguousMatchException on `/api/tutors`. Explain the cause in two sentences. Do not change files."

**Fix it:** Give one method a different path: `[HttpGet("count")]`.

---

## Exercise 5: Rename the class

**Question:** If you rename `Tutor` to `Teacher` only in the model, what breaks, and when?

**Break it:**
- In `Models/Tutor.cs`, change `public class Tutor` to `public class Teacher`. Run `dotnet build`.
- AI prompt: "In `Models/Tutor.cs` only, rename the class `Tutor` to `Teacher`. Do not update other files. Then run `dotnet build` and show me the errors without fixing them."

**What to look for:**
- Build fails with errors like `CS0246: The type or namespace name 'Tutor' could not be found`.
- The errors point at the controller, not the model.
- It fails at build time, before the app runs.
- Diff: one line.

**Diagnose:** The controller refers to `Tutor` by name. The model no longer has that name. The arrow points controller → model, so a change in the model breaks the controller.
- AI prompt: "Build says `Tutor` could not be found in `TutorsController.cs`. Explain why in two sentences. Do not fix it."

**Fix it:** Best fix is to rename everywhere together with the editor's rename (F2 on the class name). That updates every use automatically.
- AI prompt: "Rename `Teacher` back to `Tutor` in `Models/Tutor.cs` only."

---

## Exercise 6: Rename a property

**Question:** If you rename `Rating` to `Score` in the model, which file complains?

**Break it:**
- In `Tutor.cs`, rename `Rating` to `Score`. Run `dotnet build`.
- AI prompt: "In `Tutor.cs` only, rename the property `Rating` to `Score`. Change nothing else. Run `dotnet build` and show me the errors without fixing them."

**What to look for:**
- `CS0117: 'Tutor' does not contain a definition for 'Rating'`, pointing at the object initializer in the controller.
- Diff: one line.

**Diagnose:** The controller still sets `Rating`. The model has no `Rating`. Same dependency arrow as exercise 5.

**Fix it:** Use rename (F2) on the property so every use updates, or change it back.

---

## Exercise 7: Unset values

**Question:** What are `Rating`, `HourlyRate`, `Subject` and `Bio` on a tutor you only gave a name?

**Break it:**
- In the controller, add `new Tutor { Name = "Test" }` to the list. Request `/api/tutors`.
- AI prompt: "In `TutorsController.cs`, add one more tutor to the list: `new Tutor { Name = "Test" }`. Set nothing else on it."

**What to look for:**
- In the JSON for Test: `"rating": 0`, `"hourlyRate": 0`, `"subject": null`, `"bio": null`.
- Diff: one added line.

**Diagnose:** Unset `int` is `0`. Unset `string` is `null` ("no value at all"). `null` can crash code that expects text.

**Fix it:** In `Tutor.cs`, give the text properties a default:
```csharp
public string Bio { get; set; } = string.Empty;
```
Request again. `bio` is now `""`, real text with nothing in it.
- AI prompt: "In `Tutor.cs`, default `Subject` and `Bio` to `string.Empty`. Change nothing else."

---

## Exercise 8: Lowercase name

**Question:** Is `name` the same as `Name` in C#?

**Break it:**
- In one object initializer, change `Name = "Ava"` to `name = "Ava"`. Run `dotnet build`.
- AI prompt: "In one object initializer in `TutorsController.cs`, change `Name` to `name`. Change nothing else. Build and show me the error without fixing it."

**What to look for:**
- `CS0117: 'Tutor' does not contain a definition for 'name'`.
- Diff: one character.

**Diagnose:** C# is case-sensitive. `name` and `Name` are different words.

**Fix it:** Change it back to `Name`.

---

## Exercise 9: One class, many objects

**Question:** How many classes and how many objects will there be if you add three tutors?

**Do it:**
- Add three tutors to the list with different names, subjects and ratings.
- AI prompt: "Add three tutors to the list in `TutorsController.cs` with different names, subjects and ratings. Do not change the model."

**What to look for:** one `Tutor` class (the cookie cutter), three objects (the cookies). Each object is an instance of `Tutor`.

Nothing to fix. Look at the JSON and point at each instance.

---

## Exercise 10: Move the file

**Question:** If you move `Tutor.cs` from `Models/` to `Controllers/`, will it compile?

**Break it:**
- Move the file in your editor (do not edit it). Run `dotnet build`.
- AI prompt: "Move `Models/Tutor.cs` to `Controllers/`. Do not edit the file. Run `dotnet build` and tell me if it still compiles."

**What to look for:**
- It most likely still compiles. The compiler cares about namespaces, not folders.
- Folders are for people. They keep the project tidy and predictable.
- Diff: a file move, no content change.

**Fix it:** Move it back to `Models/`. A tidy project is part of the job.

---

## Look-only exercises (nothing to break)

**11. Draw your own map.** On paper, write one character per folder: Controllers = Receptionist, Models = Tailor's measuring tape, Program.cs = Restaurant owner, `.gitignore` = Bouncer, and your own for new folders (`Data/`, `Migrations/`).

**12. SDK vs runtime.** Run `dotnet --list-sdks` and `dotnet --list-runtimes`. The SDK builds. The runtime runs. The SDK bundles a runtime.

**13. Read a response.** Send the tutors request from `api.http`. Write down the status code, one header and the body. A request is verb + URL (+ data). A response is status code + data.

---

## Review checklist after each exercise

- Did I predict before I broke it?
- Was the diff the size I expected?
- Can I say the error in my own words?
- Can I explain the cause in two sentences, as if to an interviewer?
- Did I undo or fix it, and is `git status` clean?

**Red flags in an AI diff (undo and tighten the prompt):** more files than expected, lines you didn't ask for, the AI quietly fixing the break, new packages, deleted code.

---

## Quick reference: error → cause

| Symptom | Likely cause |
|---|---|
| 404 on a URL you expect to work | Route doesn't match (wrong text, wrong brackets) or `MapControllers()` missing |
| 500 `AmbiguousMatchException` | Two methods share the same route and verb |
| `CS0246` type not found | A class was renamed or moved and something still uses the old name |
| `CS0117` no definition for `X` | A property was renamed, or has the wrong capital letter |
| JSON shows `null` | An unset `string` with no default |
| JSON shows `0` | An unset `int` |
