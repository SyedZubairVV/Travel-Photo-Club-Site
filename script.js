document.addEventListener('DOMContentLoaded', function() {
    const fields = document.querySelectorAll("input[type=text],input[type=email],input[type=password]")
    for (let f of fields){
        f.addEventListener("focus",function(e) {
            e.target.style.backgroundColor = "#fffae0"
        })
        f.addEventListener("blur",function(e) {
            e.target.style.backgroundColor = "#ffffffff"
        })
    }
    function showError(input, span, message) {
        span.textContent = message;
        span.style.display = "block";
        input.classList.add("error-border");
    }

    function clearError(input, span) {
        span.textContent = "";
        span.style.display = "none";
        input.classList.remove("error-border");
    }
    function selectThumb(thumb) {
        for (let t of thumbs){
            t.classList.remove("expanded")
        }
        thumb.classList.add("expanded");
        const city = thumb.dataset.city;
        caption.textContent = "You selected: " + city;
    }
    


    const username = document.querySelector("#username");
    const email = document.querySelector("#email");
    const password = document.querySelector("#password");
    const terms = document.querySelector("#terms");

    const errorUsername = document.querySelector("#error-username");
    const errorEmail = document.querySelector("#error-email");
    const errorPassword = document.querySelector("#error-password");
    const errorTerms = document.querySelector("#error-terms");

    const thumbs = document.querySelectorAll(".thumb");
    const caption = document.querySelector("#image-caption");



    const form = document.querySelector("#signup-form");
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        let isValid = true;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (username.value.trim() === "") {
            showError(username, errorUsername, "Username is required");
            isValid = false;
        } else {
            clearError(username, errorUsername);
        }

        if (email.value.trim() === "" || !emailRegex.test(email.value)) {
            showError(email, errorEmail, "Enter a valid email address");
            isValid = false;
        } else {
            clearError(email, errorEmail);
        }

        if (password.value.length < 8) {
            showError(password, errorPassword, "Password must be at least 8 characters");
            isValid = false;
        } else {
            clearError(password, errorPassword);
        }

        if (!terms.checked) {
            showError(terms, errorTerms, "You must accept the terms");
            isValid = false;
        } else {
            clearError(terms, errorTerms);
        }

        if (isValid) {
            form.reset();
        }
    });

    for (let t of thumbs) {
        t.addEventListener("click", function() {
            selectThumb(this);
        });
        t.addEventListener("keydown", function(e) {
            console.log("key pressed:", e.key);
            if (e.key === "Enter") {
                selectThumb(this);
            }
        });
    }



});




