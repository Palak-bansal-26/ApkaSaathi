## 1. Architecture design

```mermaid
graph TD
    A[User Browser] --> B[Next.js Frontend]
    B --> C[Google OAuth]
    B --> D[Supabase Auth]
    B --> E[API Routes]
    E --> F[Emergency Contact Service]
    E --> G[SOS Alert Service]
    E --> H[Supabase Database]
    
    F --> H
    G --> H
    G --> I[Phone Call Service]
    
    subgraph "Frontend Layer"
        B
    end
    
    subgraph "Authentication Layer"
        C
        D
    end
    
    subgraph "API Layer (Next.js)"
        E
        F
        G
    end
    
    subgraph "Data Layer"
        H
    end
    
    subgraph "External Services"
        I
    end
```

## 2. Technology Description

- **Frontend**: Next.js@14 + TypeScript + TailwindCSS
- **Initialization Tool**: create-next-app
- **Backend**: Next.js API Routes (serverless functions)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Google OAuth via NextAuth.js
- **Phone Integration**: Twilio API for emergency calls
- **Real-time**: Supabase Realtime for live updates

## 3. Route definitions

| Route | Purpose |
|-------|---------|
| / | Home page with hero section and feature overview |
| /login | Google OAuth login with Parent/Child role selection |
| /dashboard/parent | Parent dashboard with SOS button and emergency contacts |
| /dashboard/child | Child dashboard with view-only household status |
| /api/auth/* | Google OAuth authentication via NextAuth.js |
| /api/emergency-contacts | CRUD operations for emergency contacts |
| /api/sos/trigger | Trigger SOS emergency calls to all contacts |
| /api/household/status | Get current household monitoring status |
| /api/alerts | Alert management and notifications |

## 4. API definitions

### 4.1 Google OAuth Authentication API

```
GET /api/auth/signin/google
```

Redirects to Google OAuth consent screen with role selection parameter.

Request Parameters:
| Param Name | Param Type | isRequired | Description |
|------------|-------------|-------------|-------------|
| role | string | true | User role: "parent" or "child" |
| callbackUrl | string | false | Redirect URL after authentication |

Response: Redirect to Google OAuth or error page.

### 4.2 Emergency Contacts API

```
POST /api/emergency-contacts
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|-------------|-------------|-------------|
| name | string | true | Contact name |
| phone_number | string | true | Phone number in E.164 format |
| relationship | string | false | Relationship to user |

Response:
| Param Name | Param Type | Description |
|------------|-------------|-------------|
| id | string | Unique contact identifier |
| name | string | Contact name |
| phone_number | string | Formatted phone number |
| relationship | string | Relationship type |
| created_at | timestamp | Creation timestamp |

Example:
```json
{
  "name": "John Smith",
  "phone_number": "+1234567890",
  "relationship": "Son"
}
```

### 4.3 SOS Trigger API

```
POST /api/sos/trigger
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|-------------|-------------|-------------|
| household_id | string | true | Household identifier |
| location | object | false | GPS coordinates if available |
| message | string | false | Optional emergency message |

Response:
| Param Name | Param Type | Description |
|------------|-------------|-------------|
| success | boolean | Whether calls were initiated successfully |
| contacts_called | number | Number of emergency contacts called |
| call_ids | array | Twilio call session IDs |
| timestamp | timestamp | When SOS was triggered |

Example:
```json
{
  "household_id": "home_abc123",
  "location": {
    "latitude": 40.7128,
    "longitude": -74.0060
  },
  "message": "Emergency at home"
}
```

### 4.4 Household Status API

```
GET /api/household/status
```

Request Parameters:
| Param Name | Param Type | isRequired | Description |
|------------|-------------|-------------|-------------|
| household_id | string | true | Household identifier |

Response:
| Param Name | Param Type | Description |
|------------|-------------|-------------|
| status | string | Current status: "normal", "warning", "emergency" |
| last_activity | timestamp | Timestamp of last detected activity |
| emergency_contacts | array | List of active emergency contacts |
| sos_enabled | boolean | Whether SOS functionality is available |

Example Response:
```json
{
  "status": "normal",
  "last_activity": "2024-02-07T14:30:00Z",
  "emergency_contacts": [
    {
      "id": "contact_123",
      "name": "John Smith",
      "phone_number": "+1234567890",
      "relationship": "Son"
    }
  ],
  "sos_enabled": true
}
```

## 5. Server architecture diagram

```mermaid
graph TD
    A[Next.js API Routes] --> B[Data Generator Service]
    A --> C[ML Anomaly Detection Service]
    A --> D[Alert Management Service]
    
    B --> E[Supabase Client]
    C --> E
    D --> E
    
    C --> F[TensorFlow.js Model]
    D --> G[Notification Service]
    
    subgraph "Service Layer"
        B
        C
        D
    end
    
    subgraph "Data Access Layer"
        E
    end
    
    subgraph "External Integrations"
        F
        G
    end
```

## 6. Data model

### 6.1 Data model definition

```mermaid
erDiagram
    USER ||--o{ HOUSEHOLD : manages
    USER ||--o{ EMERGENCY_CONTACT : manages
    HOUSEHOLD ||--o{ HOUSEHOLD_ACTIVITY : has
    HOUSEHOLD ||--o{ ALERT : triggers
    
    USER {
        string id PK
        string email UK
        string name
        string role
        string google_id UK
        timestamp created_at
    }
    
    HOUSEHOLD {
        string id PK
        string user_id FK
        string name
        string address
        timestamp created_at
    }
    
    EMERGENCY_CONTACT {
        string id PK
        string user_id FK
        string name
        string phone_number
        string relationship
        boolean is_active
        timestamp created_at
    }
    
    HOUSEHOLD_ACTIVITY {
        string id PK
        string household_id FK
        timestamp timestamp
        string status
        json metadata
        timestamp created_at
    }
    
    ALERT {
        string id PK
        string household_id FK
        string type
        string level
        string message
        timestamp triggered_at
        boolean acknowledged
        timestamp acknowledged_at
        string acknowledged_by
    }
```

### 6.2 Data Definition Language

**Users Table**
```sql
-- create table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('parent', 'child')),
    google_id VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_google_id ON users(google_id);
CREATE INDEX idx_users_role ON users(role);

-- grant permissions
GRANT SELECT ON users TO anon;
GRANT ALL PRIVILEGES ON users TO authenticated;
```

**Households Table**
```sql
-- create table
CREATE TABLE households (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create indexes
CREATE INDEX idx_households_user_id ON households(user_id);
CREATE INDEX idx_households_created_at ON households(created_at DESC);

-- grant permissions
GRANT SELECT ON households TO anon;
GRANT ALL PRIVILEGES ON households TO authenticated;
```

**Emergency Contacts Table**
```sql
-- create table
CREATE TABLE emergency_contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    relationship VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create indexes
CREATE INDEX idx_emergency_contacts_user_id ON emergency_contacts(user_id);
CREATE INDEX idx_emergency_contacts_active ON emergency_contacts(user_id) WHERE is_active = TRUE;

-- grant permissions
GRANT SELECT ON emergency_contacts TO anon;
GRANT ALL PRIVILEGES ON emergency_contacts TO authenticated;
```

**Household Activity Table**
```sql
-- create table
CREATE TABLE household_activity (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    household_id UUID NOT NULL REFERENCES households(id) ON DELETE CASCADE,
    timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
    status VARCHAR(50) NOT NULL,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create indexes
CREATE INDEX idx_household_activity_household_timestamp ON household_activity(household_id, timestamp DESC);
CREATE INDEX idx_household_activity_status ON household_activity(household_id, status);

-- grant permissions
GRANT SELECT ON household_activity TO anon;
GRANT ALL PRIVILEGES ON household_activity TO authenticated;
```

**Alerts Table**
```sql
-- create table
CREATE TABLE alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    household_id UUID NOT NULL REFERENCES households(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL,
    level VARCHAR(20) NOT NULL CHECK (level IN ('info', 'warning', 'emergency')),
    message TEXT NOT NULL,
    triggered_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    acknowledged BOOLEAN DEFAULT FALSE,
    acknowledged_at TIMESTAMP WITH TIME ZONE,
    acknowledged_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create indexes
CREATE INDEX idx_alerts_household_triggered ON alerts(household_id, triggered_at DESC);
CREATE INDEX idx_alerts_unacknowledged ON alerts(household_id) WHERE acknowledged = FALSE;
CREATE INDEX idx_alerts_level ON alerts(household_id, level);

-- grant permissions
GRANT SELECT ON alerts TO anon;
GRANT ALL PRIVILEGES ON alerts TO authenticated;
```