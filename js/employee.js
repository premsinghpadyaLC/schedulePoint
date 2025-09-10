let shifts = JSON.parse(localStorage.getItem('shifts')) || [];

const calendar = document.getElementById('calendar');
const empFilter = document.getElementById('employeeFilter');
const deptFilter = document.getElementById('departmentFilter');

function getUniqueEmployees() {
    const employees = shifts.map(s => s.employee);
    return [...new Set(employees)];
}

function populateEmployeeFilter() {
    empFilter.innerHTML = '<option value="All">All</option>';
    getUniqueEmployees().forEach(emp => {
        const option = document.createElement('option');
        option.value = emp;
        option.textContent = emp;
        empFilter.appendChild(option);
    });
}

function renderCalendar() {
    calendar.innerHTML = '';
    const today = new Date();
    const filteredShifts = shifts.filter(s => 
        (empFilter.value === 'All' || s.employee === empFilter.value) &&
        (deptFilter.value === 'All' || s.department === deptFilter.value)
    );

    // Generate 7-day weekly calendar starting today
    for (let i = 0; i < 7; i++) {
        const day = new Date();
        day.setDate(today.getDate() + i);
        const dayStr = day.toISOString().split('T')[0];

        const dayDiv = document.createElement('div');
        dayDiv.className = 'calendar-day';
        if (dayStr === today.toISOString().split('T')[0]) dayDiv.classList.add('today');

        const dayName = day.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
        dayDiv.innerHTML = `<strong>${dayName}</strong>`;

        filteredShifts.filter(s => s.date === dayStr).forEach(s => {
            const shiftDiv = document.createElement('div');
            shiftDiv.className = 'shift-item';
            const imgSrc = `assets/images/${s.department.toLowerCase().replace(' ', '')}.png`;
            shiftDiv.innerHTML = `<img src="${imgSrc}" alt="${s.department}">${s.employee} (${s.start}-${s.end})`;
            dayDiv.appendChild(shiftDiv);
        });

        calendar.appendChild(dayDiv);
    }
}

// Event listeners
empFilter.addEventListener('change', renderCalendar);
deptFilter.addEventListener('change', renderCalendar);

populateEmployeeFilter();
renderCalendar();
