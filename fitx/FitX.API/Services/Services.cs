using Microsoft.EntityFrameworkCore;
using FitX.API.Data;
using FitX.API.DTOs;
using FitX.API.Models;

namespace FitX.API.Services
{
    // ─── Workout Service ───────────────────────────────────────────
    public interface IWorkoutService
    {
        Task<List<WorkoutResponseDto>> GetUserWorkoutsAsync(int userId);
        Task<WorkoutResponseDto?> GetByIdAsync(int id, int userId);
        Task<WorkoutResponseDto> CreateAsync(int userId, CreateWorkoutDto dto);
        Task<bool> UpdateAsync(int id, int userId, CreateWorkoutDto dto);
        Task<bool> DeleteAsync(int id, int userId);
    }

    public class WorkoutService : IWorkoutService
    {
        private readonly AppDbContext _context;
        public WorkoutService(AppDbContext context) => _context = context;

        public async Task<List<WorkoutResponseDto>> GetUserWorkoutsAsync(int userId)
        {
            return await _context.Workouts
                .Include(w => w.Exercises)
                .Where(w => w.UserId == userId)
                .OrderByDescending(w => w.Date)
                .Select(w => MapToDto(w))
                .ToListAsync();
        }

        public async Task<WorkoutResponseDto?> GetByIdAsync(int id, int userId)
        {
            var w = await _context.Workouts.Include(w => w.Exercises)
                .FirstOrDefaultAsync(w => w.Id == id && w.UserId == userId);
            return w == null ? null : MapToDto(w);
        }

        public async Task<WorkoutResponseDto> CreateAsync(int userId, CreateWorkoutDto dto)
        {
            var workout = new Workout
            {
                UserId = userId,
                Title = dto.Title,
                Type = dto.Type,
                DurationMinutes = dto.DurationMinutes,
                CaloriesBurned = dto.CaloriesBurned,
                Notes = dto.Notes,
                Date = dto.Date,
                Exercises = dto.Exercises.Select(e => new WorkoutExercise
                {
                    Name = e.Name, Sets = e.Sets, Reps = e.Reps, WeightKg = e.WeightKg
                }).ToList()
            };
            _context.Workouts.Add(workout);
            await _context.SaveChangesAsync();
            return MapToDto(workout);
        }

        public async Task<bool> UpdateAsync(int id, int userId, CreateWorkoutDto dto)
        {
            var workout = await _context.Workouts.Include(w => w.Exercises)
                .FirstOrDefaultAsync(w => w.Id == id && w.UserId == userId);
            if (workout == null) return false;

            workout.Title = dto.Title;
            workout.Type = dto.Type;
            workout.DurationMinutes = dto.DurationMinutes;
            workout.CaloriesBurned = dto.CaloriesBurned;
            workout.Notes = dto.Notes;
            workout.Date = dto.Date;
            workout.Exercises = dto.Exercises.Select(e => new WorkoutExercise
            {
                Name = e.Name, Sets = e.Sets, Reps = e.Reps, WeightKg = e.WeightKg
            }).ToList();

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id, int userId)
        {
            var workout = await _context.Workouts.FirstOrDefaultAsync(w => w.Id == id && w.UserId == userId);
            if (workout == null) return false;
            _context.Workouts.Remove(workout);
            await _context.SaveChangesAsync();
            return true;
        }

        private static WorkoutResponseDto MapToDto(Workout w) => new()
        {
            Id = w.Id,
            Title = w.Title,
            Type = w.Type,
            DurationMinutes = w.DurationMinutes,
            CaloriesBurned = w.CaloriesBurned,
            Notes = w.Notes,
            Date = w.Date,
            Exercises = w.Exercises.Select(e => new CreateExerciseDto
            {
                Name = e.Name, Sets = e.Sets, Reps = e.Reps, WeightKg = e.WeightKg
            }).ToList()
        };
    }

    // ─── Nutrition Service ─────────────────────────────────────────
    public interface INutritionService
    {
        Task<List<NutritionPlan>> GetAllPlansAsync();
        Task<List<NutritionLog>> GetUserLogsAsync(int userId, DateTime date);
        Task<NutritionLog> LogMealAsync(int userId, CreateNutritionLogDto dto);
    }

    public class NutritionService : INutritionService
    {
        private readonly AppDbContext _context;
        public NutritionService(AppDbContext context) => _context = context;

        public async Task<List<NutritionPlan>> GetAllPlansAsync() =>
            await _context.NutritionPlans.Where(p => p.IsActive).ToListAsync();

        public async Task<List<NutritionLog>> GetUserLogsAsync(int userId, DateTime date) =>
            await _context.NutritionLogs
                .Where(n => n.UserId == userId && n.LoggedAt.Date == date.Date)
                .OrderByDescending(n => n.LoggedAt)
                .ToListAsync();

        public async Task<NutritionLog> LogMealAsync(int userId, CreateNutritionLogDto dto)
        {
            var log = new NutritionLog
            {
                UserId = userId,
                MealName = dto.MealName,
                Calories = dto.Calories,
                ProteinGrams = dto.ProteinGrams,
                CarbsGrams = dto.CarbsGrams,
                FatGrams = dto.FatGrams
            };
            _context.NutritionLogs.Add(log);
            await _context.SaveChangesAsync();
            return log;
        }
    }

    // ─── Goal Service ──────────────────────────────────────────────
    public interface IGoalService
    {
        Task<List<Goal>> GetUserGoalsAsync(int userId);
        Task<Goal> CreateGoalAsync(int userId, CreateGoalDto dto);
        Task<bool> UpdateProgressAsync(int id, int userId, UpdateGoalProgressDto dto);
        Task<bool> DeleteAsync(int id, int userId);
    }

    public class GoalService : IGoalService
    {
        private readonly AppDbContext _context;
        public GoalService(AppDbContext context) => _context = context;

        public async Task<List<Goal>> GetUserGoalsAsync(int userId) =>
            await _context.Goals.Where(g => g.UserId == userId)
                .OrderByDescending(g => g.CreatedAt).ToListAsync();

        public async Task<Goal> CreateGoalAsync(int userId, CreateGoalDto dto)
        {
            var goal = new Goal
            {
                UserId = userId,
                Title = dto.Title,
                Type = dto.Type,
                TargetValue = dto.TargetValue,
                CurrentValue = dto.CurrentValue,
                Unit = dto.Unit,
                Deadline = dto.Deadline
            };
            _context.Goals.Add(goal);
            await _context.SaveChangesAsync();
            return goal;
        }

        public async Task<bool> UpdateProgressAsync(int id, int userId, UpdateGoalProgressDto dto)
        {
            var goal = await _context.Goals.FirstOrDefaultAsync(g => g.Id == id && g.UserId == userId);
            if (goal == null) return false;
            goal.CurrentValue = dto.CurrentValue;
            goal.IsCompleted = goal.CurrentValue >= goal.TargetValue;
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id, int userId)
        {
            var goal = await _context.Goals.FirstOrDefaultAsync(g => g.Id == id && g.UserId == userId);
            if (goal == null) return false;
            _context.Goals.Remove(goal);
            await _context.SaveChangesAsync();
            return true;
        }
    }

    // ─── Admin Service ─────────────────────────────────────────────
    public interface IAdminService
    {
        Task<List<UserSummaryDto>> GetAllUsersAsync();
        Task<bool> DeactivateUserAsync(int userId);
        Task<NutritionPlan> CreatePlanAsync(CreateNutritionPlanDto dto);
        Task<bool> DeletePlanAsync(int id);
    }

    public class AdminService : IAdminService
    {
        private readonly AppDbContext _context;
        public AdminService(AppDbContext context) => _context = context;

        public async Task<List<UserSummaryDto>> GetAllUsersAsync() =>
            await _context.Users.Select(u => new UserSummaryDto
            {
                Id = u.Id,
                Name = u.Name,
                Email = u.Email,
                Role = u.Role,
                IsActive = u.IsActive,
                CreatedAt = u.CreatedAt,
                WorkoutCount = u.Workouts.Count
            }).ToListAsync();

        public async Task<bool> DeactivateUserAsync(int userId)
        {
            var user = await _context.Users.FindAsync(userId);
            if (user == null) return false;
            user.IsActive = false;
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<NutritionPlan> CreatePlanAsync(CreateNutritionPlanDto dto)
        {
            var plan = new NutritionPlan
            {
                Name = dto.Name,
                Description = dto.Description,
                Goal = dto.Goal,
                CaloriesPerDay = dto.CaloriesPerDay,
                ProteinGrams = dto.ProteinGrams,
                CarbsGrams = dto.CarbsGrams,
                FatGrams = dto.FatGrams
            };
            _context.NutritionPlans.Add(plan);
            await _context.SaveChangesAsync();
            return plan;
        }

        public async Task<bool> DeletePlanAsync(int id)
        {
            var plan = await _context.NutritionPlans.FindAsync(id);
            if (plan == null) return false;
            _context.NutritionPlans.Remove(plan);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
