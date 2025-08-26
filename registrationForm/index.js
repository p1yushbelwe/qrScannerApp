

const uniqueQrId = document.getElementById('attendanceQrId');
const userName = document.getElementById('attendanceUserName');
const userEmail = document.getElementById('attendanceUserEmail');
const registerAttndButton = document.getElementById('registerAttnd');

const memberId = document.getElementById('userCollegeId');
const memberName = document.getElementById('userFullName');
const memberPassword = document.getElementById('userPassword');
const memberRegisterButton = document.getElementById('registerMember');

// Function to log all values
const showValues = () => {
    const uniqueQrId_value = uniqueQrId.value;
    const userName_value = userName.value;
    const userEmail_value = userEmail.value;

    const memberId_value = memberId.value;
    const memberName_value = memberName.value;
    const memberPassword_value = memberPassword.value;

    console.log("Attendance Values:");
    console.log("QR ID:", uniqueQrId_value);
    console.log("Name:", userName_value);
    console.log("Email:", userEmail_value);

    console.log("Member Registration Values:");
    console.log("College ID:", memberId_value);
    console.log("Name:", memberName_value);
    console.log("Password:", memberPassword_value);
};

// Button click handlers
// registerAttndButton.addEventListener('click', showValues);
// memberRegisterButton.addEventListener('click', showValues);
