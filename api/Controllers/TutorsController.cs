using Microsoft.AspNetCore.Mvc;
using api.Models;

namespace api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TutorsController : ControllerBase
{
    [HttpGet]
    public List<Tutor> GetTutors()
    {
        return new List<Tutor>
        {
            new Tutor { Id = 1, Name = "Ava", Subject = "Maths", HourlyRate = 30, Bio = "Patient GCSE maths tutor.", Rating = 5 },
            new Tutor { Id = 2, Name = "Ben", Subject = "Physics", HourlyRate = 40, Bio = "Explains hard ideas with examples.", Rating = 4 },
            new Tutor { Id = 3, Name = "Chloe", Subject = "English", HourlyRate = 25, Bio = "Helps with essays and reading.", Rating = 4 }
        };
    }
}
