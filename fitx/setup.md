# FitX Backend Setup

This guide runs the C# ASP.NET Core backend in `FitX.API`.

## 1. Required Software

Install these first:

- .NET 8 SDK: https://dotnet.microsoft.com/download/dotnet/8.0
- SQL Server Express: https://www.microsoft.com/sql-server/sql-server-downloads
- SQL Server Management Studio, optional but useful: https://learn.microsoft.com/sql/ssms/download-sql-server-management-studio-ssms

Install SQL Server Express with the default instance name `SQLEXPRESS` if you are unsure.

## 2. Fix The Database Connection

Open `FitX.API/appsettings.json`.

For SQL Server Express, use:

```json
"DefaultConnection": "Server=.\\SQLEXPRESS;Database=FitXDb;Trusted_Connection=True;TrustServerCertificate=True;"
```

For a default local SQL Server instance, use:

```json
"DefaultConnection": "Server=localhost;Database=FitXDb;Trusted_Connection=True;TrustServerCertificate=True;"
```

## 3. Open PowerShell In The Project

```powershell
cd C:\Users\tejas\Downloads\fitx-project\fitx\FitX.API
```

## 4. Restore Packages

```powershell
dotnet restore
```

## 5. Install EF Core CLI

Run this once:

```powershell
dotnet tool install --global dotnet-ef
```

If it is already installed, update it:

```powershell
dotnet tool update --global dotnet-ef
```

Close PowerShell and open it again if `dotnet ef` is not recognized.

## 6. Create Database Tables

This project currently has no committed EF migrations, so create the first one:

```powershell
dotnet ef migrations add InitialCreate
```

Then create/update the SQL Server database:

```powershell
dotnet ef database update
```

## 7. Trust The HTTPS Dev Certificate

```powershell
dotnet dev-certs https --trust
```

## 8. Run The Backend

```powershell
dotnet run --urls "https://localhost:7001"
```

Open this in your browser:

```text
https://localhost:7001/swagger
```

## Common Problems

### `dotnet` is not recognized

Install the .NET 8 SDK, then close and reopen PowerShell.

### `dotnet ef` is not recognized

Run:

```powershell
dotnet tool install --global dotnet-ef
```

Then close and reopen PowerShell.

### SQL connection failed

Make sure SQL Server is installed and running. If you installed SQL Server Express, use this connection string:

```json
"DefaultConnection": "Server=.\\SQLEXPRESS;Database=FitXDb;Trusted_Connection=True;TrustServerCertificate=True;"
```

### Port already in use

Use another port:

```powershell
dotnet run --urls "https://localhost:7002"
```

Then open:

```text
https://localhost:7002/swagger
```
