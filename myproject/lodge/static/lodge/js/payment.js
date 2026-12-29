const storedBooking = localStorage.getItem("bookingData");

if (!storedBooking) {

    alert("No booking information found.");

    window.location.href = "/rooms/";

} else {

    const bookingData = JSON.parse(storedBooking);

    const roomName = document.getElementById("roomName");
    const roomPrice = document.getElementById("roomPrice");
    const facilityPrice = document.getElementById("facilityPrice");
    const totalPrice = document.getElementById("totalPrice");
    const facilityList = document.getElementById("facilityList");
    const payButton = document.getElementById("payButton");


    // Display room

    roomName.textContent = bookingData.room;


    // Display room price

    roomPrice.textContent =
        "Rs. " + bookingData.roomPrice;


    // Display facilities

    facilityList.innerHTML = "";

    if (bookingData.facilities.length === 0) {

        const item = document.createElement("li");

        item.textContent = "No facilities selected";

        facilityList.appendChild(item);

    } else {

        bookingData.facilities.forEach(function(facility) {

            const item = document.createElement("li");

            item.textContent =
                facility.name + " - Rs. " + facility.price;

            facilityList.appendChild(item);

        });

    }


    // Facility price

    facilityPrice.textContent =
        "Rs. " + bookingData.facilityPrice;


    // Total price

    totalPrice.textContent =
        "Rs. " + bookingData.total;


    // Payment methods

    const paymentOptions =
        document.querySelectorAll('input[name="payment"]');


    paymentOptions.forEach(function(option) {

        option.addEventListener("change", function() {

            payButton.disabled = false;

        });

    });


    // Pay Now

    payButton.addEventListener("click", function() {

        const selectedPayment =
            document.querySelector(
                'input[name="payment"]:checked'
            );


        if (!selectedPayment) {

            alert("Please select a payment method.");

            return;

        }


        // eSewa

        if (selectedPayment.value === "esewa") {

            const form = document.createElement("form");

            form.method = "POST";
            form.action = "/esewa_payment/";


            // CSRF

            const csrfInput =
                document.createElement("input");

            csrfInput.type = "hidden";
            csrfInput.name = "csrfmiddlewaretoken";
            csrfInput.value = getCookie("csrftoken");

            form.appendChild(csrfInput);


            // Room ID

            const roomInput =
                document.createElement("input");

            roomInput.type = "hidden";
            roomInput.name = "room_id";
            roomInput.value = bookingData.roomId;

            form.appendChild(roomInput);


            // Total price

            const totalInput =
                document.createElement("input");

            totalInput.type = "hidden";
            totalInput.name = "total_price";
            totalInput.value = bookingData.total;

            form.appendChild(totalInput);


            // Facilities

            const facilitiesInput =
                document.createElement("input");

            facilitiesInput.type = "hidden";
            facilitiesInput.name = "facilities";

            facilitiesInput.value =
                JSON.stringify(bookingData.facilities);

            form.appendChild(facilitiesInput);


            document.body.appendChild(form);

            form.submit();

        }


        // Bank Transfer
else if (selectedPayment.value === "bank") {

    const form = document.createElement("form");

    form.method = "POST";
    form.action = "/bank-payment/";


    const csrfInput =
        document.createElement("input");

    csrfInput.type = "hidden";
    csrfInput.name = "csrfmiddlewaretoken";
    csrfInput.value = getCookie("csrftoken");

    form.appendChild(csrfInput);


    const roomInput =
        document.createElement("input");

    roomInput.type = "hidden";
    roomInput.name = "room_id";
    roomInput.value = bookingData.roomId;

    form.appendChild(roomInput);


    const totalInput =
        document.createElement("input");

    totalInput.type = "hidden";
    totalInput.name = "total_price";
    totalInput.value = bookingData.total;

    form.appendChild(totalInput);


    const facilitiesInput =
        document.createElement("input");

    facilitiesInput.type = "hidden";
    facilitiesInput.name = "facilities";

    facilitiesInput.value =
        JSON.stringify(bookingData.facilities);

    form.appendChild(facilitiesInput);


    document.body.appendChild(form);

    form.submit();

}


        // Khalti

        else if (selectedPayment.value === "khalti") {

            alert(
                "Khalti payment will be connected next."
            );

        }

    });

}


// Get CSRF cookie

function getCookie(name) {

    let cookieValue = null;

    if (document.cookie &&
        document.cookie !== "") {

        const cookies =
            document.cookie.split(";");


        for (
            let i = 0;
            i < cookies.length;
            i++
        ) {

            const cookie = cookies[i].trim();


            if (
                cookie.substring(
                    0,
                    name.length + 1
                ) === name + "="
            ) {

                cookieValue =
                    decodeURIComponent(
                        cookie.substring(
                            name.length + 1
                        )
                    );

                break;

            }

        }

    }

    return cookieValue;

}