using Microsoft.AspNetCore.Mvc;
using SchoolManagementSystem.Controllers;
using SchoolManagementSystem.Models;
using SchoolManagementSystem.Services;
using Xunit;

public class ClassesControllerTests
{
    [Fact]
    public async Task DeleteClass_ReturnsNotFound_WhenClassDoesNotExist()
    {
        // Arrange: force the service to behave as if the class does not exist.
        var fakeService = new FakeClassService
        {
            DeleteResult = null
        };

        // Inject the fake into the controller so no real database is touched.
        var controller = new ClassesController(fakeService);

        // Act: call the controller action with a missing id.
        var result = await controller.DeleteClass(999);

        // Assert: the controller should respond with 404 NotFound.
        Assert.IsType<NotFoundResult>(result);
    }

    [Fact]
    public async Task DeleteClass_ReturnsOk_WhenClassExists()
    {
        // Arrange: create a class that the fake service will return.
        var existing = new Class
        {
            Id = 1,
            Name = "Grade 7",
            Section = "Blue",
            Capacity = 30,
            AcademicYear = "2026/2027",
        };
        var fakeService = new FakeClassService
        {
            DeleteResult = existing
        };

        // Inject the fake into the controller.
        var controller = new ClassesController(fakeService);

        // Act: call the controller action with an existing id.
        var result = await controller.DeleteClass(1);

        // Assert: we get Ok(...) with the deleted class payload.
        var okResult = Assert.IsType<OkObjectResult>(result);
        var payload = Assert.IsType<Class>(okResult.Value);
        Assert.Equal(1, payload.Id);
    }

    private sealed class FakeClassService : IClassService
    {
        // Control what DeleteAsync returns in each test.
        public Class? DeleteResult { get; set; }

        // The rest are minimal stubs needed to satisfy the interface.
        public Task<List<Class>> GetAllAsync()
            => Task.FromResult(new List<Class>());

        public Task<Class> CreateAsync(Class @class)
            => Task.FromResult(@class);

        public Task<Class?> UpdateAsync(int id, Class updatedClass)
            => Task.FromResult<Class?>(updatedClass);

    public Task<Class?> DeleteAsync(int id)
            => Task.FromResult(DeleteResult);
    }
}
