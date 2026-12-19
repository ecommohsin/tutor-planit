# Concepts across languages: Tutor Planit

The same ideas, shown in three stacks:

- 🟪 **C#** (what this project uses): ASP.NET Core + EF Core + PostgreSQL
- 🟦 **Python**: FastAPI + SQLAlchemy + Alembic + PostgreSQL
- 🟨 **JavaScript / TypeScript**: NestJS + Prisma + PostgreSQL (with a plain Express example where it helps)

🟩 = what's the same across languages.
🟥 = traps and differences to watch for.

Read the **idea** first. The code is just one way of writing it.

---

## 1. Classes, properties and types

**The idea:** a blueprint for an object, with named values (properties) that each have a type.

🟪 **C#**
```csharp
public class Tutor
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int Rating { get; set; }
}
```

🟦 **Python (Pydantic model)**
```python
from pydantic import BaseModel

class Tutor(BaseModel):
    id: int
    name: str = ""
    rating: int = 0
```

🟨 **TypeScript**
```typescript
export type Tutor = {
  id: number;
  name: string;
  rating: number;
};
```

🟩 **Same:** each has named fields with types. `int` becomes `int` in Python, and `number` in TypeScript. `string` becomes `str` in Python and `string` in TypeScript.

🟥 **Different:**
- C# and Python check types when the code is checked or run. TypeScript checks types at compile time and then removes them, so the running JavaScript has no types at all.
- In plain Python, a class with `id: int` is only a hint. Pydantic is what enforces the types at runtime.
- In TypeScript, `type` describes the shape of an object, but it doesn't create a class.

---

## 2. Creating an object with some values set

**The idea:** make one object and set some of its values in one step.

🟪 **C#** (object initializer)
```csharp
var tutor = new Tutor { Name = "Ava", Rating = 5 };
```

🟦 **Python** (keyword arguments)
```python
tutor = Tutor(name="Ava", rating=5)   # id and the other fields take defaults or are required
```

🟨 **TypeScript** (object literal)
```typescript
const tutor: Tutor = { id: 1, name: "Ava", rating: 5 };   // all fields must be given, because the type says so
```

🟩 **Same:** you name each value you're setting, and the rest fall back to defaults.

🟥 **Different:**
- C# lets you leave a field out and get `0` or `""` automatically.
- Python's Pydantic version does the same, but only for fields that have a default (`= ""` or `= 0`).
- TypeScript's version has no defaults. A missing field is a compile error, unless you mark it optional (`rating?: number`).

---

## 3. Lists

**The idea:** an ordered collection of items of one type.

🟪 **C#**
```csharp
List<Tutor> tutors = new List<Tutor> { tutorA, tutorB };
```

🟦 **Python**
```python
tutors: list[Tutor] = [tutor_a, tutor_b]
```

🟨 **TypeScript**
```typescript
const tutors: Tutor[] = [tutorA, tutorB];
```

🟩 **Same:** a list of one type. `List<T>`, `list[T]` and `T[]` all mean the same idea.

🟥 **Different:** C# `List<T>` and Python `list` can grow and shrink. A TypeScript array can too. In all three, the list holds references to the objects, not copies.

---

## 4. Null, None and undefined (missing values)

**The idea:** a way to say "no value here".

🟪 **C#**
```csharp
string? bio = null;     // the ? says this string is allowed to be null
```

🟦 **Python**
```python
bio: str | None = None
```

🟨 **TypeScript**
```typescript
let bio: string | null = null;     // null is set on purpose
let rating: number | undefined;     // undefined means "never set"
```

🟩 **Same:** each language has a "no value" marker, and you can mark a field as allowed to be empty.

🟥 **Different:**
- C# has `null` only.
- Python has `None`.
- JavaScript has two: `null` (set on purpose) and `undefined` (never set). That's a common source of bugs.
- Our project uses `= string.Empty` for text, which avoids `null` entirely. The Python equivalent is `bio: str = ""`.

---

## 5. HTTP endpoints and routes

**The idea:** a URL and a method (GET, POST...) are matched to one function. The URL is the **route**.

🟪 **C#** (controller attributes)
```csharp
[ApiController]
[Route("api/[controller]")]
public class TutorsController : ControllerBase
{
    [HttpGet]
    public async Task<List<Tutor>> GetTutors() { ... }
}
```

🟦 **Python** (FastAPI router)
```python
from fastapi import APIRouter

router = APIRouter(prefix="/api/tutors")

@router.get("")
def get_tutors() -> list[Tutor]:
    ...
```

🟨 **TypeScript** (NestJS controller)
```typescript
@Controller('api/tutors')
export class TutorsController {
  @Get()
  getTutors(): Promise<Tutor[]> { ... }
}
```

🟩 **Same mapping:**

| Idea | C# | Python (FastAPI) | TypeScript (NestJS) |
|---|---|---|---|
| The base path | `[Route("api/[controller]")]` | `prefix="/api/tutors"` | `@Controller('api/tutors')` |
| This method answers GET | `[HttpGet]` | `@router.get(...)` | `@Get()` |

🟥 **Different:**
- In C#, `[controller]` fills in the class name. In Python and TypeScript you type the path yourself. Nothing fills it in for you.
- Python's `@router.get` uses a **decorator**: a line above the function that wraps it. C# uses an **attribute**, and TypeScript uses a **decorator** too. They look alike but work differently under the hood.
- The Express version (plain JavaScript, no framework rules) looks like this:
```javascript
app.get('/api/tutors', async (req, res) => { ... });   // the route is written inline, with no class
```

---

## 6. Returning JSON

**The idea:** the function returns data, and the framework turns it into JSON for the browser.

🟪 **C#**: returns a `List<Tutor>`. ASP.NET Core converts it to JSON automatically. The property names come out camelCase: `hourlyRate`.

🟦 **Python**: returns `list[Tutor]`. FastAPI converts it using Pydantic. By default the names stay as you wrote them, so `hourly_rate` stays `hourly_rate`, unless you set an alias.

🟨 **TypeScript**: returns the array. Express calls `res.json(...)` for you. The JSON uses exactly the property names in your object.

🟩 **Same:** the framework serialises (converts) objects to JSON. You don't write the JSON yourself.

🟥 **Different:** the naming convention is a choice, not a law. C# defaults to camelCase in JSON. Python keeps snake_case unless you change it. Always check the actual JSON in Chrome, as we did with `/api/tutors`.

---

## 7. Dependency injection (getting the database handed to you)

**The idea:** the class says what it needs, and the framework supplies it. The class never builds it.

🟪 **C#**
```csharp
// Program.cs (register the recipe)
builder.Services.AddDbContext<AppDbContext>(options => options.UseNpgsql(...));

// TutorsController.cs (ask for it)
public TutorsController(AppDbContext db) { _db = db; }
```

🟦 **Python (FastAPI)**
```python
def get_db():                      # the recipe
    db = SessionLocal()
    try:
        yield db                   # handed to the endpoint
    finally:
        db.close()                 # cleaned up after the request

@router.get("")
def get_tutors(db: Session = Depends(get_db)):   # ask for it
    return db.query(TutorRow).all()
```

🟨 **TypeScript (NestJS)**
```typescript
// tutors.controller.ts (ask for it)
@Controller('api/tutors')
export class TutorsController {
  constructor(private readonly db: PrismaService) {}   // NestJS supplies this

  @Get()
  getTutors() { return this.db.tutor.findMany(); }
}
```

🟩 **Same idea:** the function or constructor asks for what it needs by type or name. The framework finds it and passes it in. `Depends(get_db)` in Python is the same job as the constructor parameter in C#.

🟥 **Different:**
- FastAPI's `Depends` runs the `get_db` function once for each request. The `yield` makes it a "give, then clean up" pattern.
- Plain Express has **no** dependency injection. Most Express apps import a shared database client at the top of the file instead:
```javascript
const prisma = new PrismaClient();                 // one shared client for the whole app
app.get('/api/tutors', async (req, res) => {
  res.json(await prisma.tutor.findMany());
});
```
That's the "shared" pattern from the `static` discussion. It's safe with Prisma because Prisma manages a pool of connections, but it's a different design from one `DbContext` per request.

---

## 8. Database context and table access

**The idea:** one object that holds the connection and knows which tables exist.

🟪 **C#** (EF Core)
```csharp
public class AppDbContext : DbContext
{
    public DbSet<Tutor> Tutors { get; set; }
}
```

🟦 **Python** (SQLAlchemy)
```python
class TutorRow(Base):
    __tablename__ = "Tutors"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]
    rating: Mapped[int]
```
Then `db.query(TutorRow)` plays the role of `_db.Tutors`.

🟨 **TypeScript** (Prisma: the schema file, not a class)
```prisma
model Tutor {
  id     Int    @id @default(autoincrement())
  name   String
  rating Int    @default(0)
}
```
Then `prisma.tutor` plays the role of `_db.Tutors`.

🟩 **Same:** each table is described once, and one object gives you access to all of them.

🟥 **Different:**
- In EF Core and SQLAlchemy, the table is described in C# or Python code.
- In Prisma, it's described in its own schema language, in a `.prisma` file. Prisma then generates the TypeScript client from it.

---

## 9. Queries and async

**The idea:** ask the database for rows, and wait for the answer without freezing the server.

🟪 **C#**
```csharp
return await _db.Tutors.ToListAsync();
```

🟦 **Python** (synchronous version, simplest to read)
```python
return db.query(TutorRow).all()
```
The async version uses `async def`, `await`, and an async driver. It's the same idea as C#'s `async` and `await`.

🟨 **TypeScript**
```typescript
return this.db.tutor.findMany();   // returns a Promise, so the caller must await it
```

🟩 **Same:** asking for data returns "a promise of the answer", and `await` pauses that one function until it's ready.

🟥 **Different:**
- In C#, `async` and `await` are the same in every method that uses them.
- In Python, a plain `def` function can't `await`. You have to write `async def` and use an async-capable driver.
- In JavaScript, the `await` keyword only works inside an `async` function, and forgetting it returns a Promise instead of the data. That's a common bug.

---

## 10. Migrations (changing the table safely)

**The idea:** the table's structure is saved as numbered steps, so every copy of the database can be brought up to date the same way.

🟪 **C#** (EF Core)
```
dotnet ef migrations add InitialCreate
dotnet ef database update
```

🟦 **Python** (Alembic, usually built on SQLAlchemy)
```
alembic revision --autogenerate -m "create tutors"
alembic upgrade head
```

🟨 **TypeScript** (Prisma)
```
npx prisma migrate dev --name init
```

🟩 **Same:** you change the model, generate a migration file, and apply it. Each migration can be run and reversed.

🟥 **Different:**
- EF Core and Alembic compare your model with the last migration, and write the change for you.
- Prisma does the same from your `.prisma` schema, and it creates a migration history table, as EF Core does with `__EFMigrationsHistory`.

---

## 11. Connection strings and secrets

**The idea:** the address and password of the database stay out of the code and Git.

🟪 **C#**: user secrets on your Mac, read with `GetConnectionString("Tutors")`.

🟦 **Python**: a `.env` file, read with `os.environ`. Add `.env` to `.gitignore`.
```
# .env (never commit this file)
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/tutorplanit
```
```python
import os
database_url = os.environ["DATABASE_URL"]
```

🟨 **TypeScript**: a `.env` file, read with `process.env`. Prisma reads `DATABASE_URL` from `.env` by default.
```typescript
const url = process.env.DATABASE_URL;
```

🟩 **Same:** the value comes from configuration, not the code, so each machine can have its own database.

🟥 **Different:** C# user secrets are stored outside the project folder. A `.env` file lives in the project folder, so it must be in `.gitignore` or it can leak to GitHub.

---

## 12. Static (shared) state and the trap

**The idea:** a value that's created once and shared by every request.

🟪 **C#**: `static` field. Shared by every request, which is a bug for `DbContext` (we saw this).

🟦 **Python**: a module-level variable, such as `db = SessionLocal()` at the top of a file. Every request shares it, so it has the same risk.

🟨 **TypeScript**: a module-level `const prisma = new PrismaClient()`. This one is fine, because Prisma's client is built to be shared, and it manages connections safely.

🟩 **Same rule:** whether a shared object is safe depends on whether it's designed to be shared. Check the library's guidance before you share anything.

🟥 **Different:** sharing isn't always wrong. The question is always "is this object safe to use from many requests at once?"

---

## 13. Where the pieces fit (the same chain in every language)

🟩 **Browser → route → function or controller → data access → database → rows → objects → JSON → browser**

| Step | C# | Python | TypeScript |
|---|---|---|---|
| Route | `[HttpGet]` | `@router.get` | `@Get()` |
| Data access | `AppDbContext` | `Session` + `TutorRow` | `PrismaService` / `prisma` |
| Schema | `Tutor` class, migrations | `TutorRow` class, Alembic | `schema.prisma`, Prisma migrate |
| Setup | `Program.cs` | `main.py` | `app.module.ts` or `main.ts` |
| Secrets | user secrets | `.env` | `.env` |

---

## Check yourself

1. Which Python decorator plays the same role as C#'s `[HttpGet]`?
2. What does `Depends(get_db)` do in FastAPI?
3. Why is a plain JavaScript `await` mistake a common bug?
4. Why can a module-level Prisma client be shared, but a module-level database session usually shouldn't?
5. Where does a Prisma table definition live, if it isn't a class?
