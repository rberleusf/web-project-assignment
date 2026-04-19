// MedTrack — Seed Data

const DOCTORS = [
    { id: 1, name: "Dr. Sarah Mitchell" },
    { id: 2, name: "Dr. James Alvarez" },
    { id: 3, name: "Dr. Priya Patel" },
    { id: 4, name: "Dr. David Nguyen" },
    { id: 5, name: "Dr. Lisa Thompson" }
];

const PATIENTS = [
    { id: 1, name: "Michael Johnson" },
    { id: 2, name: "Emily Davis" },
    { id: 3, name: "Robert Garcia" },
    { id: 4, name: "Jennifer Martinez" },
    { id: 5, name: "William Brown" },
    { id: 6, name: "Amanda Wilson" },
    { id: 7, name: "Christopher Lee" },
    { id: 8, name: "Jessica Taylor" },
    { id: 9, name: "Daniel Anderson" },
    { id: 10, name: "Stephanie Thomas" },
    { id: 11, name: "Matthew Jackson" },
    { id: 12, name: "Lauren White" },
    { id: 13, name: "Andrew Harris" },
    { id: 14, name: "Megan Clark" },
    { id: 15, name: "Joshua Robinson" }
];

const COMPLAINTS = [
    { id: 1, name: "Headache" },
    { id: 2, name: "Back Pain" },
    { id: 3, name: "Chest Pain" },
    { id: 4, name: "Fever" },
    { id: 5, name: "Cough" },
    { id: 6, name: "Sore Throat" },
    { id: 7, name: "Abdominal Pain" },
    { id: 8, name: "Fatigue" },
    { id: 9, name: "Dizziness" },
    { id: 10, name: "Skin Rash" }
];

// Seed appointments: ~80 appointments from Mar 18 – Apr 18, 2026
const SEED_APPOINTMENTS = [
    // Week 1: Mar 16–22
    { id: 1, doctorId: 1, patientId: 1, complaintId: 1, date: "2026-03-18", duration: 30, referredToSpecialist: false },
    { id: 2, doctorId: 2, patientId: 3, complaintId: 4, date: "2026-03-18", duration: 20, referredToSpecialist: false },
    { id: 3, doctorId: 3, patientId: 5, complaintId: 2, date: "2026-03-18", duration: 45, referredToSpecialist: true },
    { id: 4, doctorId: 4, patientId: 10, complaintId: 5, date: "2026-03-18", duration: 20, referredToSpecialist: false },
    { id: 5, doctorId: 1, patientId: 7, complaintId: 6, date: "2026-03-19", duration: 15, referredToSpecialist: false },
    { id: 6, doctorId: 4, patientId: 2, complaintId: 3, date: "2026-03-19", duration: 30, referredToSpecialist: true },
    { id: 7, doctorId: 5, patientId: 9, complaintId: 5, date: "2026-03-19", duration: 20, referredToSpecialist: false },
    { id: 8, doctorId: 2, patientId: 11, complaintId: 8, date: "2026-03-20", duration: 25, referredToSpecialist: false },
    { id: 9, doctorId: 3, patientId: 4, complaintId: 7, date: "2026-03-20", duration: 30, referredToSpecialist: true },
    { id: 10, doctorId: 5, patientId: 14, complaintId: 1, date: "2026-03-20", duration: 20, referredToSpecialist: false },
    { id: 11, doctorId: 1, patientId: 13, complaintId: 1, date: "2026-03-21", duration: 20, referredToSpecialist: false },
    { id: 12, doctorId: 5, patientId: 6, complaintId: 10, date: "2026-03-21", duration: 35, referredToSpecialist: true },
    { id: 13, doctorId: 4, patientId: 15, complaintId: 4, date: "2026-03-21", duration: 25, referredToSpecialist: false },
    { id: 14, doctorId: 2, patientId: 8, complaintId: 9, date: "2026-03-22", duration: 30, referredToSpecialist: false },
    { id: 15, doctorId: 3, patientId: 12, complaintId: 6, date: "2026-03-22", duration: 15, referredToSpecialist: false },

    // Week 2: Mar 23–29
    { id: 16, doctorId: 4, patientId: 8, complaintId: 9, date: "2026-03-23", duration: 20, referredToSpecialist: false },
    { id: 17, doctorId: 2, patientId: 1, complaintId: 1, date: "2026-03-23", duration: 30, referredToSpecialist: false },
    { id: 18, doctorId: 5, patientId: 3, complaintId: 7, date: "2026-03-23", duration: 25, referredToSpecialist: false },
    { id: 19, doctorId: 1, patientId: 10, complaintId: 4, date: "2026-03-24", duration: 25, referredToSpecialist: false },
    { id: 20, doctorId: 3, patientId: 12, complaintId: 2, date: "2026-03-24", duration: 40, referredToSpecialist: true },
    { id: 21, doctorId: 5, patientId: 14, complaintId: 5, date: "2026-03-25", duration: 15, referredToSpecialist: false },
    { id: 22, doctorId: 4, patientId: 3, complaintId: 6, date: "2026-03-25", duration: 20, referredToSpecialist: false },
    { id: 23, doctorId: 2, patientId: 9, complaintId: 10, date: "2026-03-25", duration: 30, referredToSpecialist: false },
    { id: 24, doctorId: 1, patientId: 15, complaintId: 3, date: "2026-03-26", duration: 30, referredToSpecialist: true },
    { id: 25, doctorId: 2, patientId: 5, complaintId: 8, date: "2026-03-26", duration: 25, referredToSpecialist: false },
    { id: 26, doctorId: 3, patientId: 7, complaintId: 7, date: "2026-03-27", duration: 35, referredToSpecialist: false },
    { id: 27, doctorId: 5, patientId: 2, complaintId: 1, date: "2026-03-27", duration: 20, referredToSpecialist: false },
    { id: 28, doctorId: 1, patientId: 6, complaintId: 2, date: "2026-03-27", duration: 30, referredToSpecialist: true },
    { id: 29, doctorId: 4, patientId: 11, complaintId: 8, date: "2026-03-28", duration: 20, referredToSpecialist: false },
    { id: 30, doctorId: 3, patientId: 13, complaintId: 5, date: "2026-03-28", duration: 25, referredToSpecialist: false },

    // Week 3: Mar 30–Apr 5
    { id: 31, doctorId: 1, patientId: 4, complaintId: 9, date: "2026-03-30", duration: 20, referredToSpecialist: false },
    { id: 32, doctorId: 4, patientId: 9, complaintId: 2, date: "2026-03-30", duration: 45, referredToSpecialist: true },
    { id: 33, doctorId: 2, patientId: 15, complaintId: 1, date: "2026-03-30", duration: 20, referredToSpecialist: false },
    { id: 34, doctorId: 2, patientId: 6, complaintId: 4, date: "2026-03-31", duration: 20, referredToSpecialist: false },
    { id: 35, doctorId: 3, patientId: 11, complaintId: 10, date: "2026-03-31", duration: 30, referredToSpecialist: false },
    { id: 36, doctorId: 5, patientId: 1, complaintId: 6, date: "2026-03-31", duration: 15, referredToSpecialist: false },
    { id: 37, doctorId: 5, patientId: 13, complaintId: 5, date: "2026-04-01", duration: 25, referredToSpecialist: false },
    { id: 38, doctorId: 1, patientId: 8, complaintId: 1, date: "2026-04-01", duration: 15, referredToSpecialist: false },
    { id: 39, doctorId: 4, patientId: 14, complaintId: 3, date: "2026-04-02", duration: 30, referredToSpecialist: true },
    { id: 40, doctorId: 2, patientId: 10, complaintId: 6, date: "2026-04-02", duration: 20, referredToSpecialist: false },
    { id: 41, doctorId: 3, patientId: 1, complaintId: 8, date: "2026-04-03", duration: 25, referredToSpecialist: false },
    { id: 42, doctorId: 5, patientId: 15, complaintId: 7, date: "2026-04-03", duration: 30, referredToSpecialist: true },
    { id: 43, doctorId: 1, patientId: 12, complaintId: 4, date: "2026-04-03", duration: 20, referredToSpecialist: false },
    { id: 44, doctorId: 4, patientId: 7, complaintId: 9, date: "2026-04-04", duration: 25, referredToSpecialist: false },
    { id: 45, doctorId: 3, patientId: 5, complaintId: 3, date: "2026-04-04", duration: 30, referredToSpecialist: true },

    // Week 4: Apr 6–12
    { id: 46, doctorId: 1, patientId: 3, complaintId: 2, date: "2026-04-06", duration: 40, referredToSpecialist: true },
    { id: 47, doctorId: 4, patientId: 12, complaintId: 5, date: "2026-04-06", duration: 20, referredToSpecialist: false },
    { id: 48, doctorId: 5, patientId: 10, complaintId: 1, date: "2026-04-06", duration: 25, referredToSpecialist: false },
    { id: 49, doctorId: 2, patientId: 7, complaintId: 4, date: "2026-04-07", duration: 25, referredToSpecialist: false },
    { id: 50, doctorId: 3, patientId: 2, complaintId: 9, date: "2026-04-07", duration: 20, referredToSpecialist: false },
    { id: 51, doctorId: 1, patientId: 14, complaintId: 7, date: "2026-04-07", duration: 30, referredToSpecialist: false },
    { id: 52, doctorId: 5, patientId: 4, complaintId: 1, date: "2026-04-08", duration: 15, referredToSpecialist: false },
    { id: 53, doctorId: 1, patientId: 11, complaintId: 6, date: "2026-04-08", duration: 20, referredToSpecialist: false },
    { id: 54, doctorId: 4, patientId: 6, complaintId: 3, date: "2026-04-09", duration: 30, referredToSpecialist: true },
    { id: 55, doctorId: 2, patientId: 9, complaintId: 10, date: "2026-04-09", duration: 35, referredToSpecialist: false },
    { id: 56, doctorId: 3, patientId: 15, complaintId: 8, date: "2026-04-10", duration: 25, referredToSpecialist: false },
    { id: 57, doctorId: 5, patientId: 8, complaintId: 2, date: "2026-04-10", duration: 40, referredToSpecialist: true },
    { id: 58, doctorId: 2, patientId: 13, complaintId: 5, date: "2026-04-10", duration: 20, referredToSpecialist: false },
    { id: 59, doctorId: 4, patientId: 1, complaintId: 4, date: "2026-04-11", duration: 25, referredToSpecialist: false },
    { id: 60, doctorId: 1, patientId: 5, complaintId: 10, date: "2026-04-11", duration: 30, referredToSpecialist: false },

    // Week 5: Apr 13–18
    { id: 61, doctorId: 1, patientId: 5, complaintId: 7, date: "2026-04-13", duration: 30, referredToSpecialist: false },
    { id: 62, doctorId: 4, patientId: 10, complaintId: 1, date: "2026-04-13", duration: 20, referredToSpecialist: false },
    { id: 63, doctorId: 3, patientId: 9, complaintId: 4, date: "2026-04-13", duration: 25, referredToSpecialist: false },
    { id: 64, doctorId: 2, patientId: 14, complaintId: 4, date: "2026-04-14", duration: 25, referredToSpecialist: false },
    { id: 65, doctorId: 3, patientId: 3, complaintId: 5, date: "2026-04-14", duration: 20, referredToSpecialist: false },
    { id: 66, doctorId: 5, patientId: 12, complaintId: 8, date: "2026-04-14", duration: 30, referredToSpecialist: false },
    { id: 67, doctorId: 5, patientId: 1, complaintId: 9, date: "2026-04-15", duration: 30, referredToSpecialist: true },
    { id: 68, doctorId: 1, patientId: 12, complaintId: 6, date: "2026-04-15", duration: 15, referredToSpecialist: false },
    { id: 69, doctorId: 4, patientId: 7, complaintId: 2, date: "2026-04-16", duration: 35, referredToSpecialist: false },
    { id: 70, doctorId: 2, patientId: 13, complaintId: 3, date: "2026-04-16", duration: 30, referredToSpecialist: true },
    { id: 71, doctorId: 3, patientId: 6, complaintId: 10, date: "2026-04-17", duration: 25, referredToSpecialist: false },
    { id: 72, doctorId: 1, patientId: 2, complaintId: 1, date: "2026-04-17", duration: 20, referredToSpecialist: false },
    { id: 73, doctorId: 5, patientId: 11, complaintId: 8, date: "2026-04-18", duration: 20, referredToSpecialist: false },
    { id: 74, doctorId: 4, patientId: 15, complaintId: 5, date: "2026-04-18", duration: 25, referredToSpecialist: false },
    { id: 75, doctorId: 2, patientId: 8, complaintId: 7, date: "2026-04-18", duration: 30, referredToSpecialist: true }
];

// --- Data Access Layer ---

// Initialize localStorage with seed data if not already present
function initData() {
    if (!localStorage.getItem("medtrack_appointments")) {
        localStorage.setItem("medtrack_appointments", JSON.stringify(SEED_APPOINTMENTS));
    }
}

// Get all appointments from localStorage
function getAppointments() {
    return JSON.parse(localStorage.getItem("medtrack_appointments") || "[]");
}

// Save appointments array to localStorage
function saveAppointments(appointments) {
    localStorage.setItem("medtrack_appointments", JSON.stringify(appointments));
}

// Get next available ID
function getNextId() {
    const appointments = getAppointments();
    if (appointments.length === 0) return 1;
    return Math.max(...appointments.map(a => a.id)) + 1;
}

// Lookup helpers
function getDoctorName(id) {
    const doc = DOCTORS.find(d => d.id === id);
    return doc ? doc.name : "Unknown";
}

function getPatientName(id) {
    const patient = PATIENTS.find(p => p.id === id);
    return patient ? patient.name : "Unknown";
}

function getComplaintName(id) {
    const complaint = COMPLAINTS.find(c => c.id === id);
    return complaint ? complaint.name : "Unknown";
}

// Initialize on load
initData();

// Expose data for console verification
const AppData = {
    doctors: DOCTORS,
    patients: PATIENTS,
    complaints: COMPLAINTS,
    getAppointments: getAppointments
};
