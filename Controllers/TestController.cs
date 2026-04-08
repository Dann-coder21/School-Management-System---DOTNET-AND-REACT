using Microsoft.AspNetCore.Mvc;

namespace SchoolManagementSystem.Controllers; // Make sure this matches your project name

[ApiController]
[Route("api/[controller]")] // This means the URL will be: /api/test
public class TestController : ControllerBase
{
    [HttpGet] // This means it listens for HTTP GET requests
    public IActionResult GetTestMessage()
    {
        // We will just return a simple list of strings for now
        var data = new[]
        {
            "Hello from .NET!",
            "React integration is working!",
            "Backend is successfully connected!"
        };

        return Ok(data); // "Ok()" automatically turns our data into a standard JSON response (HTTP 200 OK)
    }
}
