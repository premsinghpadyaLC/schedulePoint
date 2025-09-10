let shifts = JSON.parse(localStorage.getItem('shifts')) || [];

const tableBody = document.querySelector('#shiftTable tbody');

function saveShifts() {
    localStorage.setItem('shifts', JSON.stringify(shifts));
    renderShifts();
}

function renderShifts() {
    tableBody.innerHTML = '';
    shifts.forEach((shift, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${shift.employee}</td>
            <td>${shift.department}</td>
            <td>${shift.date}</td>
            <td>${shift.start}</td>
            <td>${shift.end}</td>
            <td>
                <button class="btn-edit" onclick="editShift(${index})">Edit</button>
                <button class="btn-delete" onclick="deleteShift(${index})">Delete</button>
            </td>
        `;
        tableBody.appendChild(tr);
    });
}

function addShift() {
    const employee = document.getElementById('empName').value.trim();
    const department = document.getElementById('department').value;
    const date = document.getElementById('date').value;
    const start = document.getElementById('startTime').value;
    const end = document.getElementById('endTime').value;

    if (!employee || !date || !start || !end) {
        alert('Please fill all fields.');
        return;
    }

    shifts.push({ employee, department, date, start, end });
    saveShifts();

    document.getElementById('empName').value = '';
    document.getElementById('date').value = '';
    document.getElementById('startTime').value = '';
    document.getElementById('endTime').value = '';
}

// Edit a shift
function editShift(index) {
    const shift = shifts[index];
    document.getElementById('empName').value = shift.employee;
    document.getElementById('department').value = shift.department;
    document.getElementById('date').value = shift.date;
    document.getElementById('startTime').value = shift.start;
    document.getElementById('endTime').value = shift.end;

    shifts.splice(index, 1);
    saveShifts();
}

// Delete a shift
function deleteShift(index) {
    if (confirm('Are you sure you want to delete this shift?')) {
        shifts.splice(index, 1);
        saveShifts();
    }
}

// Initial render
renderShifts();
