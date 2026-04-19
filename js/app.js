// MedTrack — App Logic (CRUD Appointments)

document.addEventListener("DOMContentLoaded", function () {
    // --- DOM References ---
    const tableBody = document.getElementById("appointmentsTableBody");
    const formCard = document.getElementById("appointmentFormCard");
    const form = document.getElementById("appointmentForm");
    const formTitle = document.getElementById("formTitle");
    const btnNew = document.getElementById("btnNewAppointment");
    const btnCancel = document.getElementById("btnCancelForm");

    const fieldId = document.getElementById("appointmentId");
    const fieldDoctor = document.getElementById("selectDoctor");
    const fieldPatient = document.getElementById("selectPatient");
    const fieldComplaint = document.getElementById("selectComplaint");
    const fieldDate = document.getElementById("inputDate");
    const fieldDuration = document.getElementById("inputDuration");
    const fieldReferred = document.getElementById("checkReferred");

    // --- Populate Dropdowns ---
    function populateDropdowns() {
        DOCTORS.forEach(function (d) {
            var opt = document.createElement("option");
            opt.value = d.id;
            opt.textContent = d.name;
            fieldDoctor.appendChild(opt);
        });
        PATIENTS.forEach(function (p) {
            var opt = document.createElement("option");
            opt.value = p.id;
            opt.textContent = p.name;
            fieldPatient.appendChild(opt);
        });
        COMPLAINTS.forEach(function (c) {
            var opt = document.createElement("option");
            opt.value = c.id;
            opt.textContent = c.name;
            fieldComplaint.appendChild(opt);
        });
    }

    // --- Render Table ---
    function renderTable() {
        var appointments = getAppointments();
        // Sort by date descending (most recent first)
        appointments.sort(function (a, b) {
            return b.date.localeCompare(a.date) || b.id - a.id;
        });

        tableBody.innerHTML = "";

        if (appointments.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-4">No appointments yet. Click "New Appointment" to add one.</td></tr>';
            return;
        }

        appointments.forEach(function (appt) {
            var tr = document.createElement("tr");
            var referredBadge = appt.referredToSpecialist
                ? '<span class="badge badge-referred">Yes</span>'
                : '<span class="badge badge-not-referred">No</span>';

            tr.innerHTML =
                "<td>" + appt.date + "</td>" +
                "<td>" + getDoctorName(appt.doctorId) + "</td>" +
                "<td>" + getPatientName(appt.patientId) + "</td>" +
                "<td>" + getComplaintName(appt.complaintId) + "</td>" +
                "<td>" + appt.duration + " min</td>" +
                "<td>" + referredBadge + "</td>" +
                '<td>' +
                    '<button class="btn btn-sm btn-outline-primary me-1 btn-edit" data-id="' + appt.id + '">' +
                        '<i class="bi bi-pencil"></i>' +
                    '</button>' +
                    '<button class="btn btn-sm btn-outline-danger btn-delete" data-id="' + appt.id + '">' +
                        '<i class="bi bi-trash"></i>' +
                    '</button>' +
                '</td>';

            tableBody.appendChild(tr);
        });
    }

    // --- Show / Hide Form ---
    function showForm(title) {
        formTitle.textContent = title || "New Appointment";
        formCard.classList.remove("d-none");
        btnNew.classList.add("d-none");
    }

    function hideForm() {
        formCard.classList.add("d-none");
        btnNew.classList.remove("d-none");
        form.reset();
        fieldId.value = "";
    }

    // --- Create / Update ---
    function handleSubmit(e) {
        e.preventDefault();

        var appointments = getAppointments();
        var editId = fieldId.value ? parseInt(fieldId.value) : null;

        var apptData = {
            doctorId: parseInt(fieldDoctor.value),
            patientId: parseInt(fieldPatient.value),
            complaintId: parseInt(fieldComplaint.value),
            date: fieldDate.value,
            duration: parseInt(fieldDuration.value),
            referredToSpecialist: fieldReferred.checked
        };

        if (editId) {
            // Update existing
            appointments = appointments.map(function (a) {
                if (a.id === editId) {
                    return Object.assign({}, a, apptData);
                }
                return a;
            });
        } else {
            // Create new
            apptData.id = getNextId();
            appointments.push(apptData);
        }

        saveAppointments(appointments);
        hideForm();
        renderTable();
    }

    // --- Edit ---
    function handleEdit(id) {
        var appointments = getAppointments();
        var appt = appointments.find(function (a) { return a.id === id; });
        if (!appt) return;

        fieldId.value = appt.id;
        fieldDoctor.value = appt.doctorId;
        fieldPatient.value = appt.patientId;
        fieldComplaint.value = appt.complaintId;
        fieldDate.value = appt.date;
        fieldDuration.value = appt.duration;
        fieldReferred.checked = appt.referredToSpecialist;

        showForm("Edit Appointment");
    }

    // --- Delete ---
    function handleDelete(id) {
        if (!confirm("Are you sure you want to delete this appointment?")) return;

        var appointments = getAppointments();
        appointments = appointments.filter(function (a) { return a.id !== id; });
        saveAppointments(appointments);
        renderTable();
    }

    // --- Hash-based Tab Persistence ---
    var tabMap = {
        "#home": "home-tab",
        "#dashboard": "dashboard-tab",
        "#appointments": "appointments-tab",
        "#about": "about-tab"
    };

    // Update hash when a tab is clicked
    document.querySelectorAll('#navTabs .nav-link').forEach(function (tabBtn) {
        tabBtn.addEventListener("shown.bs.tab", function () {
            var target = tabBtn.getAttribute("data-bs-target"); // e.g. "#dashboard"
            history.replaceState(null, "", target);
        });
    });

    // Activate tab matching a given hash
    function activateTabFromHash(hash) {
        var tabId = tabMap[hash];
        if (tabId) {
            var tabEl = document.getElementById(tabId);
            if (tabEl) {
                var tab = new bootstrap.Tab(tabEl);
                tab.show();
            }
        }
    }

    // Handle manual hash changes in the URL bar
    window.addEventListener("hashchange", function () {
        activateTabFromHash(window.location.hash);
    });

    // --- Event Listeners ---
    btnNew.addEventListener("click", function () {
        showForm("New Appointment");
    });

    btnCancel.addEventListener("click", hideForm);

    form.addEventListener("submit", handleSubmit);

    // Delegate edit/delete clicks on the table
    tableBody.addEventListener("click", function (e) {
        var btn = e.target.closest("button");
        if (!btn) return;

        var id = parseInt(btn.dataset.id);
        if (btn.classList.contains("btn-edit")) {
            handleEdit(id);
        } else if (btn.classList.contains("btn-delete")) {
            handleDelete(id);
        }
    });

    // --- Init ---
    populateDropdowns();
    renderTable();
    activateTabFromHash(window.location.hash);
});
