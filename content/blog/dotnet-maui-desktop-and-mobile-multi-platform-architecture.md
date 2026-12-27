---
title: "Multi-Platform Desktop & Mobile App Development with .NET MAUI: One C# Codebase for Windows, macOS, iOS & Android"
seoTitle: ".NET MAUI for Desktop & Mobile: One C# Codebase"
description: "Lessons from shipping .NET MAUI apps to the Microsoft Store, Google Play and Apple App Store while sharing most of the C# code across desktop and mobile."
date: "2026-11-02"
author: "Ojas Technologies"
tags: [".NET MAUI", "Multi-Platform", "Desktop Apps", "Mobile Development", ".NET"]
readingTime: "9 min read"
---

When most people hear "cross-platform app development," they think only of **iOS and Android phones**. Yet in healthcare clinics, logistics hubs, legal practices, field operations, and enterprise back offices, **staff sit at Windows and macOS desktops all day while customers or field workers use Android and iOS phones**.

Maintaining separate Electron/WPF desktop teams, Swift iOS teams, and Kotlin Android teams triples engineering cost and guarantees feature drift. That is exactly why **.NET MAUI (Multi-platform App UI)** has become a strategic advantage in modern .NET, including the current `.NET 10 LTS`: **one C# solution targeting native Windows (WinUI 3), macOS (Mac Catalyst), iOS, and Android** — sharing domain models, authentication, offline SQLite sync, and real-time SignalR clients directly with your ASP.NET Core backend.

At **Ojas Technologies**, we've shipped production `.NET MAUI` applications across **both desktop and mobile stores** — including **[SearchMED Scheduler](https://apps.microsoft.com/detail/9pfdtw1mmhz6?hl=en-US&gl=US&ocid=pdpshare)** (Windows desktop app on the Microsoft Store for clinic scheduling and encrypted patient records) and **[SearchMED Patient Portal](https://play.google.com/store/apps/details?id=com.searchmed.portal&pli=1)** (live on Google Play and the Apple App Store). Here is the architecture that works in production.

## Why .NET MAUI Shines When You Need Both Desktop and Mobile

We build with **both `.NET MAUI` and `React Native`**, choosing each where it excels (see our [React Native vs .NET MAUI comparison](/blog/react-native-vs-dotnet-maui-comparison)). When your roadmap includes **Windows or macOS desktop alongside mobile** — or your backend already runs on `.NET (dotnet)` — `.NET MAUI` offers capabilities few frameworks match:

| Capability | .NET MAUI (.NET 10) | React Native | Electron / Web Wrapper |
| :--- | :--- | :--- | :--- |
| **Native Targets From One Project** | **iOS, Android, Windows (WinUI 3), macOS** | iOS & Android (desktop via community forks) | Windows, macOS, Linux (desktop only) |
| **Shared DTOs & Validation With .NET API** | **100% shared C# class libraries** | Duplicate TypeScript types / OpenAPI codegen | Duplicate TypeScript types |
| **Memory Footprint on Desktop** | Lean native WinUI 3 / Catalyst controls | N/A | Heavy bundled Chromium (`250MB+` RAM) |
| **Offline Encrypted SQLite + Background Sync** | Mature `sqlite-net-pcl` / EF Core + SQLCipher | Mature native modules | Limited browser/Node storage |
| **Blazor Hybrid Option (Share Web UI Too)** | **Built-in `BlazorWebView` for desktop + mobile + web** | Separate React DOM vs React Native primitives | Same web UI, no native mobile |

## Sharing Most of Your Code While Respecting Desktop vs. Mobile UX

A common mistake in multi-platform projects is forcing a narrow phone screen layout onto a 24-inch Windows clinic monitor. **Share the architecture, not the screen layouts:**

```text
YourProduct.sln
├── src/
│   ├── YourProduct.Contracts/        # Shared C# DTOs, enums & FluentValidation (used by ASP.NET API too!)
│   ├── YourProduct.Core/             # Offline SQLite store, SignalR hub client, OpenIdDict auth, sync engine
│   ├── YourProduct.ViewModels/       # CommunityToolkit.Mvvm state, commands & error handling
│   └── YourProduct.App/              # .NET MAUI app host
│       ├── Views/Mobile/             # Bottom-tab thumb-friendly shells for iOS & Android
│       ├── Views/Desktop/            # Multi-pane calendar, keyboard shortcuts & data grids for Windows/macOS
│       └── Platforms/                # Thin native hooks (biometrics, push notifications, window tray, printing)
```

Using `OnIdiom` (`Phone`, `Tablet`, `Desktop`) or dedicated desktop vs. mobile Shell routes lets a clinic receptionist drag-and-drop appointments across a 5-column week calendar with keyboard shortcuts on Windows while a patient books that exact slot on an iPhone or Android screen — **powered by the exact same `AppointmentSyncService` in C#**.

## Offline-First SQLite + Cloud Sync Pattern

Clinic Wi-Fi drops and mobile commuters enter subways. Production `.NET MAUI` apps should read from a local encrypted **SQLite** database first and synchronize mutations asynchronously:

```csharp
public sealed class OfflineFirstScheduleRepository(
    ISqliteConnectionFactory localDb,
    IScheduleApiClient remoteApi,
    IConnectivity connectivity)
{
    public async Task<IReadOnlyList<AppointmentItem>> GetDayScheduleAsync(DateOnly date, CancellationToken ct)
    {
        var conn = await localDb.GetEncryptedConnectionAsync(ct);
        var cached = await conn.Table<AppointmentEntity>()
            .Where(a => a.LocalDate == date)
            .OrderBy(a => a.StartUtc)
            .ToListAsync();

        if (connectivity.NetworkAccess == NetworkAccess.Internet)
        {
            _ = RefreshFromServerInBackgroundAsync(date);
        }

        return cached.Select(AppointmentItem.FromEntity).ToList();
    }
}
```

Pairing local SQLite reads with **Azure SignalR** push invalidation gives users `< 16ms` screen transitions offline and instant live updates across Windows desktop, Blazor web, Android, and iOS whenever an appointment changes.

## Blazor Hybrid: When to Share UI Components Between Web, Desktop & Mobile

If you already operate a **Blazor** web portal (for example, a provider or admin dashboard) and need an installable offline-capable **Windows / macOS desktop app**, **.NET MAUI Blazor Hybrid** embeds Razor components directly inside a native `.NET MAUI` desktop window — running C# natively in-process (not WebAssembly!) with full access to local file systems, USB/serial medical or POS hardware, encrypted SQLite, and Microsoft Store auto-updates.

## Shipping Cleanly to Microsoft Store, Google Play & Apple App Store

Multi-platform CI/CD is where experienced `.NET MAUI` teams save months of trial and error:

- **Windows (Microsoft Store / MSIX):** Code-signed MSIX packages via GitHub Actions `windows-latest` runners, declaring `.NET Desktop Runtime` dependencies cleanly for one-click clinic installs.
- **Android (Google Play / AAB):** AOT / Startup Tracing profile optimization, R8 shrinking, 16 KB page-size alignment compliance, and automated Play Console internal-track releases.
- **iOS & macOS (App Store / TestFlight):** Automated provisioning profiles via App Store Connect API keys on `macos-latest` runners, handling privacy manifests (`PrivacyInfo.xcprivacy`) and push entitlements cleanly.

## Build Your Multi-Platform Mobile & Desktop Product With Ojas

Whether you need a **.NET MAUI desktop and mobile ecosystem** tightly integrated with a `.NET (dotnet)` & Azure backend, or a high-velocity **React Native** consumer mobile app, our Kathmandu team has shipped both to global app stores.

→ [See SearchMED Desktop, Provider & Mobile apps in our portfolio](/portfolio)  
→ [Hire dedicated .NET MAUI & React Native engineers](/hire-developers)  
→ [Discuss your multi-platform roadmap with us](/contact)
