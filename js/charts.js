// MedTrack — Chart Rendering (Dashboard)

document.addEventListener("DOMContentLoaded", function () {
    var referralsChart = null;
    var patientsPerDoctorChart = null;
    var symptomsChart = null;

    // --- Helper: Get Monday of a given date's week ---
    function getWeekStart(dateStr) {
        var d = new Date(dateStr + "T00:00:00");
        var day = d.getDay();
        var diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday
        var monday = new Date(d.setDate(diff));
        return monday.toISOString().split("T")[0];
    }

    // --- Helper: Format week label ---
    function weekLabel(mondayStr) {
        var d = new Date(mondayStr + "T00:00:00");
        var month = d.toLocaleString("default", { month: "short" });
        return "Week of " + month + " " + d.getDate();
    }

    // --- Chart 1: Specialist Referrals per Week ---
    function buildReferralsChart() {
        var appointments = getAppointments();
        var weekCounts = {};

        appointments.forEach(function (a) {
            if (a.referredToSpecialist) {
                var week = getWeekStart(a.date);
                weekCounts[week] = (weekCounts[week] || 0) + 1;
            }
        });

        var weeks = Object.keys(weekCounts).sort();
        var counts = weeks.map(function (w) { return weekCounts[w]; });
        var labels = weeks.map(weekLabel);

        var ctx = document.getElementById("referralsChart").getContext("2d");

        if (referralsChart) referralsChart.destroy();

        referralsChart = new Chart(ctx, {
            type: "bar",
            data: {
                labels: labels,
                datasets: [{
                    label: "Referrals",
                    data: counts,
                    backgroundColor: "rgba(220, 53, 69, 0.7)",
                    borderColor: "rgba(220, 53, 69, 1)",
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { stepSize: 1 }
                    }
                }
            }
        });
    }

    // --- Chart 2: Patients per Doctor per Week ---
    function buildPatientsPerDoctorChart() {
        var appointments = getAppointments();

        // Group by week, then by doctor
        var weekDoctorCounts = {};
        appointments.forEach(function (a) {
            var week = getWeekStart(a.date);
            if (!weekDoctorCounts[week]) weekDoctorCounts[week] = {};
            if (!weekDoctorCounts[week][a.doctorId]) weekDoctorCounts[week][a.doctorId] = 0;
            weekDoctorCounts[week][a.doctorId]++;
        });

        var weeks = Object.keys(weekDoctorCounts).sort();
        var labels = weeks.map(weekLabel);

        var colors = [
            "rgba(13, 110, 253, 0.7)",
            "rgba(25, 135, 84, 0.7)",
            "rgba(255, 193, 7, 0.7)",
            "rgba(220, 53, 69, 0.7)",
            "rgba(111, 66, 193, 0.7)"
        ];

        var datasets = DOCTORS.map(function (doc, i) {
            return {
                label: doc.name,
                data: weeks.map(function (w) {
                    return (weekDoctorCounts[w] && weekDoctorCounts[w][doc.id]) || 0;
                }),
                borderColor: colors[i].replace("0.7", "1"),
                backgroundColor: colors[i],
                borderWidth: 2,
                tension: 0.3,
                fill: false,
                pointRadius: 4
            };
        });

        var ctx = document.getElementById("patientsPerDoctorChart").getContext("2d");

        if (patientsPerDoctorChart) patientsPerDoctorChart.destroy();

        patientsPerDoctorChart = new Chart(ctx, {
            type: "line",
            data: {
                labels: labels,
                datasets: datasets
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: "bottom" }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { stepSize: 1 }
                    }
                }
            }
        });
    }

    // --- Chart 3: Most Treated Symptoms (Last 30 Days) ---
    function buildSymptomsChart() {
        var appointments = getAppointments();

        // Count complaints across all appointments
        var complaintCounts = {};
        appointments.forEach(function (a) {
            var name = getComplaintName(a.complaintId);
            complaintCounts[name] = (complaintCounts[name] || 0) + 1;
        });

        // Sort by count descending
        var sorted = Object.entries(complaintCounts).sort(function (a, b) {
            return b[1] - a[1];
        });

        var labels = sorted.map(function (s) { return s[0]; });
        var counts = sorted.map(function (s) { return s[1]; });

        var barColors = [
            "rgba(13, 110, 253, 0.7)",
            "rgba(25, 135, 84, 0.7)",
            "rgba(255, 193, 7, 0.7)",
            "rgba(220, 53, 69, 0.7)",
            "rgba(111, 66, 193, 0.7)",
            "rgba(32, 201, 151, 0.7)",
            "rgba(253, 126, 20, 0.7)",
            "rgba(102, 16, 242, 0.7)",
            "rgba(214, 51, 132, 0.7)",
            "rgba(108, 117, 125, 0.7)"
        ];

        var ctx = document.getElementById("symptomsChart").getContext("2d");

        if (symptomsChart) symptomsChart.destroy();

        symptomsChart = new Chart(ctx, {
            type: "bar",
            data: {
                labels: labels,
                datasets: [{
                    label: "Appointments",
                    data: counts,
                    backgroundColor: barColors.slice(0, labels.length),
                    borderWidth: 1
                }]
            },
            options: {
                indexAxis: "y",
                responsive: true,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        ticks: { stepSize: 1 }
                    }
                }
            }
        });
    }

    // --- Build All Charts ---
    function renderAllCharts() {
        buildReferralsChart();
        buildPatientsPerDoctorChart();
        buildSymptomsChart();
    }

    // Refresh charts when switching to the Dashboard tab
    document.getElementById("dashboard-tab").addEventListener("shown.bs.tab", function () {
        renderAllCharts();
    });

    // Initial render if Dashboard is the active tab on load
    if (document.getElementById("dashboard").classList.contains("active")) {
        renderAllCharts();
    }
});
