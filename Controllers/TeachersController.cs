using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SchoolManagementSystem.Data;
using SchoolManagementSystem.Services;
using Microsoft.AspNetCore.Authorization;

namespace SchoolManagementSystem.Controllers;


[Authorize]
[ApiController]
[Route("api/[controller]")] // This makes the URL: /api/students
public class TeachersController : ControllerBase
{
    private readonly SchoolContext _context;
    private readonly IGreetingService _greetingService;

    // This is Dependency Injection! 
    // When .NET creates this controller, it automatically passes in the SchoolContext.
    public TeachersController(SchoolContext context, IGreetingService greetingService)
    {
        _context = context;
        _greetingService = greetingService;
    }

    [HttpGet]
    public async Task<IActionResult> GetTeachers()
    {
        // We use Entity Framework to reach into the database and get all students
        // ToListAsync() executes the SQL query in the background!
        var teachers = await _context.Teachers.ToListAsync();

        return Ok(teachers);
    }

        [HttpPost]
    public async Task<IActionResult> CreateTeacher([FromBody] SchoolManagementSystem.Models.Teacher teacher)
    {
        // 1. Add the new student to our database context
        _context.Teachers.Add(teacher);

       

        
        // 2. Actually save the changes down to the PostgreSQL database
        await _context.SaveChangesAsync();

        // 3. Return a success message with the newly created student (it will now have an ID!)
        return Ok(teacher);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTeacher(int id)
    {
        // 1. Find the student by ID
        var teacher = await _context.Teachers.FindAsync(id);

        // 2. If not found, return 404
        if (teacher == null)
        {
            return NotFound();
        }

        // 3. Remove the student
        _context.Teachers.Remove(teacher);

        // 4. Save changes
        await _context.SaveChangesAsync();

        return Ok(teacher);
    }
[HttpPut("{id}")]
public async Task<IActionResult> UpdateTeacher(int id, [FromBody] SchoolManagementSystem.Models.Teacher updatedTeacher)
{
    // 1. Find the student by ID
    var teacher = await _context.Teachers.FindAsync(id);

    // 2. If not found, return 404
    if (teacher == null)
    {
        return NotFound();
    }

    // 3. Update the teachers properties
    teacher.Name = updatedTeacher.Name;
    teacher.Subject = updatedTeacher.Subject;
    // We don't update DateOfBirth here to keep it simple, but you could if needed
    teacher.IsActive = updatedTeacher.IsActive;
    // 4. Save changes
    await _context.SaveChangesAsync();

    return Ok(teacher);
}
}
