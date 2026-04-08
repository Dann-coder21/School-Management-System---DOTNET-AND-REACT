using SchoolManagementSystem.Data;
using Microsoft.EntityFrameworkCore;
using SchoolManagementSystem.Models;


namespace SchoolManagementSystem.Services;

public class StudentService : IStudentService
{
    private readonly SchoolContext _context;
    private readonly IGreetingService _greetingService;

    public StudentService(SchoolContext context, IGreetingService greetingService)
    {
        _context = context;
        _greetingService = greetingService;
    }
    public async Task<List<Student>> GetAllAsync()
{
    return await _context.Students.ToListAsync();
}

public async Task<Student> CreateAsync(Student student)
{
    _context.Students.Add(student);

    string message = _greetingService.GenerateWelcomeMessage(student.Name);
    Console.WriteLine("\n==== NEW NOTIFICATION ====");
    Console.WriteLine(message);

    await _context.SaveChangesAsync();

    return student;
}

public async Task<Student?> UpdateAsync(int id, Student updatedStudent)
{
    var student = await _context.Students.FindAsync(id);

    if (student == null)
    {
        return null;
    }

    student.Name = updatedStudent.Name;
    student.Grade = updatedStudent.Grade;
    student.IsActive = updatedStudent.IsActive;

    await _context.SaveChangesAsync();

    return student;
}

public async Task<Student?> DeleteAsync(int id)
{
    var student = await _context.Students.FindAsync(id);

    if (student == null)
    {
        return null;
    }

    _context.Students.Remove(student);
    await _context.SaveChangesAsync();

    return student;
}


}
