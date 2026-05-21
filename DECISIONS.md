# DECISIONS.md

Fill this in. 5 to 8 lines minimum. This is T-10 and it is required.

We read this before we look at your code. Be direct. Don't oversell. We're looking for self-awareness and how you think under pressure.

---

## What I built
Completed T-01 through T-06, T-08, and partially T-09.
Fixed responsive layout issues and card overflow on smaller screens.
Replaced hardcoded workflow cards with real data.json workflows.
Fixed crashes caused by null assignees, invalid tags, and inconsistent progress values.
Implemented working filters and search functionality.
Added loading and error handling in useWorkflows.js and App.jsx.
Built the detail panel with workflow metadata, notes, progress bar, and history timeline.
Implemented the activity feed with duplicate filtering, anonymous user handling, and timestamp sorting.
Added a lightweight ActionBar using suggested_actions to improve workflow usability.
Wired the summary button with a mocked interaction placeholder.

## What I skipped and why

Did not fully complete T-07 reusable StatusBadge extraction.

The existing inline status rendering was already working correctly, so I prioritised fixing broken functionality, crash handling, and incomplete features first. Given the time limit, I chose to ship a stable working application instead of partially refactoring all status rendering logic across the project.

T-09 AI summary is currently mocked and not connected to a real AI service because I prioritised core dashboard functionality and data handling first.

## Most difficult bug to find

The most difficult issue was handling inconsistent backend data safely across multiple components.

Some workflows had:

assignee: null
tags: {}
progress values like "72" or "N/A"
Unix timestamps mixed with ISO timestamps

These issues caused crashes or invalid UI rendering in multiple places, especially inside WorkflowCard, DetailPanel, and ActivityFeed.

The filter issue also took some debugging because the UI visually updated locally while the parent state in App.jsx never changed due to missing callback propagation.

## Data quality issues I discovered

Found several inconsistent and malformed data cases beyond the basic task list:

Status casing inconsistencies (active, ACTIVE, In Progress, COMPLETED)
Progress values as strings, negative numbers, and "N/A"
Orphaned activity entries referencing workflows that do not exist (wf_999, wf_888, wf_777)
Duplicate activity log entries (act_022, act_023)
Empty workflow titles and client names
Assignee sometimes returned as array instead of object
tags sometimes returned as object {} instead of array []
Mixed timestamp formats (ISO + Unix epoch)
Inverted timestamps where updated_at was earlier than created_at

I handled the cases that directly affected rendering and application stability.

## AI tools I used and how

Used ChatGPT mainly for:

validating safer React rendering patterns
checking edge-case handling approaches
 timestamp parsing logic
improving component structure and state handling

## What I'd do differently with more time

Fully extract and reuse a StatusBadge component across the application (T-07)
Improve mobile responsiveness further and clean up repeated inline styles
Replace alert-based workflow actions with proper toast notifications
Expand T-08 by adding richer workflow actions and state updates
Add better normalization for unknown status values like "pending" and malformed progress fields
