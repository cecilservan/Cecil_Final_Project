
// PAGE ELEMENTS
const loginPage = document.getElementById("loginPage");
const registerPage = document.getElementById("registerPage");
const homePage = document.getElementById("homePage");


// SHOW LOGIN
function showLogin() {
    loginPage.classList.remove("hidden");
    registerPage.classList.add("hidden");
    homePage.classList.add("hidden");
}

// SHOW REGISTER
function showRegister() {
    loginPage.classList.add("hidden");
    registerPage.classList.remove("hidden");
    homePage.classList.add("hidden");
}


// CHECK LOGIN SESSION
function checkLogin() {
    const user = localStorage.getItem("loggedInUser");

    if (user) {
        loginPage.classList.add("hidden");
        registerPage.classList.add("hidden");
        homePage.classList.remove("hidden");
    } else {
        showLogin();
    }
}

checkLogin();


// REGISTER ACCOUNT
document.getElementById("registerForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regConfirm").value;
    const message = document.getElementById("registerMessage");

    if (password !== confirm) {
        message.style.color = "red";
        message.innerText = "Passwords do not match!";
        return;
    }

    let users = JSON.parse(localStorage.getItem("petUsers")) || [];

    const existing = users.find(user => user.email === email);

    if (existing) {
        message.style.color = "red";
        message.innerText = "Email is already registered!";
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("petUsers", JSON.stringify(users));

    message.style.color = "green";
    message.innerText = "Registration successful!";

    document.getElementById("registerForm").reset();

    setTimeout(showLogin, 1000);
});


// LOGIN ACCOUNT
document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    let users = JSON.parse(localStorage.getItem("petUsers")) || [];

    const user = users.find(account =>
        account.email === email &&
        account.password === password
    );

    if (user) {

        localStorage.setItem("loggedInUser", JSON.stringify({
            name: user.name,
            email: user.email
        }));

        message.style.color = "green";
        message.innerText = "Login successful!";

        document.getElementById("loginForm").reset();

        setTimeout(function() {
            checkLogin();
        }, 700);

    } else {

        message.style.color = "red";
        message.innerText = "Incorrect email or password!";

    }

});


// LOGOUT
function logout() {
    localStorage.removeItem("loggedInUser");
    showLogin();
    window.scrollTo(0, 0);
}


// PET CARE INSTRUCTIONS
const petTips = {
    hygiene: {
        title: "🧼 PET HYGIENE",
        tips: [
            ["🛏️","Clean Sleeping Area","Keep your pet's sleeping area clean and dry."],
            ["🛁","Regular Bathing","Bathe your pet when needed using pet-safe shampoo."],
            ["🥣","Clean Food Bowls","Wash food and water bowls regularly."],
            ["👂","Check Body Parts","Check ears, eyes, and paws for unusual changes."]
        ]
    },

    feeding: {
        title: "🥣 PROPER FEEDING",
        tips: [
            ["🍖","Nutritious Food","Give your pet food appropriate for its age and size."],
            ["💧","Clean Drinking Water","Always provide fresh and clean drinking water."],
            ["⏰","Feeding Schedule","Follow a regular feeding schedule."],
            ["🚫","Avoid Harmful Foods","Avoid chocolate, onions, garlic, and other toxic foods."]
        ]
    },

    grooming: {
        title: "✂️ PET GROOMING",
        tips: [
            ["🪮","Brush Fur","Brush your pet's fur regularly."],
            ["💅","Trim Nails","Trim nails carefully when they become too long."],
            ["🦷","Dental Care","Clean your pet's teeth using pet-safe products."],
            ["🐾","Paw Cleaning","Clean your pet's paws after outdoor activities."]
        ]
    },

    health: {
        title: "🏥 PET HEALTH CARE",
        tips: [
            ["💉","Vaccination","Keep vaccinations updated according to veterinary advice."],
            ["🩺","Regular Checkups","Visit a veterinarian for regular examinations."],
            ["🌡️","Observe Behavior","Watch for changes in appetite, energy, or behavior."],
            ["💊","Proper Medication","Only give medicines recommended by a veterinarian."]
        ]
    },

    exercise: {
        title: "🐕 PET EXERCISE",
        tips: [
            ["🚶","Daily Walks","Take your dog for walks appropriate for its age and ability."],
            ["⚽","Play Activities","Provide toys and fun activities."],
            ["🏃","Stay Active","Give your pet enough physical activity."],
            ["🌳","Outdoor Time","Allow safe outdoor activities while supervising your pet."]
        ]
    },

    safety: {
        title: "❤️ PET SAFETY",
        tips: [
            ["⚠️","Avoid Dangerous Objects","Keep sharp objects away from pets."],
            ["🧴","Store Chemicals Safely","Keep cleaning products out of reach."],
            ["🏠","Safe Environment","Make sure your home is safe and comfortable."],
            ["❤️","Give Attention","Spend time with your pet and keep it safe."]
        ]
    }
};


// SHOW PET CARE TIPS
function showTips(category) {

    const data = petTips[category];

    if (!data) return;

    document.getElementById("instructionTitle").innerText = data.title;

    let output = "";

    data.tips.forEach(function(tip) {

        output += `
            <div class="tip">
                <div class="tip-icon">${tip[0]}</div>
                <div>
                    <h3>${tip[1]}</h3>
                    <p>${tip[2]}</p>
                </div>
            </div>
        `;

    });

    document.getElementById("instructionContent").innerHTML = output;

    document.getElementById("petModal").style.display = "flex";
}


// CLOSE POPUP
function closeTips() {
    document.getElementById("petModal").style.display = "none";
}


// CLOSE MODAL WHEN CLICKING OUTSIDE
window.addEventListener("click", function(event) {
    const modal = document.getElementById("petModal");

    if (event.target === modal) {
        closeTips();
    }
});


// ESCAPE KEY
window.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeTips();
    }
});


// EXPLORE PET CARE
function goToCategories() {
    document.getElementById("categories").scrollIntoView({
        behavior: "smooth"
    });
}
