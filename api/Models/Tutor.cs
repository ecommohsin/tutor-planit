namespace api.Models;

public class Tutor
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Subject { get; set; } = string.Empty;
    public int HourlyRate { get; set; }
    public string Bio { get; set; } = string.Empty;
    public int Rating { get; set; }
}
