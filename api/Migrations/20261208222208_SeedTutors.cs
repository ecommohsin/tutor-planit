using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace api.Migrations
{
    /// <inheritdoc />
    public partial class SeedTutors : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Tutors",
                columns: new[] { "Id", "Bio", "HourlyRate", "Name", "Rating", "Subject" },
                values: new object[,]
                {
                    { 1, "Patient GCSE maths tutor.", 30, "Ava", 5, "Maths" },
                    { 2, "Explains hard ideas with examples.", 40, "Ben", 4, "Physics" },
                    { 3, "Helps with essays and reading.", 25, "Chloe", 4, "English" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Tutors",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "Tutors",
                keyColumn: "Id",
                keyValue: 2);

            migrationBuilder.DeleteData(
                table: "Tutors",
                keyColumn: "Id",
                keyValue: 3);
        }
    }
}
