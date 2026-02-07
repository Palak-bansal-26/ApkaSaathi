## 1. Product Overview
HomePulse is a privacy-first home safety monitoring system that transforms everyday electricity patterns into behavioral signals to detect emergencies for elderly parents and individuals living alone. The system combines passive monitoring with immediate emergency response through an SOS button and community-based alerts.

The product addresses the growing safety gap faced by geographically separated families, where missed calls and unread messages can delay critical help, by providing non-intrusive monitoring and rapid emergency response capabilities.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Parent | Google OAuth (Gmail) | Full access to Parent Dashboard, SOS emergency button, emergency contact management |
| Child | Google OAuth (Gmail) | View household status, receive alerts, limited configuration |

### 2.2 Feature Module
HomePulse requirements consist of the following main pages:
1. **Home Page**: Beautiful hero section with related images, feature overview, call-to-action for login.
2. **Login Page**: Google OAuth integration for Parent or Child role selection.
3. **Parent Dashboard**: SOS emergency button, emergency contact management, household monitoring overview.
4. **Child Dashboard**: Household status view, alert notifications, limited settings.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home Page | Hero Section | Beautiful imagery showcasing elderly care and home safety, compelling headline and subtext about transforming silence into awareness. |
| Home Page | Feature Overview | Highlight key benefits: privacy-first monitoring, SOS emergency response, community support. |
| Home Page | Call-to-Action | Prominent login button leading to Google OAuth authentication. |
| Login Page | Google OAuth | Seamless Gmail-based authentication with role selection (Parent/Child). |
| Login Page | Role Selection | Clear distinction between Parent (full access) and Child (view-only) roles. |
| Parent Dashboard | SOS Emergency Button | Large, prominent red button that immediately calls all emergency contacts when pressed. |
| Parent Dashboard | Emergency Contacts | Add, edit, and manage emergency contact phone numbers with names and relationships. |
| Parent Dashboard | Quick Status | Current household status indicator and recent activity summary. |
| Parent Dashboard | Monitoring Overview | Basic electricity usage visualization and anomaly alerts. |
| Child Dashboard | Household Status | View-only display of current household status and recent alerts. |
| Child Dashboard | Alert Notifications | Receive and acknowledge alert notifications. |
| Child Dashboard | Limited Settings | Basic notification preferences and profile management. |

## 3. Core Process

### Parent Flow
1. User authenticates with Google OAuth and selects Parent role
2. System creates Parent profile and household association
3. Parent accesses dashboard with full functionality
4. Parent adds emergency contacts with phone numbers
5. Parent can press SOS button to immediately call all emergency contacts
6. System monitors household electricity usage patterns in background
7. Parent receives alerts for detected anomalies and emergencies
8. Parent can acknowledge alerts and manage emergency contacts

### Child Flow
1. User authenticates with Google OAuth and selects Child role
2. System creates Child profile with household association
3. Child accesses view-only dashboard showing household status
4. Child receives alert notifications for emergencies
5. Child can acknowledge alerts but cannot modify system settings
6. Child cannot access SOS button or emergency contact management

```mermaid
graph TD
    A[Home Page] --> B[Login with Google]
    B --> C{Role Selection}
    C -->|Parent| D[Parent Dashboard]
    C -->|Child| E[Child Dashboard]
    D --> F[SOS Emergency Button]
    D --> G[Emergency Contacts Management]
    D --> H[Household Monitoring]
    F --> I[Call Emergency Contacts]
    G --> J[Add/Edit Contacts]
    H --> K[Receive Alerts]
    E --> L[View Household Status]
    E --> M[Receive Notifications]
    E --> N[Acknowledge Alerts]
```

## 4. User Interface Design

### 4.1 Design Style
- **Primary Colors**: Deep blue (#1E3A8A) for primary actions, soft green (#10B981) for normal status
- **Secondary Colors**: Amber (#F59E0B) for warnings, red (#EF4444) for emergencies and SOS button
- **Button Style**: Rounded corners with subtle shadows, SOS button uses large filled style with emergency red
- **Font**: Inter for body text, Roboto Mono for data values and timestamps
- **Layout Style**: Clean, card-based dashboard with prominent SOS button placement
- **Icons**: Feather Icons for consistency, emergency icons for SOS functionality

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home Page | Hero Section | Full-width banner with elderly care imagery, warm color palette, compelling headline text about safety and awareness. |
| Home Page | Feature Cards | Three-column layout highlighting privacy-first monitoring, SOS emergency response, and community support features. |
| Login Page | Google Sign-In | Prominent "Continue with Google" button, clear role selection radio buttons for Parent/Child. |
| Parent Dashboard | SOS Button | Large red emergency button (minimum 120px diameter) positioned top-center for immediate access, with pulse animation when pressed. |
| Parent Dashboard | Emergency Contacts | Clean list view with add contact button, edit/delete actions, phone number display with call icons. |
| Parent Dashboard | Status Overview | Simple card-based layout showing current household status with color-coded indicators. |
| Child Dashboard | Status View | Read-only version of status cards with notification badge for new alerts. |

### 4.3 Responsiveness
Desktop-first design approach with full mobile adaptation. Parent Dashboard prioritizes SOS button visibility on all screen sizes with thumb-friendly placement. Mobile optimization ensures emergency button remains easily accessible with minimum 44px touch targets. Responsive grid system adapts from single column mobile to multi-column desktop layouts.

### 4.4 3D Scene Guidance
Not applicable - this is a data visualization dashboard without 3D elements.