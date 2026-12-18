// Matches api/Models/Tutor.cs. ASP.NET Core sends JSON keys in camelCase,
// so "HourlyRate" in C# arrives as "hourlyRate" here.
export type Tutor = {
  id: number
  name: string
  subject: string
  hourlyRate: number
  bio: string
  rating: number
}
