# Product Strategy

Last updated/reviewed: 4 Dec. 2026

**BLUF**

This project management tool is being developed to support Saint Louis University’s Core Facilities, including SLU CAM, the Chemistry Core lab, and the Academic Tech Commons (ATC). These facilities handle complex research, fabrication, and academic support workflows, yet their current project management options impose administrative burdens, limit configurability, or fail to fit their academic environment.

Our tool enables Core Facilities to focus on their work rather than the project lifecycle, providing streamlined tracking, billing ledger functionality, and upcoming scheduling capabilities. The strategy below outlines the vision, roadmap, and technical direction that will guide ongoing development.

## Product Vision

### Vision Statement

To provide a streamlined, customizable project management system that empowers Core Facilities to track work, communicate with users, and manage equipment and personnel time with minimal administrative overhead.

## Mission

Deliver a stable, intuitive platform that serves both novice users and power administrators, supports academic workflows, and scales to additional university Core Facilities.

Success Criteria
- Increased weekly active use in SLU CAM, Chemistry, and ATC
- Reduced project lifecycle friction for facility staff
- Ability to onboard new Core Facilities without custom engineering
- User-reported improvements in ease of use and workflow visibility
- Sustained contributor activity from SLU OSS development team

## User Research & Needs

Target Users
- Admins (Power Users): Core facility staff who need configurability, billing ledger visibility, permissions, and workflow control.
- General Users: Students and faculty submitting work requests who require simplicity, clarity, and fast task completion.
- Contributors: SLU OSS developers responsible for maintaining and enhancing the tool.

Observed Pain Points
- Confusion navigating project lifecycle states
- Billing handled manually in spreadsheets (or even worse, manual paper notes)
- Existing commercial tools (e.g., GrabCAD Shop, TeamDynamix) are too heavy, rigid, or costly
- Novice users need clearer UI/UX
- Admins need more customization and configuration options
- Scheduling of equipment/person time is currently outside the system and uncoordinated

### Discovery Insights

Feedback from in-person conversations, Slack discussions, and the in-app feedback form consistently highlight:
- Desire for simpler novice workflows
- Desire for deeper admin-level configurability
- Need for integrated scheduling to unify projects and equipment usage

## Market & Competitive Analysis

Direct Alternatives
- GrabCAD Shop: Strong for fabrication labs but expensive, rigid, and oriented toward industry rather than Core Facilities.
- TeamDynamix: Enterprise-level ticketing system, overly heavy for small academic cores.

Differentiation

Our product:
- Is lightweight and academically aligned
- Offers customizability without enterprise overhead
- Has no licensing cost barriers for university adoption
- Can evolve quickly based on SLU OSS input and user feedback
- Provides features tightly mapped to actual Core Facility workflows

## Positioning

A focused, stable, academically aligned project management platform purpose-built for Core Facilities seeking:
- Ease of use for students and faculty
- Configurable workflows for staff
- Tight integration of project lifecycle, billing ledger, and equipment scheduling

## Roadmap & Delivery Status

### Completed Work

Based on the CoreDesk Improvement Notes, the following capabilities and fixes have been delivered:

- **Shops, Users & Access Control**
  - **Public Shops Visibility**: Shops marked as public are visible and accessible to all users, including existing CoreDesk users.
  - **Add Users Without Prior Login**: Shop Administrators can add users directly in the Shop Users tab (and via comma-separated email lists) without requiring them to log in first; added shop users also appear in the Global Users list.
  - **New User Creation During Job Submission**: Fixed the blocked/disabled submit flow when creating a new user on behalf of another user during job creation.
  - **Billing Group Roles**: Added the **Billing Group Business Manager** role (enabling business managers to post ledger items / ISD information directly) and the **Billing Group Operator** role (shop-operator permissions scoped to their billing group's jobs).

- **Job Lifecycle, Billing & Reporting**
  - **Unique Sequential Job IDs**: Added human-readable sequential Job IDs for invoicing instead of relying solely on UUIDs.
  - **Negative Billing Group Balance Behavior**: Billing group balances can go negative without blocking job submission or triggering negative-balance pop-ups.
  - **Ledger Items & Notes**: Added support for posting ledger items with notes (e.g., ISD numbers, Marketplace transaction IDs, Invoice/PO numbers).
  - **Excel Billing/Ledger Export**: Implemented multi-sheet Excel export of billing/ledger data (all jobs in date range, billing group totals, and per-group job sheets).
  - **Operator Assignment**: Operators and admins can assign themselves or other operators to individual jobs.
  - **Comments & File Visibility**: Restored functional job comments and verified submitted file visibility for members.

- **UI/UX & Stability**
  - **Shops Page Visuals**: Added pictures to the Shops page.
  - **Billing Group Search & Ordering**: Added search in Billing Groups, alphabetical listing for billing groups, and improved ordering of presented items.
  - **Job Table & Filters**: Moved `Date Created` to the leftmost columns alongside Job ID, and persisted filter parameters for the current session.
  - **Item Deletion Refresh**: Fixed the white-screen issue after deleting an item from a job.

### Planned Work

The following roadmap items combine remaining requests from the CoreDesk Improvement Notes and open repository issues (`oss-slu/core_desk`):

#### Immediate / ASAP
- **Scheduled Balance Top-Up & Starting Deposit** (Improvement Notes):
  - Verify "topup" ledger behavior when current balance is negative, zero, or above the target threshold.
  - Provide a single-action or backend script to top up all users in a shop, followed by scheduled execution on configurable day/month dates.
  - Verify "Starting Deposit" behavior for new shop members.

#### High Priority
- **Equipment Training & Certification Tracking** (Improvement Notes):
  - Track users trained/certified on each resource type (including training levels or procedure checkmarks) and use this list to filter/limit who can reserve equipment.
- **Job Creation & Ledger Follow-ups** (Improvement Notes):
  - Fix the remaining UI overlay issue where the `Submit` button can be obscured during "Create on behalf of another user" job creation.
  - Evaluate splitting ledger items into distinct types for ISD, Marketplace, and Invoice/PO entries.

#### Scheduling, 3D Rendering & Workflow Enhancements (Open Repo Issues)
- **Schedule Tab Stability** ([#291](https://github.com/oss-slu/core_desk/issues/291)): Fix the React hooks error (`Minified React error #310`) crashing the shop Schedule tab.
- **3D / STL Rendering Pipeline** ([#172](https://github.com/oss-slu/core_desk/issues/172), [#173](https://github.com/oss-slu/core_desk/issues/173)): Investigate and fix STL render queueing, and ensure clicking a job item thumbnail triggers the 3D file download and renderer.
- **Workflow & Admin Enhancements**:
  - Auto-enable the `Completed` state when switching to the `Finalized` tab ([#185](https://github.com/oss-slu/core_desk/issues/185)).
  - Allow global admins to create billing groups in any shop ([#182](https://github.com/oss-slu/core_desk/issues/182)).
  - Support multi-line comments with newline rendering ([#277](https://github.com/oss-slu/core_desk/issues/277)).

#### UI/UX & Resource Configuration (Improvement Notes & Open Repo Issues)
- **Dropdown & Panel Layout Fixes**:
  - Fix dropdowns clipped/hidden by panel borders (Improvement Notes, [#272](https://github.com/oss-slu/core_desk/issues/272)).
  - Fix remaining narrow-window edge cases where Resource and Cost panels become too skinny.
  - Standardize UI terminology (e.g., `Save` vs. `Update`) and button placement across pages.
- **Resource Setup & Selection**:
  - Fix resource selection bugs where unused fields (e.g., Primary/Secondary Material) still appear in selection (Improvement Notes, [#279](https://github.com/oss-slu/core_desk/issues/279)), and display `"None"` when selected in a resource's Material dropdown ([#278](https://github.com/oss-slu/core_desk/issues/278)).
  - Allow configuring resources with zero, one, or two materials, and support default materials.
  - Preserve soft line breaks (`Shift+Enter`) in saved resource descriptions.
- **Configurability & Self-Service**:
  - Custom `Status` options configurable by shop admins.
  - Admin "view as" mode (e.g., view as customer or another role) for debugging.
  - Instant Quote/Estimate page/module for customers and operators.
