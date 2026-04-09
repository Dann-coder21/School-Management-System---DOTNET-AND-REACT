using System.ComponentModel.DataAnnotations;

namespace SchoolManagementSystem.Models
{
    public class Student
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public string AdmissionNumber { get; set; } = string.Empty;

        [Required]
        public string FirstName { get; set; } = string.Empty;

        [Required]
        public string LastName { get; set; } = string.Empty;

        public string Gender { get; set; } = string.Empty;

        public DateTime DateOfBirth { get; set; }

        // Link to the Class table
        public int? ClassId { get; set; } 
        
        public DateTime AdmissionDate { get; set; } = DateTime.Now;

        [Required]
        public string ParentName { get; set; } = string.Empty;

        [Required]
        public string ParentPhone { get; set; } = string.Empty;

        public string Address { get; set; } = string.Empty;

        public string PreviousSchool { get; set; } = string.Empty;

        public bool IsActive { get; set; } = true;

        public DateTime CreatedAt { get; set; } = DateTime.Now;
    }
}
