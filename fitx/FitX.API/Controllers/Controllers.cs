using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using FitX.API.DTOs;
using FitX.API.Services;

namespace FitX.API.Controllers
{
    // ─── Auth Controller ───────────────────────────────────────────
    [ApiController]
    [Route("api/auth")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;
        public AuthController(IAuthService authService) => _authService = authService;

        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto dto)
        {
            var result = await _authService.RegisterAsync(dto);
            if (result == null) return BadRequest(new { message = "Email already exists" });
            return Ok(result);
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            var result = await _authService.LoginAsync(dto);
            if (result == null) return Unauthorized(new { message = "Invalid credentials" });
            return Ok(result);
        }
    }

    // ─── Workout Controller ────────────────────────────────────────
    [ApiController]
    [Route("api/workouts")]
    [Authorize]
    public class WorkoutController : ControllerBase
    {
        private readonly IWorkoutService _workoutService;
        public WorkoutController(IWorkoutService workoutService) => _workoutService = workoutService;

        private int GetUserId() =>
            int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        [HttpGet]
        public async Task<IActionResult> GetAll() =>
            Ok(await _workoutService.GetUserWorkoutsAsync(GetUserId()));

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _workoutService.GetByIdAsync(id, GetUserId());
            return result == null ? NotFound() : Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateWorkoutDto dto)
        {
            var result = await _workoutService.CreateAsync(GetUserId(), dto);
            return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, CreateWorkoutDto dto)
        {
            var success = await _workoutService.UpdateAsync(id, GetUserId(), dto);
            return success ? NoContent() : NotFound();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var success = await _workoutService.DeleteAsync(id, GetUserId());
            return success ? NoContent() : NotFound();
        }
    }

    // ─── Nutrition Controller ──────────────────────────────────────
    [ApiController]
    [Route("api/nutrition")]
    [Authorize]
    public class NutritionController : ControllerBase
    {
        private readonly INutritionService _nutritionService;
        public NutritionController(INutritionService nutritionService) => _nutritionService = nutritionService;

        private int GetUserId() =>
            int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        [HttpGet("plans")]
        public async Task<IActionResult> GetPlans() =>
            Ok(await _nutritionService.GetAllPlansAsync());

        [HttpGet("logs")]
        public async Task<IActionResult> GetLogs([FromQuery] DateTime? date)
        {
            var logs = await _nutritionService.GetUserLogsAsync(GetUserId(), date ?? DateTime.Today);
            return Ok(logs);
        }

        [HttpPost("log")]
        public async Task<IActionResult> LogMeal(CreateNutritionLogDto dto)
        {
            var result = await _nutritionService.LogMealAsync(GetUserId(), dto);
            return Ok(result);
        }
    }

    // ─── Goal Controller ───────────────────────────────────────────
    [ApiController]
    [Route("api/goals")]
    [Authorize]
    public class GoalController : ControllerBase
    {
        private readonly IGoalService _goalService;
        public GoalController(IGoalService goalService) => _goalService = goalService;

        private int GetUserId() =>
            int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        [HttpGet]
        public async Task<IActionResult> GetAll() =>
            Ok(await _goalService.GetUserGoalsAsync(GetUserId()));

        [HttpPost]
        public async Task<IActionResult> Create(CreateGoalDto dto)
        {
            var result = await _goalService.CreateGoalAsync(GetUserId(), dto);
            return Ok(result);
        }

        [HttpPut("{id}/progress")]
        public async Task<IActionResult> UpdateProgress(int id, UpdateGoalProgressDto dto)
        {
            var success = await _goalService.UpdateProgressAsync(id, GetUserId(), dto);
            return success ? NoContent() : NotFound();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var success = await _goalService.DeleteAsync(id, GetUserId());
            return success ? NoContent() : NotFound();
        }
    }

    // ─── Admin Controller ──────────────────────────────────────────
    [ApiController]
    [Route("api/admin")]
    [Authorize(Policy = "AdminOnly")]
    public class AdminController : ControllerBase
    {
        private readonly IAdminService _adminService;
        public AdminController(IAdminService adminService) => _adminService = adminService;

        [HttpGet("users")]
        public async Task<IActionResult> GetAllUsers() =>
            Ok(await _adminService.GetAllUsersAsync());

        [HttpDelete("users/{id}")]
        public async Task<IActionResult> DeactivateUser(int id)
        {
            var success = await _adminService.DeactivateUserAsync(id);
            return success ? NoContent() : NotFound();
        }

        [HttpPost("plans")]
        public async Task<IActionResult> CreatePlan(CreateNutritionPlanDto dto)
        {
            var result = await _adminService.CreatePlanAsync(dto);
            return Ok(result);
        }

        [HttpDelete("plans/{id}")]
        public async Task<IActionResult> DeletePlan(int id)
        {
            var success = await _adminService.DeletePlanAsync(id);
            return success ? NoContent() : NotFound();
        }
    }
}
