# Product Requirements Document (PRD)
**Project Name:** ELEVATE MEDIA - Internal Agency OS  
**Document Version:** 1.0  
**Phase:** Version 1 (V1) - Manual Entry Phase

---

## 1. Project Overview
### 1.1 Purpose
Elevate Media is a growing social media marketing agency working with e-commerce brands. Currently, operations are fragmented across WhatsApp, Google Sheets, and ClickUp. The objective of this project is to build a unified, centralized internal web application (Agency OS) to track client performance, payments, sales activity, and team tasks in one intuitive interface.

### 1.2 Target Audience
Internal agency team members, spanning executive (CEO), sales, and operations (account managers, media buyers).

### 1.3 Key V1 Constraints
*   **Manual Entry:** All data will be entered manually.
*   **No External APIs:** No live integrations (e.g., Stripe, Meta, ClickUp) in Phase 1.
*   **Data Ownership:** Complete code and database ownership transferred to the client on delivery.

---

## 2. User Roles & Permissions
The system will implement Role-Based Access Control (RBAC) supporting three primary distinct roles:

1.  **Admin / CEO:** Full access to all modules, including overarching financials, company-wide dashboards, and full audit logs.
2.  **Sales / Growth:** Access to the Sales Pipeline, personal/team outreach targets, and relevant dashboard metrics. Restricted from overall company financials.
3.  **Operations / Account Manager:** Access to the Client Hub, Operations (tasks/standups), and assigned client tracking. Restricted from company-wide sales and general finance ledgers.

---

## 3. Core Modules & Functional Requirements

### 3.1 CEO Dashboard
The main landing environment for leadership.
*   **Revenue Overview:** High-level snapshot and monthly revenue projections.
*   **Client Health:** At-a-glance, color-coded health indicators (e.g., Green/Yellow/Red) for active clients.
*   **Alert Generation:** Auto-generated system warnings based on data states.
*   **Sales Activity:** Summary of daily outreach metrics and pipeline velocity.

### 3.2 Client Hub
A centralized database for all client-related information.
*   **Client Profiles:** Detailed view per client.
*   **Financial Tracking:** Client-specific revenue and historical payment logs.
*   **Performance Metrics:** Manual logging of core ad/website performance KPIs.
*   **Updates & Comms:** Logs for weekly updates and communication history/notes.

### 3.3 Sales Tracker (Pipeline)
CRM-style interface for the sales team.
*   **Lead Tracking:** Kanban-style lead pipeline (e.g., Prospect, Contacted, Meeting Set, Closed).
*   **Outreach Logging:** Daily log interface for outreach efforts.
*   **Follow-up Tracking:** Systems to track and manage follow-up sequences.
*   **Sales Analytics:** Historical sales performance and conversion metrics over time.

### 3.4 Finance & Payments
Centralized agency ledger.
*   **Payment Tracker:** Invoice/payment status per client (Paid, Pending, Overdue).
*   **Expense Logging:** Simple interface to log agency expenses.
*   **Contractor Payments:** Tracking payouts to external contractors/freelancers.
*   **Projections:** Monthly recurring revenue (MRR) and cash flow projections based on manual data.

### 3.5 Team & Tasks (Operations)
Internal execution and accountability hub.
*   **Daily Standup Log:** Form and feed for team members to submit their daily focuses/blockers.
*   **Task Board:** Kanban or list-view task management organized primarily by Client.
*   **Weekly Reports:** Compilation of output, tasks completed, and general operational status.

---

## 4. System & Technical Requirements

### 4.1 Platform & UI/UX
*   **Web-Based:** Accessible via modern web browsers.
*   **Mobile Responsive:** Fully functional and visually appealing on mobile devices.
*   **Design:** Clean, intentional UI (Light or Dark theme), designed for daily friction-free usage. Smooth navigation and interactive elements.

### 4.2 Core Architecture
*   **Authentication:** Secure Email/Password login system tied to the RBAC.
*   **Database:** Relational or NoSQL database allowing full CRUD (Create, Read, Update, Delete) on all records.
*   **Audit Trail:** Automated tracking of critical data mutations (e.g., "Invoice marked paid by [User] at [Timestamp]").

### 4.3 Notification System
*   **In-App Alerts:** Built-in notification center.
*   **Triggers:**
    *   Overdue payments.
    *   Missed team standups.
    *   Missed daily outreach targets.

### 4.4 Data Export
*   **Formats:** Global capability to export table and report data to CSV and PDF formats.

---

## 5. Deliverables & Milestones (For Demo Phase)
Before proceeding with full backend development, a UI build (with dummy data) will be delivered to evaluate flow and layout:
1.  **Main Dashboard Mockup:** Demonstrating client health data and system alerts.
2.  **Client Hub Mockup:** List view and at least one navigable individual client profile.
3.  **Navigation Flow:** Demonstrating smooth transitions between the 5 modules.
4.  **Responsive Layout:** Demonstrating the mobile layout functionality.

---

## 6. Future Considerations (Post-V1)
*   *For future roadmap planning only:* API Integrations with Meta Ads (performance metrics), Stripe (live invoice tracking), and ClickUp (task syncing). 
