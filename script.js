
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


// Summary Cards

const totalApplications = document.getElementById("total-applications");
const appliedCount = document.getElementById("applied-count");
const interviewCount = document.getElementById("interview-count");
const offerCount = document.getElementById("offer-count");
const rejectedCount = document.getElementById("rejected-count");


// =====================================
// 2. Application Data
// =====================================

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

    // Validate required fields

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


    // Update Dashboard

    updateSummary();


    // Reset and Close Form

    applicationForm.reset();

    closeModal();

    console.log(applications);

});


// =====================================
// 6. Update Dashboard Statistics
// =====================================

function updateSummary() {

    totalApplications.textContent = applications.length;


    appliedCount.textContent = applications.filter(
        application => application.status === "Applied"
    ).length;


    interviewCount.textContent = applications.filter(
        application => application.status === "Interview"
    ).length;


    offerCount.textContent = applications.filter(
        application => application.status === "Offer"
    ).length;


    rejectedCount.textContent = applications.filter(
        application => application.status === "Rejected"
    ).length;

}


// =====================================
// 7. Initialize Application
// =====================================

updateSummary();
