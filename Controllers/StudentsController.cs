using Microsoft.AspNetCore.Mvc;
using SchoolManagementSystem.Data;
using SchoolManagementSystem.Services;
using Microsoft.AspNetCore.Authorization;


namespace SchoolManagementSystem.Controllers;

[Authorize] 
[ApiController]
[Route("api/[controller]")] // This makes the URL: /api/students
public class StudentsController : ControllerBase
{
    
    private readonly IStudentService _studentService;


    // This is Dependency Injection! 
    
   public StudentsController(IStudentService studentService)
{
    _studentService = studentService;
}


    [HttpGet]
    public async Task<IActionResult> GetStudents()
    {
        // We use Entity Framework to reach into the database and get all students
        // ToListAsync() executes the SQL query in the background!
        var students = await _studentService.GetAllAsync();

        return Ok(students);
    }

        
   [HttpPost]
public async Task<IActionResult> CreateStudent([FromBody] SchoolManagementSystem.Models.Student student)
{
    var createdStudent = await _studentService.CreateAsync(student);
    return Ok(createdStudent);
}


   [HttpDelete("{id}")]
public async Task<IActionResult> DeleteStudent(int id)
{
    var student = await _studentService.DeleteAsync(id);

    if (student == null)
    {
        return NotFound();
    }

    return Ok(student);
}

[HttpPut("{id}")]
public async Task<IActionResult> UpdateStudent(int id, [FromBody] SchoolManagementSystem.Models.Student updatedStudent)
{
    var student = await _studentService.UpdateAsync(id, updatedStudent);

    if (student == null)
    {
        return NotFound();
    }

    return Ok(student);
}

}
