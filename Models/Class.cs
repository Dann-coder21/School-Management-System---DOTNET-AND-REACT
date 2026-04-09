namespace SchoolManagementSystem.Models
{
  public class Class
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Section { get; set; }
    public int Capacity { get; set; }
    public int? ClassTeacherId { get; set; }
    public string AcademicYear { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.Now;
}

}