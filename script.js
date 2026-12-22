
// =====================================
// 1. Select HTML Elements
// =====================================

const addApplicationBtn = document.getElementById("add-application-btn");
const applicationModal = document.getElementById("application-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const cancelBtn = document.getElementById("cancel-btn");
const applicationForm = document.getElementById("application-form");


// Form Inputs

const companyInput = document.getElementById("company");
const positionInput = document.getElementById("position");
const jobTypeInput = document.getElementById("job-type");
const appliedDateInput = document.getElementById("applied-date");
const statusInput = document.getElementById("status");
const jobUrlInput = document.getElementById("job-url");
const interviewDateInput = document.getElementById("interview-date");
const notesInput = document.getElementById("notes");


// Summary Cards and Application Table

const totalApplications = document.getElementById("total-applications");
const appliedCount = document.getElementById("applied-count");
const interviewCount = document.getElementById("interview-count");
const offerCount = document.getElementById("offer-count");
const rejectedCount = document.getElementById("rejected-count");

const applicationList = document.getElementById("application-list");


// =====================================
// 2. Application Data
// =====================================

// Data is stored in memory for now.
// Local Storage will be implemented later.

let applications = [];

let nextId = 1;


// =====================================
// 3. Modal Functions
// =====================================

function openModal() {

    applicationForm.reset();

    applicationModal.showModal();

}


function closeModal() {

    applicationModal.close();

}


// =====================================
// 4. Modal Event Listeners
// =====================================

addApplicationBtn.addEventListener("click", openModal);

closeModalBtn.addEventListener("click", closeModal);

cancelBtn.addEventListener("click", closeModal);


// =====================================
// 5. Add Job Application
// =====================================

applicationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const company = companyInput.value.trim();
    const position = positionInput.value.trim();


    // Validate Required Fields

    if (!company || !position || !appliedDateInput.value) {

        alert("Please complete all required fields.");

        return;

    }


    // Create Application Object

    const application = {

        id: nextId++,
        company: company,
        position: position,
        jobType: jobTypeInput.value,
        appliedDate: appliedDateInput.value,
        status: statusInput.value,
        jobUrl: jobUrlInput.value.trim(),
        interviewDate: interviewDateInput.value,
        notes: notesInput.value.trim()

    };


    // Add Application to Array

    applications.push(application);


    // Update Dashboard and Application Table

    updateSummary();

    renderApplications();


    // Reset and Close Form

    applicationForm.reset();

    closeModal();

});


// =====================================
// 6. Update Dashboard Statistics
// =====================================

function updateSummary() {

    // Total Applications

    totalApplications.textContent = applications.length;


    // Applied Applications

    appliedCount.textContent = applications.filter(

        application => application.status === "Applied"

    ).length;


    // Interview Applications

    interviewCount.textContent = applications.filter(

        application => application.status === "Interview"

    ).length;


    // Job Offers

    offerCount.textContent = applications.filter(

        application => application.status === "Offer"

    ).length;


    // Rejected Applications

    rejectedCount.textContent = applications.filter(

        application => application.status === "Rejected"

    ).length;

}


// =====================================
// 7. Display Job Applications
// =====================================

function renderApplications() {

    // Clear Existing Table Content

    applicationList.replaceChildren();


    // Handle Empty Application List

    if (applications.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 6;

        cell.className = "empty-state";

        cell.textContent = "No job applications added yet.";

        row.appendChild(cell);

        applicationList.appendChild(row);

        return;

    }


    // Display Each Application

    applications.forEach(application => {

        const row = document.createElement("tr");


        // Company Name

        const companyCell = document.createElement("td");

        companyCell.textContent = application.company;


        // Job Position

        const positionCell = document.createElement("td");

        positionCell.textContent = application.position;


        // Job Type

        const jobTypeCell = document.createElement("td");

        jobTypeCell.textContent = application.jobType;


        // Applied Date

        const dateCell = document.createElement("td");

        dateCell.textContent = application.appliedDate;


        // Application Status

        const statusCell = document.createElement("td");

        const badge = document.createElement("span");

        badge.textContent = application.status;

        badge.className = "status-badge " +

            application.status.toLowerCase().replaceAll(" ", "-");


        statusCell.appendChild(badge);


        // Action Buttons - Implement Later

        const actionCell = document.createElement("td");

        actionCell.textContent = "—";


        // Add Cells to Row

        row.append(

            companyCell,
            positionCell,
            jobTypeCell,
            dateCell,
            statusCell,
            actionCell

        );


        // Add Row to Table

        applicationList.appendChild(row);

    });

}


// =====================================
// 8. Initialize Application
// =====================================

updateSummary();

renderApplications();
