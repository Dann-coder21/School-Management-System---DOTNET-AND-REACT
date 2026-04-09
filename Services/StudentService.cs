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

    string message = _greetingService.GenerateWelcomeMessage(student.FirstName);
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

    // Mapping new fields
    student.AdmissionNumber = updatedStudent.AdmissionNumber;
    student.FirstName = updatedStudent.FirstName;
    student.LastName = updatedStudent.LastName;
    student.Gender = updatedStudent.Gender;
    student.DateOfBirth = updatedStudent.DateOfBirth;
    student.ClassId = updatedStudent.ClassId;
    student.AdmissionDate = updatedStudent.AdmissionDate;
    student.ParentName = updatedStudent.ParentName;
    student.ParentPhone = updatedStudent.ParentPhone;
    student.Address = updatedStudent.Address;
    student.PreviousSchool = updatedStudent.PreviousSchool;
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
