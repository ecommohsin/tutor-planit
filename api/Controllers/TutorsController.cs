using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using api.Data;
using api.Models;

namespace api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TutorsController : ControllerBase
{
    private readonly AppDbContext _db;

    public TutorsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<List<Tutor>> GetTutors()
    {
        return await _db.Tutors.ToListAsync();
    }
}
