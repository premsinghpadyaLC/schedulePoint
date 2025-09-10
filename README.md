# Shift Scheduler Front-End

## Overview
A full front-end shift scheduler for employees and employers.
- Employee view: Weekly calendar, filter by department and employee, highlight today's shifts.
- Employer view: Add, edit, delete shifts, see all scheduled shifts.
- Data stored in `localStorage` (can be replaced with backend JSON later).
- Fully deployable on GitHub Pages.

## File Structure
- `index.html` → Employee view
- `employer.html` → Employer view
- `shifts.json` → Optional initial shift data
- `css/style.css` → Shared styles
- `js/employee.js` → Employee calendar logic
- `js/employer.js` → Employer shift management
- `assets/images/` → Department icons
- `assets/backgrounds/` → Background images

## How to Use
1. Open `employer.html` to add/edit shifts.
2. Shifts are stored in browser `localStorage`.
3. Open `index.html` to see employee calendar with filters.
4. Deploy entire folder to GitHub Pages.

