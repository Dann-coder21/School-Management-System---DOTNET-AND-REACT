namespace SchoolManagementSystem.Services;

public class GreetingService : IGreetingService
{
    public string GenerateWelcomeMessage(string studentName)
    {
        // This simulates some complex business logic that we want to keep out of our Controller
        return $"Welcome to EduManage, {studentName}! We are thrilled to have you enrolled.";
    }
}
