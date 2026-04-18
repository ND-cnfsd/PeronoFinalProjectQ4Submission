function validateForm() {
    // Clear stale error and success messages
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("bdayError").innerHTML = "";
    document.getElementById("genderError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("cnfrmPassError").innerHTML = "";
    document.getElementById("successMessage").innerHTML = "";
    document.getElementById("energySourceError").innerHTML = "";
    document.getElementById("goalsError").innerHTML = "";
    document.getElementById("monthlyActionsError").innerHTML = "";
    let isValid = true;

    // Personal information
    const name = document.getElementById("name").value.trim();
    if (name === "") {
        document.getElementById("nameError").innerHTML = "*Please enter your full name.";
        isValid = false;
    }

    const bday = document.getElementById("bday").value;
    if (bday === "") {
        document.getElementById("bdayError").innerHTML = "*Please enter your birthdate.";
        isValid = false;
    }

    const genderOptions = document.getElementsByName("gender");
    let genderSelected = false;
    for (let i = 0; i < genderOptions.length; i++) {
        if (genderOptions[i].checked) {
            genderSelected = true;
            break;
        }
    }
    if (!genderSelected) {
        document.getElementById("genderError").innerHTML = "*Please select your sex.";
        isValid = false;
    }

    // Account details
    const email = document.getElementById("email").value.trim();
    if (email === "") {
        document.getElementById("emailError").innerHTML = "*Please enter your email address.";
        isValid = false;
    } else if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerHTML = "*Please enter a valid email address.";
        isValid = false;
    }

    const user = document.getElementById("user").value.trim();
    const lettersNumbers = /^[A-Za-z0-9]+$/;
    if (user === "") {
        document.getElementById("userError").innerHTML = "*Please choose a username.";
        isValid = false;
    }else if (!user.match(lettersNumbers)) {
        document.getElementById("userError").innerHTML = "*Username must only contain letters and numbers.";
        isValid = false;
    }

    const pass = document.getElementById("pass").value;
    if (pass.length < 8) {
        document.getElementById("passError").innerHTML = "*Password must be at least 8 characters.";
        isValid = false;
    }

    const cnfrmPass = document.getElementById("cnfrmPass").value;
    if (cnfrmPass !== pass) {
        document.getElementById("cnfrmPassError").innerHTML = "*Passwords do not match.";
        isValid = false;
    }

    // Topic questions
    const energySource = document.getElementById("energySource").value;
    if (energySource === "") {
        document.getElementById("energySourceError").innerHTML = "*Please choose a renewable energy source.";
        isValid = false;
    }

    const goalOptions = document.getElementsByName("goals");
    let goalSelected = false;
    for (let i = 0; i < goalOptions.length; i++) {
        if (goalOptions[i].checked) {
            goalSelected = true;
            break;
        }
    }
    if (!goalSelected) {
        document.getElementById("goalsError").innerHTML = "*Please select at least one energy goal.";
        isValid = false;
    }

    const monthlyActionsValue = document.getElementById("monthlyActions").value.trim();
    const monthlyActions = Number(monthlyActionsValue);
    if (monthlyActionsValue === "") {
        document.getElementById("monthlyActionsError").innerHTML = "*Please enter a number of actions.";
        isValid = false;
    }
    if (monthlyActionsValue !== "" && (isNaN(monthlyActions) || monthlyActions < 1)) {
        document.getElementById("monthlyActionsError").innerHTML = "*Enter at least 1 action.";
        isValid = false;
    }
    return isValid;
}