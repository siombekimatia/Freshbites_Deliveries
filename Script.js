document.addEventListener("DOMContentLoaded", function () {
    // Search Bar Event Listener
    const searchBar = document.getElementById("search-bar");
    if (searchBar) {
        searchBar.addEventListener("keyup", function (event) {
            if (event.key === "Enter") {
                alert("Search feature coming soon!");
            }
        });
    }

    
    // Button Click Logging
    const buttons = document.querySelectorAll("button");
    buttons.forEach(button => {
        button.addEventListener("click", function () {
            console.log(`Button clicked: ${this.textContent}`);
        });
    });

    // Sign-Up Elements
    const openSignUpBtn = document.getElementById("openSignup");
    const signUpPopup = document.getElementById("signupPopup");
    const closeSignUpBtn = document.getElementById("closeSignup");
    const signUpForm = document.getElementById("signupForm");

    // Log-In Elements
    const openLogInBtn = document.getElementById("openLogIn");
    const logInPopup = document.getElementById("loginPopup");
    const closeLogInBtn = document.getElementById("closeLogIn");
    const logInForm = document.getElementById("loginForm");

    //Track Order Elements
    const openTrackOrderBtn = document.getElementById("openTrackOrder");
    const trackOrderPopup = document.getElementById("trackOrderPopup");
    const closeTrackOrderBtn = document.getElementById("closeTrackOrder");

    //Select Order Elements
    const searchButton = document.getElementById("searchOrder");
    const orderSelect = document.getElementById("orderSelect");
    const orderPopup = document.getElementById("orderPopup");
    const closeOrderPopup = document.getElementById("closeOrderPopup");
    const orderImage = document.getElementById("orderImage");
    const orderPrice = document.getElementById("orderPrice");

    //Image and price data for orders
    const orderData = {
        burger: { img: "My Images/Burger.jpg", price: "$5.99" },
        pizza: { img: "My Images/pizza.jpg", price: "$8.99" },
        sushi: { img: "My Images/sushi.jpg", price: "$12.99" },
        pasta: { img: "My Images/pasta.jpg", price: "$7.99" }
    };   
    // Sign-Up Popup Handlers
    if (openSignUpBtn && signUpPopup && closeSignUpBtn && signUpForm) {
        openSignUpBtn.addEventListener("click", function () {
            signUpPopup.style.display = "block";
        });

        closeSignUpBtn.addEventListener("click", function () {
            signUpPopup.style.display = "none";
        });

        window.addEventListener("click", function (event) {
            if (event.target === signUpPopup) {
                signUpPopup.style.display = "none";
            }
        });

        // Handle Sign-Up Form Submission
        signUpForm.addEventListener("submit", function (event) {
            event.preventDefault();
            alert("Successfully signed up!");
            signUpPopup.style.display = "none";
            signUpForm.reset();
        });
    }

    // Log-In Popup Handlers
    if (openLogInBtn && logInPopup && closeLogInBtn && logInForm) {
        openLogInBtn.addEventListener("click", function () {
            logInPopup.style.display = "block";
        });

        closeLogInBtn.addEventListener("click", function () {
            logInPopup.style.display = "none";
        });

        window.addEventListener("click", function (event) {
            if (event.target === logInPopup) {
                logInPopup.style.display = "none";
            }
        });

        // Handle Log-In Form Submission
        logInForm.addEventListener("submit", function (event) {
            event.preventDefault();
            alert("Successfully logged in!");
            logInPopup.style.display = "none";
            logInForm.reset();
        });
    }

    // Track Order Popup Handlers
    if (openTrackOrderBtn && trackOrderPopup && closeTrackOrderBtn) {
        openTrackOrderBtn.addEventListener("click", function () {
            trackOrderPopup.style.display = "block";
        });

        closeTrackOrderBtn.addEventListener("click", function () {
            trackOrderPopup.style.display = "none";
        });

        window.addEventListener("click", function (event) {
            if (event.target === trackOrderPopup) {
                trackOrderPopup.style.display = "none";
            }
        });
    }

// Search Button
searchButton.addEventListener("click", function () {
    const selectedOrder = orderSelect.value;

    if (selectedOrder && orderData[selectedOrder]) {
        orderImage.src = orderData[selectedOrder].img;
        orderPrice.textContent = `Price: ${orderData[selectedOrder].price}`;
        orderPopup.style.display = "block";
    } else {
        alert("Please select an order before searching.");
    }
});

closeOrderPopup.addEventListener("click", function () {
    orderPopup.style.display = "none";
    orderSelect.selectedIndex=0;
});

window.addEventListener("click", function (event) {
    if (event.target === orderPopup) {
        orderPopup.style.display = "none";
    }
});
});

// Contact Form Submission
const contactForm = document.querySelector("form");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Thank you for reaching out! We will get back to you soon.");
        contactForm.reset();
    });
}

