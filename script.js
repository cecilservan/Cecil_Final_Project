
// =====================================
// PAGE NAVIGATION
// =====================================

// SHOW WELCOME PAGE
function showWelcome() {

    document.getElementById("welcomePage")
        .classList.remove("hidden");

    document.getElementById("loginPage")
        .classList.add("hidden");

    document.getElementById("registerPage")
        .classList.add("hidden");

    document.getElementById("homePage")
        .classList.add("hidden");
}


// SHOW LOGIN PAGE
function showLogin() {

    document.getElementById("welcomePage")
        .classList.add("hidden");

    document.getElementById("loginPage")
        .classList.remove("hidden");

    document.getElementById("registerPage")
        .classList.add("hidden");

    document.getElementById("homePage")
        .classList.add("hidden");

    clearMessages();
}


// SHOW REGISTER PAGE
function showRegister() {

    document.getElementById("welcomePage")
        .classList.add("hidden");

    document.getElementById("loginPage")
        .classList.add("hidden");

    document.getElementById("registerPage")
        .classList.remove("hidden");

    document.getElementById("homePage")
        .classList.add("hidden");

    clearMessages();
}


// SHOW HOMEPAGE
function showHome() {

    document.getElementById("welcomePage")
        .classList.add("hidden");

    document.getElementById("loginPage")
        .classList.add("hidden");

    document.getElementById("registerPage")
        .classList.add("hidden");

    document.getElementById("homePage")
        .classList.remove("hidden");

    window.scrollTo(0, 0);
}


// CLEAR MESSAGES
function clearMessages() {

    document.getElementById("loginMessage")
        .innerText = "";

    document.getElementById("registerMessage")
        .innerText = "";
}


// =====================================
// PASSWORD SHOW AND HIDE
// =====================================

function togglePassword(inputId, button) {

    const passwordInput =
        document.getElementById(inputId);

    if (passwordInput.type === "password") {

        passwordInput.type = "text";
        button.innerText = "Hide";

    } else {

        passwordInput.type = "password";
        button.innerText = "Show";

    }
}


// =====================================
// GET REGISTERED USER
// =====================================

function getSavedUser() {

    try {

        return JSON.parse(
            localStorage.getItem("petUser")
        );

    } catch (error) {

        return null;

    }
}


// =====================================
// REGISTER FUNCTION
// =====================================

document.getElementById("registerForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("regName")
        .value.trim();

    const email =
        document.getElementById("regEmail")
        .value.trim().toLowerCase();

    const password =
        document.getElementById("regPassword")
        .value;

    const confirmPassword =
        document.getElementById("regConfirm")
        .value;

    const message =
        document.getElementById("registerMessage");


    // PASSWORD REQUIREMENTS
    const passwordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}$/;


    // CHECK PASSWORD
    if (!passwordPattern.test(password)) {

        message.style.color = "#dc2626";

        message.innerText =
            "Password must have at least 8 characters, one uppercase letter, one lowercase letter, and one number.";

        return;
    }


    // CHECK CONFIRM PASSWORD
    if (password !== confirmPassword) {

        message.style.color = "#dc2626";

        message.innerText =
            "Passwords do not match!";

        return;
    }


    // CHECK EXISTING ACCOUNT
    const existingUser = getSavedUser();

    if (existingUser &&
        existingUser.email === email) {

        message.style.color = "#dc2626";

        message.innerText =
            "This email is already registered!";

        return;
    }


    // SAVE ACCOUNT
    const user = {

        name: name,
        email: email,
        password: password

    };


    try {

        localStorage.setItem(
            "petUser",
            JSON.stringify(user)
        );

        message.style.color = "#15803d";

        message.innerText =
            "Registration successful! You can now login.";

        document.getElementById("registerForm")
            .reset();

        setTimeout(function() {

            showLogin();

        }, 1500);

    } catch (error) {

        message.style.color = "#dc2626";

        message.innerText =
            "Unable to save account. Check browser storage.";

    }

});


// =====================================
// LOGIN FUNCTION
// =====================================

document.getElementById("loginForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const email =
        document.getElementById("loginEmail")
        .value.trim().toLowerCase();

    const password =
        document.getElementById("loginPassword")
        .value;

    const message =
        document.getElementById("loginMessage");


    // GET REGISTERED ACCOUNT
    const savedUser = getSavedUser();


    // CHECK ACCOUNT
    if (!savedUser) {

        message.style.color = "#dc2626";

        message.innerText =
            "No account found. Please register first.";

        return;
    }


    // VERIFY LOGIN
    if (
        email === savedUser.email &&
        password === savedUser.password
    ) {

        message.style.color = "#15803d";

        message.innerText =
            "Login successful! Welcome!";


        // SAVE LOGIN SESSION
        sessionStorage.setItem(
            "petLoggedIn",
            "true"
        );


        // OPEN HOMEPAGE
        setTimeout(function() {

            document.getElementById("loginForm")
                .reset();

            showHome();

        }, 1000);

    } else {

        message.style.color = "#dc2626";

        message.innerText =
            "Incorrect email or password!";

    }

});


// =====================================
// LOGOUT FUNCTION
// =====================================

function logout() {

    const confirmLogout = confirm(
        "Are you sure you want to logout?"
    );

    if (confirmLogout) {

        sessionStorage.removeItem("petLoggedIn");

        showWelcome();

    }

}


// =====================================
// PET CARE INSTRUCTIONS
// =====================================

const petTips = {

    // HYGIENE
    hygiene: {

        title: "🧼 PET HYGIENE",

        tips: [

            [
                "🛏️",
                "Clean Sleeping Area",
                "Keep your pet's sleeping area clean and dry to prevent dirt and bacteria."
            ],

            [
                "🛁",
                "Regular Bathing",
                "Bathe your pet when needed using a pet-safe shampoo."
            ],

            [
                "🥣",
                "Clean Food Bowls",
                "Wash food and water bowls regularly to avoid contamination."
            ],

            [
                "👂",
                "Check Body Parts",
                "Check your pet's ears, eyes, and paws for dirt or unusual changes."
            ]

        ]

    },


    // FEEDING
    feeding: {

        title: "🥣 PROPER FEEDING",

        tips: [

            [
                "🍖",
                "Nutritious Food",
                "Give your pet food appropriate for its age, size, and health needs."
            ],

            [
                "💧",
                "Clean Drinking Water",
                "Always provide fresh and clean drinking water."
            ],

            [
                "⏰",
                "Feeding Schedule",
                "Follow a regular feeding schedule every day."
            ],

            [
                "🚫",
                "Avoid Harmful Foods",
                "Never give chocolate, onions, garlic, or other foods that may be toxic to pets."
            ]

        ]

    },


    // GROOMING
    grooming: {

        title: "✂️ PET GROOMING",

        tips: [

            [
                "🪮",
                "Brush Fur",
                "Brush your pet's fur regularly to remove loose hair and prevent tangles."
            ],

            [
                "💅",
                "Trim Nails",
                "Trim nails carefully when they become too long."
            ],

            [
                "🦷",
                "Dental Care",
                "Clean your pet's teeth using pet-safe dental products."
            ],

            [
                "🐾",
                "Paw Cleaning",
                "Clean your pet's paws after outdoor activities."
            ]

        ]

    },


    // HEALTH CARE
    health: {

        title: "🏥 PET HEALTH CARE",

        tips: [

            [
                "💉",
                "Vaccination",
                "Keep your pet's vaccinations updated according to veterinary advice."
            ],

            [
                "🩺",
                "Regular Checkups",
                "Visit a veterinarian for regular health examinations."
            ],

            [
                "🌡️",
                "Observe Behavior",
                "Watch for changes in appetite, energy, or behavior."
            ],

            [
                "💊",
                "Proper Medication",
                "Only give medicines prescribed or recommended by a veterinarian."
            ]

        ]

    },


    // EXERCISE
    exercise: {

        title: "🐕 PET EXERCISE",

        tips: [

            [
                "🚶",
                "Daily Walks",
                "Take your dog for regular walks appropriate for its age and ability."
            ],

            [
                "⚽",
                "Play Activities",
                "Provide toys and activities to keep your pet active."
            ],

            [
                "🏃",
                "Stay Active",
                "Give your pet enough physical activity every day."
            ],

            [
                "🌳",
                "Outdoor Time",
                "Allow safe outdoor activities while supervising your pet."
            ]

        ]

    },


    // SAFETY
    safety: {

        title: "❤️ PET SAFETY",

        tips: [

            [
                "⚠️",
                "Avoid Dangerous Objects",
                "Keep sharp objects and small dangerous items away from pets."
            ],

            [
                "🧴",
                "Store Chemicals Safely",
                "Keep cleaning products and harmful chemicals out of reach."
            ],

            [
                "🏠",
                "Safe Environment",
                "Make sure your home is safe and comfortable for your pet."
            ],

            [
                "❤️",
                "Give Attention",
                "Spend time with your pet and never leave it in dangerous situations."
            ]

        ]

    }

};


// =====================================
// OPEN PET CARE POPUP
// =====================================

function showTips(category) {

    const data = petTips[category];

    if (!data) {
        return;
    }

    document.getElementById("instructionTitle")
        .innerText = data.title;

    let output = "";

    data.tips.forEach(function(tip) {

        output += `

            <div class="tip">

                <div class="tip-icon">
                    ${tip[0]}
                </div>

                <div>

                    <h3>${tip[1]}</h3>

                    <p>${tip[2]}</p>

                </div>

            </div>

        `;

    });

    document.getElementById("instructionContent")
        .innerHTML = output;

    document.getElementById("petModal")
        .style.display = "flex";

}


// =====================================
// CLOSE PET CARE POPUP
// =====================================

function closeTips() {

    document.getElementById("petModal")
        .style.display = "none";

}


// CLOSE POPUP WHEN CLICKING OUTSIDE
window.addEventListener("click", function(event) {

    const modal =
        document.getElementById("petModal");

    if (event.target === modal) {

        closeTips();

    }

});


// =====================================
// CLOSE POPUP USING ESCAPE KEY
// =====================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeTips();

    }

});


// =====================================
// EXPLORE PET CARE BUTTON
// =====================================

function goToCategories() {

    document.getElementById("categories")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// =====================================
// INITIAL PAGE
// =====================================

document.addEventListener("DOMContentLoaded", function() {

    // Always show welcome page first
    showWelcome();

});
                  
