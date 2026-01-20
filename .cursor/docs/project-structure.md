# Oura Health Dashboard - Project Structure

## Overview

This is a **Next.js 16** health metrics dashboard application inspired by the Oura Ring interface. The application displays various health metrics including readiness scores, sleep data, activity tracking, heart rate, HRV (Heart Rate Variability), and body temperature.

## Technology Stack

- **Framework**: Next.js 16.1.4 (App Router)
- **React**: 19.2.3
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Charts**: Recharts 3.6.0
- **Icons**: Lucide React 0.562.0
- **Fonts**: Outfit (primary), JetBrains Mono (monospace)

## Project Architecture

```mermaid
graph TB
    subgraph "Next.js App Router"
        Root[Root Layout<br/>layout.tsx]
        Home[Home Page<br/>page.tsx<br/>redirects to /today]
    end
    
    subgraph "Pages"
        Today[Today Page<br/>/today]
        History[History Page<br/>/history]
        Recommendations[Recommendations<br/>/recommendations]
        Settings[Settings<br/>/settings]
        Help[Help<br/>/help]
    end
    
    subgraph "Components"
        Sidebar[Sidebar<br/>Navigation]
        Dashboard[Dashboard<br/>Unused Component]
        ScoreRing[ScoreRing<br/>Circular Score Display]
        TrendChart[TrendChart<br/>Line Chart Component]
    end
    
    subgraph "Widgets"
        Readiness[ReadinessWidget]
        Sleep[SleepWidget]
        Activity[ActivityWidget]
        HeartRate[HeartRateWidget]
        HRV[HRVWidget]
        Temperature[TemperatureWidget]
    end
    
    Root --> Home
    Root --> Sidebar
    Root --> Today
    Root --> History
    Root --> Recommendations
    Root --> Settings
    Root --> Help
    
    Today --> Readiness
    Today --> Sleep
    Today --> Activity
    Today --> HeartRate
    Today --> HRV
    Today --> Temperature
    
    Readiness --> ScoreRing
    Sleep --> ScoreRing
    Activity --> ScoreRing
    HeartRate --> ScoreRing
    HRV --> ScoreRing
    Temperature --> ScoreRing
    
    History --> TrendChart
    
    style Root fill:#00d4aa,stroke:#00b894,stroke-width:3px,color:#000
    style Today fill:#1e1e1e,stroke:#2a2a2a,stroke-width:2px,color:#fff
    style History fill:#1e1e1e,stroke:#2a2a2a,stroke-width:2px,color:#fff
    style Sidebar fill:#1e1e1e,stroke:#2a2a2a,stroke-width:2px,color:#fff
    style ScoreRing fill:#00d4aa,stroke:#00b894,stroke-width:2px,color:#000
    style TrendChart fill:#00d4aa,stroke:#00b894,stroke-width:2px,color:#000
```

## File Structure

```mermaid
graph LR
    subgraph "Root Directory"
        Root[o-1-20-201/]
    end
    
    subgraph "App Directory"
        App[app/]
        Layout[layout.tsx]
        HomePage[page.tsx]
        Globals[globals.css]
        
        subgraph "Pages"
            TodayDir[today/page.tsx]
            HistoryDir[history/page.tsx]
            RecDir[recommendations/page.tsx]
            SettingsDir[settings/page.tsx]
            HelpDir[help/page.tsx]
        end
        
        subgraph "Components"
            CompDir[components/]
            SidebarFile[Sidebar.tsx]
            DashboardFile[Dashboard.tsx]
            ScoreRingFile[ScoreRing.tsx]
            TrendChartFile[TrendChart.tsx]
            
            subgraph "Widgets"
                WidgetDir[widgets/]
                ReadinessFile[ReadinessWidget.tsx]
                SleepFile[SleepWidget.tsx]
                ActivityFile[ActivityWidget.tsx]
                HeartRateFile[HeartRateWidget.tsx]
                HRVFile[HRVWidget.tsx]
                TempFile[TemperatureWidget.tsx]
            end
        end
    end
    
    subgraph "Config Files"
        Package[package.json]
        TSConfig[tsconfig.json]
        NextConfig[next.config.ts]
        Tailwind[postcss.config.mjs]
    end
    
    subgraph "Scripts"
        GetCommits[get_commits.py]
        GetGHCommits[get_github_commits.py]
    end
    
    Root --> App
    Root --> Package
    Root --> TSConfig
    Root --> NextConfig
    Root --> Tailwind
    Root --> GetCommits
    Root --> GetGHCommits
    
    App --> Layout
    App --> HomePage
    App --> Globals
    App --> TodayDir
    App --> HistoryDir
    App --> RecDir
    App --> SettingsDir
    App --> HelpDir
    App --> CompDir
    
    CompDir --> SidebarFile
    CompDir --> DashboardFile
    CompDir --> ScoreRingFile
    CompDir --> TrendChartFile
    CompDir --> WidgetDir
    
    WidgetDir --> ReadinessFile
    WidgetDir --> SleepFile
    WidgetDir --> ActivityFile
    WidgetDir --> HeartRateFile
    WidgetDir --> HRVFile
    WidgetDir --> TempFile
    
    style App fill:#00d4aa,stroke:#00b894,stroke-width:3px,color:#000
    style CompDir fill:#1e1e1e,stroke:#2a2a2a,stroke-width:2px,color:#fff
    style WidgetDir fill:#1e1e1e,stroke:#2a2a2a,stroke-width:2px,color:#fff
```

## Component Hierarchy

```mermaid
graph TD
    RootLayout[RootLayout<br/>layout.tsx]
    
    RootLayout --> Sidebar[Sidebar<br/>Fixed Navigation]
    RootLayout --> MainContent[Main Content Area<br/>ml-64]
    
    MainContent --> HomePage[Home Page<br/>Redirects to /today]
    MainContent --> TodayPage[Today Page<br/>/today]
    MainContent --> HistoryPage[History Page<br/>/history]
    MainContent --> RecommendationsPage[Recommendations<br/>/recommendations]
    MainContent --> SettingsPage[Settings<br/>/settings]
    MainContent --> HelpPage[Help<br/>/help]
    
    TodayPage --> ReadinessWidget[ReadinessWidget]
    TodayPage --> SleepWidget[SleepWidget]
    TodayPage --> ActivityWidget[ActivityWidget]
    TodayPage --> HeartRateWidget[HeartRateWidget]
    TodayPage --> HRVWidget[HRVWidget]
    TodayPage --> TemperatureWidget[TemperatureWidget]
    
    ReadinessWidget --> ScoreRing[ScoreRing Component]
    SleepWidget --> ScoreRing
    ActivityWidget --> ScoreRing
    HeartRateWidget --> ScoreRing
    HRVWidget --> ScoreRing
    TemperatureWidget --> ScoreRing
    
    HistoryPage --> TrendChart[TrendChart Component<br/>Uses Recharts]
    
    Sidebar --> NavLinks[Navigation Links<br/>Today, History, Recommendations,<br/>Settings, Help]
    
    style RootLayout fill:#00d4aa,stroke:#00b894,stroke-width:3px,color:#000
    style Sidebar fill:#1e1e1e,stroke:#2a2a2a,stroke-width:2px,color:#fff
    style TodayPage fill:#1e1e1e,stroke:#2a2a2a,stroke-width:2px,color:#fff
    style ScoreRing fill:#00d4aa,stroke:#00b894,stroke-width:2px,color:#000
    style TrendChart fill:#00d4aa,stroke:#00b894,stroke-width:2px,color:#000
```

## Routing Structure

```mermaid
graph LR
    Root[/]
    Root -->|redirects| Today[/today]
    
    Today --> TodayPage[Today Page<br/>Shows all health widgets]
    
    History[/history] --> HistoryPage[History Page<br/>Shows trends and stats]
    
    Recommendations[/recommendations] --> RecPage[Recommendations Page]
    
    Settings[/settings] --> SettingsPage[Settings Page]
    
    Help[/help] --> HelpPage[Help Page]
    
    Sidebar[Sidebar Navigation] -->|links| Today
    Sidebar -->|links| History
    Sidebar -->|links| Recommendations
    Sidebar -->|links| Settings
    Sidebar -->|links| Help
    
    style Root fill:#00d4aa,stroke:#00b894,stroke-width:3px,color:#000
    style Today fill:#1e1e1e,stroke:#2a2a2a,stroke-width:2px,color:#fff
    style History fill:#1e1e1e,stroke:#2a2a2a,stroke-width:2px,color:#fff
    style Sidebar fill:#1e1e1e,stroke:#2a2a2a,stroke-width:2px,color:#fff
```

## Data Flow

```mermaid
graph TB
    subgraph "Current State - Mock Data"
        MockData[Mock Data<br/>Hardcoded in Components]
    end
    
    subgraph "Widget Components"
        Readiness[ReadinessWidget<br/>score: 85]
        Sleep[SleepWidget<br/>score: 78]
        Activity[ActivityWidget<br/>score: 92]
        HeartRate[HeartRateWidget]
        HRV[HRVWidget]
        Temperature[TemperatureWidget]
    end
    
    subgraph "Display Components"
        ScoreRing[ScoreRing<br/>Receives score prop<br/>Renders circular progress]
        TrendChart[TrendChart<br/>Receives data array<br/>Renders line chart]
    end
    
    MockData --> Readiness
    MockData --> Sleep
    MockData --> Activity
    MockData --> HeartRate
    MockData --> HRV
    MockData --> Temperature
    
    Readiness --> ScoreRing
    Sleep --> ScoreRing
    Activity --> ScoreRing
    HeartRate --> ScoreRing
    HRV --> ScoreRing
    Temperature --> ScoreRing
    
    HistoryPage[History Page] --> TrendChart
    
    style MockData fill:#f39c12,stroke:#e67e22,stroke-width:2px,color:#000
    style ScoreRing fill:#00d4aa,stroke:#00b894,stroke-width:2px,color:#000
    style TrendChart fill:#00d4aa,stroke:#00b894,stroke-width:2px,color:#000
```

## Key Components

### ScoreRing Component
- **Purpose**: Displays a circular progress ring with a score
- **Props**: 
  - `score`: number (0-100)
  - `maxScore`: number (default: 100)
  - `size`: number (default: 120)
  - `strokeWidth`: number (default: 8)
  - `color`: string (optional, defaults to status-based color)
- **Features**: 
  - Color changes based on score (green ≥80, yellow ≥60, red <60)
  - Animated transitions
  - Glow effect on the ring

### TrendChart Component
- **Purpose**: Displays line charts for historical data
- **Props**:
  - `data`: Array of `{value: number, time?: string}`
  - `color`: string (default: "#00d4aa")
  - `height`: number (default: 40)
- **Technology**: Uses Recharts library

### Widget Components
All widgets follow a similar structure:
- Card-based layout with rounded corners
- Header with title and status/date
- ScoreRing component for main metric
- Additional metrics displayed below

**Widget Types**:
1. **ReadinessWidget**: Overall readiness score (85), includes Sleep, Activity, HRV sub-metrics
2. **SleepWidget**: Sleep score (78), shows Deep, REM, Light sleep breakdown
3. **ActivityWidget**: Activity score (92), displays Steps, Calories, Active Time
4. **HeartRateWidget**: Heart rate metrics
5. **HRVWidget**: Heart Rate Variability metrics
6. **TemperatureWidget**: Body temperature metrics

## Styling System

### CSS Variables (Dark Mode)
```css
--background: #121212
--foreground: #ededed
--oura-teal: #00d4aa (primary accent)
--oura-teal-dark: #00b894
--card-bg: #1e1e1e
--card-border: #2a2a2a
--text-muted: #a0a0a0
--text-primary: #ffffff
```

### Fonts
- **Primary**: Outfit (weights: 400, 500, 600, 700)
- **Monospace**: JetBrains Mono

## Python Scripts

### get_commits.py
- Fetches git commits from the last week
- Uses GitHub CLI (`gh`) if available, falls back to `git log`
- Outputs commit information in JSON format

### get_github_commits.py
- More robust version of commit fetching
- Better error handling
- Formats output with commit SHA, author, date, and message

## Development Notes

### Current State
- All data is **mock/hardcoded** - no API integration yet
- Dashboard component exists but is not used (Today page uses widgets directly)
- Uses Next.js App Router with client components (`"use client"`)
- Dark mode styling throughout

### Future Enhancements
- API integration for real health data
- Data persistence layer
- User authentication
- Real-time data updates
- More detailed historical views
- Export functionality

## Build & Run

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The application runs on `http://localhost:3000` by default.
