using EmployeeManagement.Models;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagement.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users { get; set; }
    public DbSet<Employee> Employees { get; set; }
    public DbSet<Feedback> Feedbacks { get; set; }
    public DbSet<AbsenceRequest> AbsenceRequests { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Configure relationships
        modelBuilder.Entity<User>()
            .HasOne(u => u.Employee)
            .WithOne(e => e.User)
            .HasForeignKey<Employee>(e => e.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Feedback>()
            .HasOne(f => f.Employee)
            .WithMany(e => e.FeedbacksReceived)
            .HasForeignKey(f => f.EmployeeId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Feedback>()
            .HasOne(f => f.FromUser)
            .WithMany()
            .HasForeignKey(f => f.FromUserId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<AbsenceRequest>()
            .HasOne(ar => ar.Employee)
            .WithMany(e => e.AbsenceRequests)
            .HasForeignKey(ar => ar.EmployeeId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<AbsenceRequest>()
            .HasOne(ar => ar.ApprovedByUser)
            .WithMany()
            .HasForeignKey(ar => ar.ApprovedByUserId)
            .OnDelete(DeleteBehavior.Restrict);

        // Seed data
        SeedData(modelBuilder);
    }

    private void SeedData(ModelBuilder modelBuilder)
    {
        // Hash password: "Password123!"
        var passwordHash = BCrypt.Net.BCrypt.HashPassword("Password123!");

        // Seed Users
        modelBuilder.Entity<User>().HasData(
            new User
            {
                Id = 1,
                Username = "manager",
                Email = "manager@test.com",
                PasswordHash = passwordHash,
                Role = "Manager"
            },
            new User
            {
                Id = 2,
                Username = "employee1",
                Email = "employee1@test.com",
                PasswordHash = passwordHash,
                Role = "Employee"
            },
            new User
            {
                Id = 3,
                Username = "employee2",
                Email = "employee2@test.com",
                PasswordHash = passwordHash,
                Role = "Employee"
            },
            new User
            {
                Id = 4,
                Username = "coworker",
                Email = "coworker@test.com",
                PasswordHash = passwordHash,
                Role = "CoWorker"
            }
        );

        // Seed Employees
        modelBuilder.Entity<Employee>().HasData(
            new Employee
            {
                Id = 1,
                UserId = 1,
                FirstName = "John",
                LastName = "Manager",
                Email = "manager@test.com",
                Phone = "+1234567890",
                Address = "123 Manager St, City, Country",
                Salary = 120000,
                Position = "Engineering Manager",
                Department = "Engineering",
                HireDate = DateTime.SpecifyKind(new DateTime(2020, 1, 15), DateTimeKind.Utc),
                DateOfBirth = DateTime.SpecifyKind(new DateTime(1985, 5, 10), DateTimeKind.Utc)
            },
            new Employee
            {
                Id = 2,
                UserId = 2,
                FirstName = "Jane",
                LastName = "Smith",
                Email = "employee1@test.com",
                Phone = "+1234567891",
                Address = "456 Employee Ave, City, Country",
                Salary = 80000,
                Position = "Senior Software Engineer",
                Department = "Engineering",
                HireDate = DateTime.SpecifyKind(new DateTime(2021, 3, 20), DateTimeKind.Utc),
                DateOfBirth = DateTime.SpecifyKind(new DateTime(1990, 8, 15), DateTimeKind.Utc)
            },
            new Employee
            {
                Id = 3,
                UserId = 3,
                FirstName = "Bob",
                LastName = "Johnson",
                Email = "employee2@test.com",
                Phone = "+1234567892",
                Address = "789 Developer Rd, City, Country",
                Salary = 75000,
                Position = "Software Engineer",
                Department = "Engineering",
                HireDate = DateTime.SpecifyKind(new DateTime(2022, 6, 1), DateTimeKind.Utc),
                DateOfBirth = DateTime.SpecifyKind(new DateTime(1992, 12, 20), DateTimeKind.Utc)
            },
            new Employee
            {
                Id = 4,
                UserId = 4,
                FirstName = "Alice",
                LastName = "Williams",
                Email = "coworker@test.com",
                Phone = "+1234567893",
                Address = "321 Coworker Lane, City, Country",
                Salary = 70000,
                Position = "Product Designer",
                Department = "Design",
                HireDate = DateTime.SpecifyKind(new DateTime(2021, 9, 10), DateTimeKind.Utc),
                DateOfBirth = DateTime.SpecifyKind(new DateTime(1993, 3, 25), DateTimeKind.Utc)
            }
        );
    }
}
