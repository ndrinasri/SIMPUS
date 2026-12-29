const patientForm = document.getElementById("patientForm");
const medicalRecordNumberInput = document.getElementById("medicalRecordNumber");
const patientNameInput = document.getElementById("patientName");
const birthDateInput = document.getElementById("birthDate");
const genderInput = document.getElementById("gender");
const addressInput = document.getElementById("address");
const phoneNumberInput = document.getElementById("phoneNumber");
const complaintInput = document.getElementById("complaint");

const patientTableBody = document.getElementById("patientTableBody");
const totalPatientsElement = document.getElementById("totalPatients");
const formMessage = document.getElementById("formMessage");

// Validasi khusus di bawah ini akan menampilkan pesan pada formMessage.
patientForm.noValidate = true;

function showMessage(message) {
  formMessage.textContent = message;
}

function getPatientData() {
  return {
    medicalRecordNumber: medicalRecordNumberInput.value.trim(),
    patientName: patientNameInput.value.trim(),
    birthDate: birthDateInput.value.trim(),
    gender: genderInput.value.trim(),
    address: addressInput.value.trim(),
    phoneNumber: phoneNumberInput.value.trim(),
    complaint: complaintInput.value.trim()
  };
}

function findFirstMissingField(patient) {
  const requiredFields = [
    { value: patient.medicalRecordNumber, input: medicalRecordNumberInput },
    { value: patient.patientName, input: patientNameInput },
    { value: patient.birthDate, input: birthDateInput },
    { value: patient.gender, input: genderInput },
    { value: patient.address, input: addressInput },
    { value: patient.complaint, input: complaintInput }
  ];

  return requiredFields.find((field) => field.value === "");
}

function isDuplicateMedicalRecordNumber(medicalRecordNumber) {
  const newNumber = medicalRecordNumber.toLowerCase();

  return Array.from(patientTableBody.rows).some((row) => {
    const existingNumber = row.cells[1].textContent.trim().toLowerCase();
    return existingNumber === newNumber;
  });
}

function addPatientRow(patient) {
  const row = document.createElement("tr");

  const cellValues = [
    patientTableBody.rows.length + 1,
    patient.medicalRecordNumber,
    patient.patientName,
    patient.birthDate,
    patient.gender,
    patient.address,
    patient.phoneNumber || "-",
    patient.complaint
  ];

  cellValues.forEach((value) => {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.appendChild(cell);
  });

  patientTableBody.appendChild(row);
}

patientForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const patient = getPatientData();
  const missingField = findFirstMissingField(patient);

  if (missingField) {
    showMessage("Kolom wajib harus diisi.");
    missingField.input.focus();
    return;
  }

  if (isDuplicateMedicalRecordNumber(patient.medicalRecordNumber)) {
    showMessage("Nomor rekam medis tersebut sudah terdaftar.");
    medicalRecordNumberInput.focus();
    return;
  }

  addPatientRow(patient);
  totalPatientsElement.textContent = patientTableBody.rows.length;

  patientForm.reset();
  showMessage("Data pasien berhasil disimpan.");
});