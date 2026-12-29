let editBtn = document.getElementById("editBtn");

let inputs = document.querySelectorAll(".profile-details input");

editBtn.addEventListener("click", function() {

    if (editBtn.innerText === "Edit Profile") {

        inputs.forEach(function(input) {
            input.disabled = false;
        });

        editBtn.innerText = "Save Changes";

    } else {

        inputs.forEach(function(input) {
            input.disabled = true;
        });

        editBtn.innerText = "Edit Profile";

        alert("Profile updated successfully.");

    }

});


let passwordBtn = document.getElementById("passwordBtn");

passwordBtn.addEventListener("click", function() {

    alert("Change password section will be added later.");

});