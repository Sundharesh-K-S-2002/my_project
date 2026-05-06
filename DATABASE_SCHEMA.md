# VDR Pro - Database Schema

## Database Overview
This document contains the complete database schema for the VDR Pro application, including all tables, relationships, and constraints.

---

## ER Diagram

```mermaid
erDiagram
    USERS ||--o{ ORGANIZATIONS : "owns"
    USERS ||--o{ SUBSCRIPTIONS : "subscribes"
    USERS ||--o{ FOLDERS : "creates"
    USERS ||--o{ DOCUMENTS : "uploads"
    USERS ||--o{ PERMISSIONS : "grants"
    USERS ||--o{ AUDIT_LOGS : "performs"
    USERS ||--o{ INVITATIONS : "sends"
    USERS ||--o{ USER_ROLES : "has"
    
    ORGANIZATIONS ||--o{ FOLDERS : "contains"
    ORGANIZATIONS ||--o{ DOCUMENTS : "stores"
    ORGANIZATIONS ||--o{ PLANS : "subscribes"
    ORGANIZATIONS ||--o{ MEMBERS : "has"
    
    PLANS ||--o{ SUBSCRIPTIONS : "defines"
    
    FOLDERS ||--o{ DOCUMENTS : "contains"
    FOLDERS ||--o{ PERMISSIONS : "uses"
    
    DOCUMENTS ||--o{ PERMISSIONS : "uses"
    DOCUMENTS ||--o{ AUDIT_LOGS : "tracked"
    
    ROLES ||--o{ USER_ROLES : "assigned"
    ROLES ||--o{ ROLE_PERMISSIONS : "defines"
    
    INVITATIONS ||--o{ MEMBERS : "creates"
```

---

## Tables

### 1. USERS
Core user table with authentication details.

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    avatar_url TEXT,
    email_verified BOOLEAN DEFAULT FALSE,
    email_verified_at TIMESTAMP,
    otp_code VARCHAR(6),
    otp_expires_at TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_is_active ON users(is_active);
```

### 2. ORGANIZATIONS
Company/organization information.

```sql
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    domain VARCHAR(255) UNIQUE,
    logo_url TEXT,
    website VARCHAR(255),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    postal_code VARCHAR(20),
    phone VARCHAR(20),
    tax_id VARCHAR(50),
    industry VARCHAR(100),
    employee_count INT,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);

CREATE INDEX idx_organizations_owner_id ON organizations(owner_id);
CREATE INDEX idx_organizations_domain ON organizations(domain);
```

### 3. PLANS
Subscription plan details.

```sql
CREATE TABLE plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    price INT NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    billing_cycle VARCHAR(20) DEFAULT 'monthly',
    max_users INT,
    max_storage_gb INT,
    max_projects INT,
    features JSONB,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO plans (name, price, max_users, max_storage_gb, max_projects, features) VALUES
('starter', 499, 5, 1, 1, '{"features": ["basic_storage", "5_users", "api_access"]}'),
('pro', 1499, 10, 10, 1, '{"features": ["advanced_storage", "10_users", "api_access", "priority_support"]}'),
('premium', 4999, 999999, 100, 5, '{"features": ["unlimited_users", "100gb_storage", "api_access", "24/7_support", "custom_integration"]}');
```

### 4. SUBSCRIPTIONS
User/Organization subscriptions to plans.

```sql
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    plan_id UUID NOT NULL REFERENCES plans(id),
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    renewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    auto_renew BOOLEAN DEFAULT TRUE,
    payment_method VARCHAR(50),
    payment_status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_subscriptions_organization_id ON subscriptions(organization_id);
CREATE INDEX idx_subscriptions_plan_id ON subscriptions(plan_id);
CREATE INDEX idx_subscriptions_is_active ON subscriptions(is_active);
```

### 5. ROLES
Role-based access control.

```sql
CREATE TABLE roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    level INT,
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    is_system_role BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO roles (name, description, level, is_system_role) VALUES
('admin', 'Full system access', 1, TRUE),
('organization_admin', 'Organization administrator', 2, TRUE),
('manager', 'Project manager', 3, TRUE),
('viewer', 'Read-only access', 5, TRUE);
```

### 6. USER_ROLES
Junction table for user-role assignments.

```sql
CREATE TABLE user_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    assigned_by UUID REFERENCES users(id),
    UNIQUE(user_id, role_id, organization_id)
);

CREATE INDEX idx_user_roles_user_id ON user_roles(user_id);
CREATE INDEX idx_user_roles_role_id ON user_roles(role_id);
```

### 7. MEMBERS
Organization members (users in an organization).

```sql
CREATE TABLE members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role VARCHAR(50) DEFAULT 'viewer',
    status VARCHAR(20) DEFAULT 'active',
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    invited_by UUID REFERENCES users(id),
    invitation_token VARCHAR(255),
    invitation_expires_at TIMESTAMP,
    UNIQUE(organization_id, user_id)
);

CREATE INDEX idx_members_organization_id ON members(organization_id);
CREATE INDEX idx_members_user_id ON members(user_id);
```

### 8. FOLDERS
Document folder structure.

```sql
CREATE TABLE folders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    parent_id UUID REFERENCES folders(id) ON DELETE CASCADE,
    created_by UUID NOT NULL REFERENCES users(id),
    is_public BOOLEAN DEFAULT FALSE,
    color VARCHAR(7),
    icon VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);

CREATE INDEX idx_folders_organization_id ON folders(organization_id);
CREATE INDEX idx_folders_parent_id ON folders(parent_id);
CREATE INDEX idx_folders_created_by ON folders(created_by);
```

### 9. DOCUMENTS
Document metadata and storage information.

```sql
CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    folder_id UUID REFERENCES folders(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    file_type VARCHAR(50),
    file_size_bytes BIGINT,
    file_path TEXT NOT NULL,
    storage_provider VARCHAR(50) DEFAULT 'supabase',
    uploaded_by UUID NOT NULL REFERENCES users(id),
    version INT DEFAULT 1,
    is_archived BOOLEAN DEFAULT FALSE,
    is_deleted BOOLEAN DEFAULT FALSE,
    download_count INT DEFAULT 0,
    last_accessed TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);

CREATE INDEX idx_documents_organization_id ON documents(organization_id);
CREATE INDEX idx_documents_folder_id ON documents(folder_id);
CREATE INDEX idx_documents_uploaded_by ON documents(uploaded_by);
CREATE INDEX idx_documents_is_archived ON documents(is_archived);
```

### 10. PERMISSIONS
Access control for folders and documents.

```sql
CREATE TABLE permissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    resource_type VARCHAR(50) NOT NULL,
    resource_id UUID NOT NULL,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    role_id UUID REFERENCES roles(id) ON DELETE CASCADE,
    permission_level VARCHAR(20) NOT NULL,
    granted_by UUID REFERENCES users(id),
    granted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,
    UNIQUE(resource_type, resource_id, user_id, role_id)
);

CREATE INDEX idx_permissions_resource ON permissions(resource_type, resource_id);
CREATE INDEX idx_permissions_user_id ON permissions(user_id);
```

### 11. INVITATIONS
User invitations to join organization.

```sql
CREATE TABLE invitations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL,
    inviter_id UUID NOT NULL REFERENCES users(id),
    token VARCHAR(255) UNIQUE NOT NULL,
    role VARCHAR(50) DEFAULT 'viewer',
    status VARCHAR(20) DEFAULT 'pending',
    expires_at TIMESTAMP NOT NULL,
    accepted_at TIMESTAMP,
    rejected_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(organization_id, email)
);

CREATE INDEX idx_invitations_organization_id ON invitations(organization_id);
CREATE INDEX idx_invitations_email ON invitations(email);
CREATE INDEX idx_invitations_token ON invitations(token);
```

### 12. AUDIT_LOGS
Activity and audit trail.

```sql
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id),
    action VARCHAR(100) NOT NULL,
    resource_type VARCHAR(50),
    resource_id UUID,
    old_values JSONB,
    new_values JSONB,
    ip_address VARCHAR(45),
    user_agent TEXT,
    status VARCHAR(20),
    error_message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_logs_organization_id ON audit_logs(organization_id);
CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_resource ON audit_logs(resource_type, resource_id);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at);
```

### 13. ROLE_PERMISSIONS
Role-based permissions mapping.

```sql
CREATE TABLE role_permissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    permission VARCHAR(100) NOT NULL,
    UNIQUE(role_id, permission)
);

CREATE INDEX idx_role_permissions_role_id ON role_permissions(role_id);

INSERT INTO role_permissions (role_id, permission) VALUES
-- Admin permissions
((SELECT id FROM roles WHERE name = 'admin'), 'users.manage'),
((SELECT id FROM roles WHERE name = 'admin'), 'organizations.manage'),
((SELECT id FROM roles WHERE name = 'admin'), 'documents.manage'),
((SELECT id FROM roles WHERE name = 'admin'), 'subscriptions.manage'),
-- Organization Admin
((SELECT id FROM roles WHERE name = 'organization_admin'), 'members.manage'),
((SELECT id FROM roles WHERE name = 'organization_admin'), 'documents.upload'),
((SELECT id FROM roles WHERE name = 'organization_admin'), 'folders.create'),
((SELECT id FROM roles WHERE name = 'organization_admin'), 'permissions.manage'),
-- Manager
((SELECT id FROM roles WHERE name = 'manager'), 'documents.upload'),
((SELECT id FROM roles WHERE name = 'manager'), 'folders.create'),
((SELECT id FROM roles WHERE name = 'manager'), 'documents.view'),
-- Viewer
((SELECT id FROM roles WHERE name = 'viewer'), 'documents.view');
```

---

## Key Relationships

| Parent | Child | Relationship | Cascade |
|--------|-------|--------------|---------|
| users | organizations | 1:N | DELETE |
| users | subscriptions | 1:N | DELETE |
| users | audit_logs | 1:N | DELETE |
| organizations | members | 1:N | DELETE |
| organizations | folders | 1:N | DELETE |
| organizations | documents | 1:N | DELETE |
| plans | subscriptions | 1:N | No action |
| folders | documents | 1:N | DELETE |
| roles | user_roles | 1:N | DELETE |

---

## Constraints & Rules

1. **Email Uniqueness**: Users must have unique emails
2. **Organization Domain**: Organization domains must be unique
3. **Role Uniqueness**: Each role must have a unique name per organization
4. **Member Uniqueness**: Each user can only be a member once per organization
5. **Invitation Token**: Each invitation token is unique
6. **Audit Trail**: All modifications are logged with user, timestamp, and IP

---

## Indexing Strategy

- **Primary Keys**: All tables have UUID primary keys with auto-generation
- **Foreign Keys**: Indexed for join performance
- **Soft Deletes**: `deleted_at` columns indexed for filtering active records
- **Status Fields**: Indexed for quick filtering (is_active, status)
- **Timestamps**: `created_at` indexed for time-range queries

---

## Security Notes

1. Passwords are hashed with bcrypt
2. Email verification required for account activation
3. OTP codes expire after 15 minutes
4. Invitation tokens expire and are single-use
5. Audit logs track all sensitive operations
6. Role-based access control (RBAC) enforced at API level
