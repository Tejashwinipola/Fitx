FitX – Fitness Tracking & Wellness Management Platform
A full-stack web application for managing personal fitness goals, nutrition plans, and workout tracking. Built with ASP.NET Core Web API and Angular, with role-based access control and a dedicated admin panel.

Table of Contents

Overview
Features
Tech Stack
Architecture
Getting Started
API Endpoints
Future Improvements


Overview
FitX is a responsive wellness management platform designed to help users track their fitness journey in one place. Users can log workouts, follow nutrition plans, set goals, and monitor progress over time. Admins can manage users and content through a dedicated dashboard.

Features
User Features

Secure registration and login with JWT-based authentication
Log daily workouts and track progress over time
Set and monitor personal fitness goals
View and follow structured nutrition plans
Responsive UI that works on desktop and mobile

Admin Features

Admin dashboard for managing all registered users
Create, update, and delete nutrition plans and workout content
View platform-wide activity and usage statistics
Role-based access control (User / Admin)


Tech Stack
LayerTechnologyFrontendAngular, TypeScript, HTML, CSSBackendASP.NET Core Web API (C#)DatabaseSQL ServerAuthenticationJWT (JSON Web Tokens)ORMEntity Framework CoreVersion ControlGit, GitHub

Architecture
FitX/
├── FitX.API/                  # ASP.NET Core Web API
│   ├── Controllers/           # API route handlers
│   │   ├── AuthController.cs
│   │   ├── WorkoutController.cs
│   │   ├── NutritionController.cs
│   │   ├── GoalController.cs
│   │   └── AdminController.cs
│   ├── Models/                # Entity models
│   ├── DTOs/                  # Data Transfer Objects
│   ├── Services/              # Business logic layer
│   ├── Repositories/          # Data access layer
│   └── Program.cs
│
├── FitX.Angular/              # Angular frontend
│   ├── src/app/
│   │   ├── auth/              # Login & registration
│   │   ├── dashboard/         # User home page
│   │   ├── workout/           # Workout logging module
│   │   ├── nutrition/         # Nutrition plan module
│   │   ├── goals/             # Goal tracking module
│   │   └── admin/             # Admin panel
│   └── environments/
│
└── README.md

Getting Started
Prerequisites

.NET 7 SDK
Node.js (v18+)
Angular CLI
SQL Server (local or Azure)

Backend Setup
bash# Clone the repository
git clone https://github.com/your-username/fitx.git
cd fitx/FitX.API

# Update connection string in appsettings.json
"ConnectionStrings": {
  "DefaultConnection": "Server=YOUR_SERVER;Database=FitXDb;Trusted_Connection=True;"
}

# Apply migrations and run
dotnet ef database update
dotnet run
API will be available at https://localhost:7001
Frontend Setup
bashcd fitx/FitX.Angular

# Install dependencies
npm install

# Run development server
ng serve
App will be available at http://localhost:4200

API Endpoints
Auth
MethodEndpointDescriptionPOST/api/auth/registerRegister a new userPOST/api/auth/loginLogin and receive JWT token
Workouts
MethodEndpointDescriptionGET/api/workoutsGet all workouts for logged-in userPOST/api/workoutsLog a new workoutPUT/api/workouts/{id}Update a workout entryDELETE/api/workouts/{id}Delete a workout entry
Goals
MethodEndpointDescriptionGET/api/goalsGet user's active goalsPOST/api/goalsCreate a new goalPUT/api/goals/{id}Update goal progress
Nutrition
MethodEndpointDescriptionGET/api/nutrition/plansGet all available nutrition plansPOST/api/nutrition/logLog daily nutrition entry
Admin
MethodEndpointDescriptionGET/api/admin/usersGet all registered usersDELETE/api/admin/users/{id}Remove a userPOST/api/admin/plansCreate a nutrition plan

All endpoints except /api/auth/* require a valid JWT token in the Authorization header:
Authorization: Bearer <your_token>


DashboardWorkout LogAdmin Panel(screenshot)(screenshot)(screenshot)

Future Improvements

Integration with wearable devices (Fitbit, Apple Watch)
AI-powered workout and nutrition recommendations
Social features — follow friends, share progress
Mobile app (React Native or .NET MAUI)
Push notifications for goal reminders


Author
Pola Tejashwini

LinkedIn: linkedin.com/in/tejashwini-pola-a5b3b1280
Email: ptejashwini7@gmail.com


License
This project is licensed under the MIT License.
