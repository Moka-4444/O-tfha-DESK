# 🌾 O'TFha Desktop - Agricultural Loan Management System

<div align="center">

![O'TFha Desktop Banner](Assets/logo.png)

**نظام إدارة القروض الزراعية - تطبيق سطح المكتب**

[![.NET](https://img.shields.io/badge/.NET-6.0-512BD4?style=for-the-badge&logo=dotnet)](https://dotnet.microsoft.com/)
[![C#](https://img.shields.io/badge/C%23-11.0-239120?style=for-the-badge&logo=c-sharp)](https://docs.microsoft.com/en-us/dotnet/csharp/)
[![WPF](https://img.shields.io/badge/WPF-XAML-0078D4?style=for-the-badge&logo=windows)](https://docs.microsoft.com/en-us/dotnet/desktop/wpf/)
[![Firebase](https://img.shields.io/badge/Firebase-10.0-FFCA28?style=for-the-badge&logo=firebase)](https://firebase.google.com/)
[![MVVM](https://img.shields.io/badge/Pattern-MVVM-00ADD8?style=for-the-badge)](https://docs.microsoft.com/en-us/dotnet/architecture/maui/mvvm)

[Download](https://github.com/yourusername/otfha-desktop/releases) • [Documentation](#-documentation) • [Report Bug](https://github.com/yourusername/otfha-desktop/issues) • [Request Feature](https://github.com/yourusername/otfha-desktop/issues)

</div>

---

## 📋 Table of Contents

- [🌟 Overview](#-overview)
- [✨ Features](#-features)
- [🚀 Quick Start](#-quick-start)
- [📁 Project Structure](#-project-structure)
- [🏗️ Architecture](#️-architecture)
- [🔐 Firebase Setup](#-firebase-setup)
- [🛠️ Development](#️-development)
- [📦 Build & Deployment](#-build--deployment)
- [🚨 Troubleshooting](#-troubleshooting)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## 🌟 Overview

**O'TFha Desktop** is a comprehensive Windows desktop application for managing agricultural loans and farmer profiles. Built with **WPF** and **MVVM architecture**, it provides a modern, intuitive interface for banks and financial institutions to manage agricultural financing.

### 🎯 Key Highlights

- 🏦 **Loan Management** - Complete loan lifecycle from application to repayment
- 👨‍🌾 **Farmer Profiles** - Comprehensive farmer information and credit scoring
- 📊 **Analytics Dashboard** - Real-time insights and reporting
- 🔐 **Secure Authentication** - Firebase Authentication with role-based access
- 💾 **Cloud Database** - Firebase Firestore for data persistence
- 📱 **Modern UI** - Material Design inspired interface with smooth animations

### 🎨 Technology Stack

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Framework** | .NET 6.0 | Cross-platform desktop framework |
| **UI** | WPF (XAML) | Rich desktop user interface |
| **Architecture** | MVVM | Clean separation of concerns |
| **DI Container** | Microsoft.Extensions.DependencyInjection | Dependency injection |
| **Database** | Firebase Firestore | Cloud NoSQL database |
| **Authentication** | Firebase Auth | User authentication & authorization |
| **Storage** | Firebase Storage | Document and image storage |
| **MVVM Toolkit** | CommunityToolkit.Mvvm | MVVM helpers and commands |
| **Validation** | FluentValidation | Input validation |

---

## ✨ Features

### 🏦 Loan Management

- **Loan Applications** - Submit and review loan applications
- **Credit Scoring** - Automated credit assessment based on farmer data
- **Approval Workflow** - Multi-stage approval process
- **Payment Schedules** - Automatic calculation of repayment plans
- **Loan Tracking** - Monitor loan status and repayment progress
- **Document Management** - Upload and manage loan documents

### 👨‍🌾 Farmer Management

- **Farmer Profiles** - Comprehensive farmer information
- **Farm Details** - Land size, crops, location, equipment
- **Financial History** - Previous loans and repayment records
- **Credit Score** - Dynamic credit scoring system
- **KYC Verification** - Identity verification workflow
- **Document Storage** - Secure storage of farmer documents

### 📊 Analytics & Reporting

- **Dashboard Overview** - Key metrics and statistics
- **Loan Analytics** - Disbursement trends, default rates
- **Financial Reports** - Revenue, outstanding loans, collections
- **Farmer Analytics** - Demographics, crop distribution
- **Export Reports** - PDF and Excel export functionality

### 🔐 Security & Access Control

- **Role-Based Access** - Admin, Loan Officer, Accountant roles
- **Firebase Authentication** - Secure user authentication
- **Audit Logs** - Track all system activities
- **Data Encryption** - Secure data transmission and storage

### 🎨 User Interface

- **Modern Design** - Material Design inspired UI
- **Dark/Light Theme** - Theme switching support
- **Responsive Layout** - Adaptive UI for different screen sizes
- **Smooth Animations** - Fluid transitions and interactions
- **Data Grids** - Advanced filtering, sorting, pagination
- **Charts & Graphs** - Visual data representation

---

## 🚀 Quick Start

### Prerequisites

- **Windows 10/11** (64-bit)
- **.NET 6.0 SDK** or higher - [Download](https://dotnet.microsoft.com/download)
- **Visual Studio 2022** - [Download](https://visualstudio.microsoft.com/)
  - Workload: .NET Desktop Development
- **Firebase Account** - [Create Account](https://firebase.google.com/)
- **Git** - [Download](https://git-scm.com/)

### 1️⃣ Clone Repository

```bash
# Clone the repository
git clone https://github.com/yourusername/otfha-desktop.git
cd otfha-desktop
```

### 2️⃣ Restore NuGet Packages

```bash
# Using .NET CLI
dotnet restore

# Or open in Visual Studio and restore automatically
```

### 3️⃣ Firebase Configuration

1. **Create Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create new project: "O'TFha Desktop"

2. **Enable Services**
   - **Authentication**: Enable Email/Password
   - **Firestore Database**: Create database
   - **Storage**: Enable Firebase Storage

3. **Get Configuration**
   - Go to Project Settings → General
   - Add Windows app
   - Download `google-services.json`

4. **Update App Configuration**
   
   Edit `App.config` or `appsettings.json`:

   ```xml
   <configuration>
     <appSettings>
       <add key="FirebaseApiKey" value="YOUR_API_KEY"/>
       <add key="FirebaseAuthDomain" value="YOUR_PROJECT.firebaseapp.com"/>
       <add key="FirebaseProjectId" value="YOUR_PROJECT_ID"/>
       <add key="FirebaseStorageBucket" value="YOUR_PROJECT.appspot.com"/>
     </appSettings>
   </configuration>
   ```

### 4️⃣ Build & Run

```bash
# Build the solution
dotnet build

# Run the application
dotnet run

# Or press F5 in Visual Studio
```

🎉 **Application launches!** Default credentials:
- **Email**: `admin@otfha.com`
- **Password**: `Admin@123`

---

## 📁 Project Structure

```
OTfhaDesktop/
├── OTfhaDesktop/                    # Main WPF Application
│   ├── App.xaml                     # Application entry point
│   ├── App.xaml.cs                  # App startup logic
│   │
│   ├── Views/                       # XAML Views
│   │   ├── MainWindow.xaml          # Main application window
│   │   ├── LoginView.xaml           # Login page
│   │   ├── DashboardView.xaml       # Dashboard
│   │   │
│   │   ├── Loans/                   # Loan management views
│   │   │   ├── LoanListView.xaml
│   │   │   ├── NewLoanView.xaml
│   │   │   ├── LoanDetailsView.xaml
│   │   │   └── LoanApprovalView.xaml
│   │   │
│   │   ├── Farmers/                 # Farmer management views
│   │   │   ├── FarmerListView.xaml
│   │   │   ├── FarmerProfileView.xaml
│   │   │   └── FarmerVerificationView.xaml
│   │   │
│   │   ├── Analytics/               # Analytics views
│   │   │   ├── DashboardView.xaml
│   │   │   ├── ReportsView.xaml
│   │   │   └── ChartsView.xaml
│   │   │
│   │   └── Settings/                # Settings views
│   │       ├── SettingsView.xaml
│   │       └── UserManagementView.xaml
│   │
│   ├── ViewModels/                  # MVVM ViewModels
│   │   ├── MainViewModel.cs
│   │   ├── LoginViewModel.cs
│   │   ├── DashboardViewModel.cs
│   │   │
│   │   ├── Loans/
│   │   │   ├── LoanListViewModel.cs
│   │   │   ├── NewLoanViewModel.cs
│   │   │   └── LoanDetailsViewModel.cs
│   │   │
│   │   ├── Farmers/
│   │   │   ├── FarmerListViewModel.cs
│   │   │   └── FarmerProfileViewModel.cs
│   │   │
│   │   └── Base/
│   │       └── ViewModelBase.cs     # Base ViewModel
│   │
│   ├── Models/                      # Data Models
│   │   ├── Loan.cs
│   │   ├── Farmer.cs
│   │   ├── User.cs
│   │   ├── PaymentSchedule.cs
│   │   └── CreditScore.cs
│   │
│   ├── Services/                    # Business Logic
│   │   ├── Interfaces/
│   │   │   ├── IAuthService.cs
│   │   │   ├── ILoanService.cs
│   │   │   ├── IFarmerService.cs
│   │   │   └── INavigationService.cs
│   │   │
│   │   ├── FirebaseAuthService.cs
│   │   ├── LoanService.cs
│   │   ├── FarmerService.cs
│   │   ├── NavigationService.cs
│   │   └── CreditScoringService.cs
│   │
│   ├── Stores/                      # State Management
│   │   ├── UserStore.cs
│   │   ├── LoanStore.cs
│   │   └── NavigationStore.cs
│   │
│   ├── Helpers/                     # Utility Classes
│   │   ├── FirebaseHelper.cs
│   │   ├── ValidationHelper.cs
│   │   ├── DateHelper.cs
│   │   └── CurrencyHelper.cs
│   │
│   ├── Converters/                  # XAML Converters
│   │   ├── BoolToVisibilityConverter.cs
│   │   ├── StatusToColorConverter.cs
│   │   └── DateFormatConverter.cs
│   │
│   ├── Resources/                   # Resources
│   │   ├── Styles/
│   │   │   ├── Colors.xaml
│   │   │   ├── Buttons.xaml
│   │   │   ├── TextBoxes.xaml
│   │   │   └── DataGrids.xaml
│   │   │
│   │   ├── Images/
│   │   └── Icons/
│   │
│   └── App.config                   # Application configuration
│
├── OTfhaDesktop.Tests/              # Unit Tests
│   ├── ViewModels/
│   ├── Services/
│   └── Helpers/
│
├── OTfhaDesktop.sln                 # Solution file
├── .gitignore
├── LICENSE
└── README.md                        # This file
```

---

## 🏗️ Architecture

### MVVM Pattern

```
┌─────────────┐         ┌──────────────┐         ┌─────────┐
│    View     │ ◄────── │  ViewModel   │ ◄────── │  Model  │
│   (XAML)    │         │   (C# Logic) │         │  (Data) │
└─────────────┘         └──────────────┘         └─────────┘
      │                        │                       │
      │                        │                       │
      └────── Data Binding ────┘                       │
                               │                       │
                               └──── Services ─────────┘
```

### Dependency Injection

```csharp
// App.xaml.cs
public partial class App : Application
{
    private readonly IServiceProvider _serviceProvider;

    public App()
    {
        var services = new ServiceCollection();
        
        // Register Services
        services.AddSingleton<IAuthService, FirebaseAuthService>();
        services.AddSingleton<ILoanService, LoanService>();
        services.AddSingleton<IFarmerService, FarmerService>();
        services.AddSingleton<INavigationService, NavigationService>();
        
        // Register Stores
        services.AddSingleton<UserStore>();
        services.AddSingleton<NavigationStore>();
        
        // Register ViewModels
        services.AddTransient<MainViewModel>();
        services.AddTransient<LoginViewModel>();
        services.AddTransient<DashboardViewModel>();
        
        _serviceProvider = services.BuildServiceProvider();
    }
}
```

### Firebase Integration

```csharp
// FirebaseHelper.cs
public class FirebaseHelper
{
    private readonly FirebaseApp _app;
    private readonly FirestoreDb _firestore;
    
    public FirebaseHelper()
    {
        _app = FirebaseApp.Create(new AppOptions
        {
            Credential = GoogleCredential.FromFile("firebase-config.json"),
            ProjectId = ConfigurationManager.AppSettings["FirebaseProjectId"]
        });
        
        _firestore = FirestoreDb.Create(_app.Options.ProjectId);
    }
    
    public async Task<T> GetDocumentAsync<T>(string collection, string id)
    {
        var docRef = _firestore.Collection(collection).Document(id);
        var snapshot = await docRef.GetSnapshotAsync();
        return snapshot.ConvertTo<T>();
    }
}
```

---

## 🔐 Firebase Setup

### Firestore Database Structure

```
users/
  {userId}/
    - email: string
    - name: string
    - role: "admin" | "loan_officer" | "accountant"
    - createdAt: timestamp

farmers/
  {farmerId}/
    - name: string
    - nationalId: string
    - phone: string
    - address: object
    - farmDetails: object
    - creditScore: number
    - verified: boolean
    - kycStatus: "pending" | "approved" | "rejected"

loans/
  {loanId}/
    - farmerId: string
    - amount: number
    - duration: number (months)
    - interestRate: number
    - status: "pending" | "approved" | "disbursed" | "repaying" | "completed"
    - applicationDate: timestamp
    - approvalDate: timestamp
    - paymentSchedule: array

payments/
  {paymentId}/
    - loanId: string
    - amount: number
    - dueDate: timestamp
    - paidDate: timestamp
    - status: "pending" | "paid" | "overdue"

documents/
  {documentId}/
    - farmerId: string
    - type: "id" | "land_deed" | "income_proof"
    - url: string
    - uploadDate: timestamp
```

### Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function hasRole(role) {
      return isAuthenticated() && 
             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == role;
    }
    
    // Users
    match /users/{userId} {
      allow read: if isAuthenticated();
      allow write: if hasRole('admin');
    }
    
    // Farmers
    match /farmers/{farmerId} {
      allow read: if isAuthenticated();
      allow create: if hasRole('loan_officer') || hasRole('admin');
      allow update: if hasRole('loan_officer') || hasRole('admin');
    }
    
    // Loans
    match /loans/{loanId} {
      allow read: if isAuthenticated();
      allow create: if hasRole('loan_officer') || hasRole('admin');
      allow update: if hasRole('loan_officer') || hasRole('admin');
    }
  }
}
```

---

## 🛠️ Development

### Development Environment

```bash
# Open in Visual Studio
start OTfhaDesktop.sln

# Or use VS Code with C# extension
code .
```

### Build Configurations

- **Debug** - Development build with debugging symbols
- **Release** - Optimized production build

```bash
# Debug build
dotnet build --configuration Debug

# Release build
dotnet build --configuration Release
```

### Running Tests

```bash
# Run all tests
dotnet test

# Run with coverage
dotnet test /p:CollectCoverage=true
```

### Code Style

- Follow C# coding conventions
- Use meaningful variable names
- Add XML documentation comments
- Keep methods small and focused
- Use async/await for I/O operations

---

## 📦 Build & Deployment

### Creating Release Build

```bash
# Build release version
dotnet build --configuration Release

# Publish self-contained
dotnet publish -c Release -r win-x64 --self-contained true
```

### Creating Installer

Using **Inno Setup**:

1. Install [Inno Setup](https://jrsoftware.org/isinfo.php)
2. Create `setup.iss` script:

```iss
[Setup]
AppName=O'TFha Desktop
AppVersion=1.0.0
DefaultDirName={pf}\OTfhaDesktop
DefaultGroupName=O'TFha
OutputDir=Output
OutputBaseFilename=OTfhaDesktop-Setup

[Files]
Source: "bin\Release\net6.0-windows\*"; DestDir: "{app}"; Flags: recursesubdirs

[Icons]
Name: "{group}\O'TFha Desktop"; Filename: "{app}\OTfhaDesktop.exe"
```

3. Compile installer:
```bash
iscc setup.iss
```

---

## 🚨 Troubleshooting

### Common Issues

**❌ Firebase connection error**
```
Problem: Cannot connect to Firebase

Solution:
1. Check internet connection
2. Verify Firebase configuration in App.config
3. Ensure Firebase project is active
4. Check firewall settings
```

**❌ NuGet package restore failed**
```
Problem: Package restore errors

Solution:
# Clear NuGet cache
dotnet nuget locals all --clear

# Restore packages
dotnet restore
```

**❌ XAML designer not loading**
```
Problem: XAML designer shows errors

Solution:
1. Clean and rebuild solution
2. Restart Visual Studio
3. Delete .vs folder
4. Rebuild project
```

**❌ Application crashes on startup**
```
Problem: App crashes immediately

Solution:
1. Check App.config for correct Firebase credentials
2. Verify all NuGet packages are installed
3. Check Windows Event Viewer for error details
4. Run in Debug mode to see exception
```

---

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

### How to Contribute

1. Fork the repository
2. Create a feature branch
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. Make your changes
4. Test thoroughly
5. Commit your changes
   ```bash
   git commit -m "Add: New loan approval feature"
   ```
6. Push to your fork
   ```bash
   git push origin feature/amazing-feature
   ```
7. Open a Pull Request

### Code Style Guidelines

- Follow [C# Coding Conventions](https://docs.microsoft.com/en-us/dotnet/csharp/fundamentals/coding-style/coding-conventions)
- Use meaningful names for variables and methods
- Add XML documentation for public APIs
- Keep methods under 50 lines
- Write unit tests for new features

### Pull Request Checklist

- [ ] Code follows project style guidelines
- [ ] All tests pass
- [ ] No compiler warnings
- [ ] Updated documentation if needed
- [ ] Added XML comments for new public APIs

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🆘 Need Help?

### Get Support

- 📧 **Email**: support@otfha.com
- 🐛 **Bug Reports**: [GitHub Issues](https://github.com/yourusername/otfha-desktop/issues)
- 📖 **Documentation**: [Wiki](https://github.com/yourusername/otfha-desktop/wiki)

### Useful Resources

- [WPF Documentation](https://docs.microsoft.com/en-us/dotnet/desktop/wpf/)
- [MVVM Pattern](https://docs.microsoft.com/en-us/dotnet/architecture/maui/mvvm)
- [Firebase for .NET](https://firebase.google.com/docs/admin/setup)
- [CommunityToolkit.Mvvm](https://docs.microsoft.com/en-us/dotnet/communitytoolkit/mvvm/)

---

<div align="center">

**Built with ❤️ for Egyptian Agricultural Finance**

[Download](https://github.com/yourusername/otfha-desktop/releases) • [Documentation](#-documentation) • [Report Bug](https://github.com/yourusername/otfha-desktop/issues) • [Request Feature](https://github.com/yourusername/otfha-desktop/issues)

⭐ **Star this repo if you find it helpful!**

</div>
