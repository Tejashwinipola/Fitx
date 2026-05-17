using System.ComponentModel.DataAnnotations;

namespace FitX.API.Models
{
    public class User
    {
        public int Id { get; set; }

        [Required, MaxLength(100)]
        public string Name { get; set; } = string.Empty;

        [Required, EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        public string PasswordHash { get; set; } = string.Empty;

        public string Role { get; set; } = "User"; // User | Admin

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public bool IsActive { get; set; } = true;

        // Navigation
        public ICollection<Workout> Workouts { get; set; } = new List<Workout>();
        public ICollection<Goal> Goals { get; set; } = new List<Goal>();
        public ICollection<NutritionLog> NutritionLogs { get; set; } = new List<NutritionLog>();
    }

    public class Workout
    {
        public int Id { get; set; }
        public int UserId { get; set; }

        [Required, MaxLength(100)]
        public string Title { get; set; } = string.Empty;

        public string Type { get; set; } = string.Empty; // Cardio | Strength | Yoga | HIIT
        public int DurationMinutes { get; set; }
        public int CaloriesBurned { get; set; }
        public string Notes { get; set; } = string.Empty;
        public DateTime Date { get; set; } = DateTime.UtcNow;

        // Navigation
        public User? User { get; set; }
        public ICollection<WorkoutExercise> Exercises { get; set; } = new List<WorkoutExercise>();
    }

    public class WorkoutExercise
    {
        public int Id { get; set; }
        public int WorkoutId { get; set; }

        [Required]
        public string Name { get; set; } = string.Empty;
        public int Sets { get; set; }
        public int Reps { get; set; }
        public double WeightKg { get; set; }

        public Workout? Workout { get; set; }
    }

    public class NutritionPlan
    {
        public int Id { get; set; }

        [Required, MaxLength(100)]
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Goal { get; set; } = string.Empty; // WeightLoss | MuscleGain | Maintenance
        public int CaloriesPerDay { get; set; }
        public int ProteinGrams { get; set; }
        public int CarbsGrams { get; set; }
        public int FatGrams { get; set; }
        public bool IsActive { get; set; } = true;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }

    public class NutritionLog
    {
        public int Id { get; set; }
        public int UserId { get; set; }

        public string MealName { get; set; } = string.Empty;
        public int Calories { get; set; }
        public int ProteinGrams { get; set; }
        public int CarbsGrams { get; set; }
        public int FatGrams { get; set; }
        public DateTime LoggedAt { get; set; } = DateTime.UtcNow;

        public User? User { get; set; }
    }

    public class Goal
    {
        public int Id { get; set; }
        public int UserId { get; set; }

        [Required]
        public string Title { get; set; } = string.Empty;
        public string Type { get; set; } = string.Empty; // Weight | Strength | Cardio | Habit
        public double TargetValue { get; set; }
        public double CurrentValue { get; set; }
        public string Unit { get; set; } = string.Empty;
        public DateTime Deadline { get; set; }
        public bool IsCompleted { get; set; } = false;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public User? User { get; set; }
    }
}
