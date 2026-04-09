using SchoolManagementSystem.Models;

namespace SchoolManagementSystem.Services;

public interface IClassService
{
    Task<List<Class>> GetAllAsync();
    Task<Class> CreateAsync(Class @class);
    Task<Class?> UpdateAsync(int id, Class updatedClass);
    Task<Class?> DeleteAsync(int id);
}
