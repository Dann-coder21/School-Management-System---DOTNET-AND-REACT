using SchoolManagementSystem.Data;
using Microsoft.EntityFrameworkCore;
using SchoolManagementSystem.Models;

namespace SchoolManagementSystem.Services;

public class ClassService : IClassService
{
    private readonly SchoolContext _context;

    public ClassService(SchoolContext context)
    {
        _context = context;
    }

    public async Task<List<Class>> GetAllAsync()
    {
        return await _context.Classes.ToListAsync();
    }

    public async Task<Class> CreateAsync(Class @class)
    {
        _context.Classes.Add(@class);
        await _context.SaveChangesAsync();
        return @class;
    }

    public async Task<Class?> UpdateAsync(int id, Class updatedClass)
    {
        var @class = await _context.Classes.FindAsync(id);

        if (@class == null)
        {
            return null;
        }

        // Updating properties
        @class.Name = updatedClass.Name;
        @class.Section = updatedClass.Section;
        @class.Capacity = updatedClass.Capacity;
        @class.ClassTeacherId = updatedClass.ClassTeacherId;
        @class.AcademicYear = updatedClass.AcademicYear;

        await _context.SaveChangesAsync();

        return @class;
    }

    public async Task<Class?> DeleteAsync(int id)
    {
        var @class = await _context.Classes.FindAsync(id);

        if (@class == null)
        {
            return null;
        }

        _context.Classes.Remove(@class);
        await _context.SaveChangesAsync();

        return @class;
    }
}
