using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using SchoolManagementSystem.Models;

namespace SchoolManagementSystem.Controllers;

public class HomeController : Controller
{
    public IActionResult Index()
    {
       var student = new Student
    {
        Id = 1,
        FirstName = "Amina",
        LastName = "Khalid",
        AdmissionNumber = "ADM-001",
        ParentName = "Parent Name",
        ParentPhone = "0700000000"
    };

        return View(student);
    }

    public IActionResult Privacy()
    {
        return View();
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}
