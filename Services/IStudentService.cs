using SchoolManagementSystem.Models;

namespace SchoolManagementSystem.Services;

public interface IStudentService
{
    Task<List<Student>> GetAllAsync();
    Task<Student> CreateAsync(Student student);
    Task<Student?> UpdateAsync(int id, Student updatedStudent);
    Task<Student?> DeleteAsync(int id);
}
