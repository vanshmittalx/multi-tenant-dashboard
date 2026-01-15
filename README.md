# Multi-Tenant Sales Dashboard

A frontend application simulating a multi-tenant SaaS platform with Leads and Call Logs management. Built with React, TypeScript, and TailwindCSS.

## Features

- **Multi-Tenancy**: Data isolation between tenants (Organization A, Organization B).
- **Role-Based Access Control (RBAC)**: Admin vs Agent roles. Admins can edit lead statuses; Agents are view-only.
- **Modules**:
  - **Leads**: List and filter leads.
  - **Call Logs**: Review call history.
- **Optimizations**: Lazy loading of routes, memoized filtering.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: TailwindCSS
- **Routing**: React Router DOM v6
- **Icons**: Lucide React

## Getting Started

1.  **Install dependencies**:

    ```bash
    npm install
    ```

2.  **Run development server**:

    ```bash
    npm run dev
    ```

3.  **Build for production**:
    ```bash
    npm run build
    ```

## Architecture

- `src/contexts/AuthContext`: Manages current user and tenant state.
- `src/services/mockApi`: Simulates backend calls with latency.
- `src/pages`: Lazy-loaded page components.
- `src/layouts`: Main application shell.

## Tenancy Approach

Tenancy is handled via the `AuthContext`. When a user logs in (simulated), their assigned `tenantId` is stored in the context. All data fetching services (`LeadService`, `CallLogService`) require a `tenantId` parameter to ensure data isolation. The UI automatically updates when the tenant context changes.
