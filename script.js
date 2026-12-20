
// =====================================
// Select HTML Elements
// =====================================

const addApplicationBtn = document.getElementById("add-application-btn");

const applicationModal = document.getElementById("application-modal");

const closeModalBtn = document.getElementById("close-modal-btn");

const cancelBtn = document.getElementById("cancel-btn");

const applicationForm = document.getElementById("application-form");


// =====================================
// Open Application Modal
// =====================================

function openModal() {

    applicationForm.reset();

    applicationModal.showModal();

}


// =====================================
// Close Application Modal
// =====================================

function closeModal() {

    applicationModal.close();

}


// =====================================
// Event Listeners
// =====================================

addApplicationBtn.addEventListener("click", openModal);

closeModalBtn.addEventListener("click", closeModal);

cancelBtn.addEventListener("click", closeModal);


// =====================================
// Prevent Form Submission
// =====================================

applicationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Application saving functionality will be added later.");

});
