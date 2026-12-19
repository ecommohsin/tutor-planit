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
    public async Task<List<Tutor>> GetTutors(string? subject)
    {
        // Start with the query for the whole table. Nothing runs yet.
        var query = _db.Tutors.AsQueryable();

        // Only add the filter when a subject was given.
        if (!string.IsNullOrWhiteSpace(subject))
        {
            query = query.Where(t => t.Subject == subject);
        }

        // ToListAsync is the moment the SQL runs, with the filter included.
        return await query.ToListAsync();
    }
}
