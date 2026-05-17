# FitX Project — Analysis

## Summary
- Backend: ASP.NET Core Web API (TargetFramework: net8.0) located in `FitX.API`.
- Frontend: Angular 17 single-page app located in `FitX.Angular`.
- Purpose: fitness tracking (auth, workouts, nutrition, goals, admin).

## Backend (FitX.API)
- Target framework: .NET 8 (see `FitX.API.csproj`).
- Packages of note: `Microsoft.EntityFrameworkCore.SqlServer`, `JwtBearer`, `Swashbuckle` (Swagger), `BCrypt.Net-Next`.
- Auth: JWT-based; tokens generated in `Services/AuthService.cs` using `Jwt:Key`, `Issuer`, `Audience` from `appsettings.json`.
- Database: EF Core `AppDbContext` with DbSet for Users, Workouts, Goals, NutritionPlans, NutritionLogs.
- Connection string: `DefaultConnection` in `appsettings.json` uses `Server=localhost;Database=FitXDb;Trusted_Connection=True;TrustServerCertificate=True;` — requires a local SQL Server instance or adjust to your DB server.
- No EF Migrations are included in the repository (no `Migrations/` folder detected) — you'll need to create migrations or prepare the database schema before running.

Potential issues / action items:
- Ensure SQL Server is running and the connection string is correct; the app expects integrated security.
- Dev HTTPS certificate: the Angular client expects the API at `https://localhost:7001` by default; trust the development certificate if serving over HTTPS.
- Consider rotating the `Jwt:Key` before production (currently a placeholder in `appsettings.json`).

## Frontend (FitX.Angular)
- Uses Angular 17 with standard modules in `src/app`.
- API base URL is set in `src/app/shared/services/api.service.ts` as `https://localhost:7001/api` — update if backend hosts elsewhere or uses a different port.
- CORS: backend config adds a policy allowing `http://localhost:4200` so development `ng serve` should work with API running on 7001.

Potential issues / action items:
- Ensure Node.js (recommended v18+) is installed and `npm install` completes without errors.
- If you change the backend URL/port, update `api.service.ts` and CORS policy in `Program.cs`.

## Smoke-test endpoints to verify functionality
- POST `/api/auth/register` — create a user (see DTOs in `FitX.API/DTOs/DTOs.cs`).
- POST `/api/auth/login` — obtain JWT.
- Use returned JWT as `Authorization: Bearer <token>` for protected endpoints like `/api/workouts`.

## Recommendations
- Add EF Core migrations to the repo (run `dotnet ef migrations add InitialCreate`) and commit them, or provide a pre-built SQL schema for `FitXDb`.
- Add a README or `setup.md` (created alongside this analysis) with explicit commands to start backend and frontend.
- Secure secrets: move `Jwt:Key` and connection strings to user secrets or environment variables for production.

---
Generated on: 2026-05-17
