using Microsoft.EntityFrameworkCore;
using api.Models;

namespace api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Tutor> Tutors { get; set; }

    // Seed data: rows EF Core inserts when the migration runs.
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Tutor>().HasData(
            new Tutor { Id = 1, Name = "Ava", Subject = "Maths", HourlyRate = 30, Bio = "Patient GCSE maths tutor.", Rating = 5 },
            new Tutor { Id = 2, Name = "Ben", Subject = "Physics", HourlyRate = 40, Bio = "Explains hard ideas with examples.", Rating = 4 },
            new Tutor { Id = 3, Name = "Chloe", Subject = "English", HourlyRate = 25, Bio = "Helps with essays and reading.", Rating = 4 }
        );
    }
}
