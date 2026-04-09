using Microsoft.AspNetCore.Mvc;
using SchoolManagementSystem.Services;
using Microsoft.AspNetCore.Authorization;
using SchoolManagementSystem.Models;

namespace SchoolManagementSystem.Controllers;

[Authorize] 
[ApiController]
[Route("api/[controller]")] // This makes the URL: /api/classes
public class ClassesController : ControllerBase
{
    private readonly IClassService _classService;

    // We now inject IClassService instead of IStudentService
    public ClassesController(IClassService classService)
    {
        _classService = classService;
    }

    [HttpGet]
    public async Task<IActionResult> GetClasses()
    {
        var classes = await _classService.GetAllAsync();
        return Ok(classes);
    }

    [HttpPost]
    public async Task<IActionResult> CreateClass([FromBody] Class classData)
    {
        var createdClass = await _classService.CreateAsync(classData);
        return Ok(createdClass);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteClass(int id)
    {
        var deletedClass = await _classService.DeleteAsync(id);

        if (deletedClass == null)
        {
            return NotFound();
        }

        return Ok(deletedClass);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateClass(int id, [FromBody] Class updatedClass)
    {
        var existingClass = await _classService.UpdateAsync(id, updatedClass);

        if (existingClass == null)
        {
            return NotFound();
        }

        return Ok(existingClass);
    }
}
