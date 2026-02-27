// Tech School Website Script
// Simple student project version

document.addEventListener("DOMContentLoaded", function () {

    // -------------------------
    // Mobile Menu Toggle
    // -------------------------
    var menuBtn = document.getElementById("menuBtn");
    var navLinks = document.getElementById("navLinks");

    if (menuBtn) {
        menuBtn.onclick = function () {
            if (navLinks.style.display === "block") {
                navLinks.style.display = "none";
            } else {
                navLinks.style.display = "block";
            }
        };
    }


    // -------------------------
    // Course Filtering
    // -------------------------
    var filterButtons = document.getElementsByClassName("filter-btn");
    var courses = document.getElementsByClassName("course-card");

    for (var i = 0; i < filterButtons.length; i++) {
        filterButtons[i].onclick = function () {

            var category = this.getAttribute("data-category");

            for (var j = 0; j < courses.length; j++) {

                if (category === "all") {
                    courses[j].style.display = "block";
                } 
                else if (courses[j].classList.contains(category)) {
                    courses[j].style.display = "block";
                } 
                else {
                    courses[j].style.display = "none";
                }
            }
        };
    }


    // -------------------------
    // Course Search
    // -------------------------
    var searchInput = document.getElementById("searchInput");

    if (searchInput) {
        searchInput.onkeyup = function () {

            var value = searchInput.value.toLowerCase();

            for (var i = 0; i < courses.length; i++) {

                var title = courses[i].getElementsByTagName("h3")[0].innerText.toLowerCase();

                if (title.indexOf(value) > -1) {
                    courses[i].style.display = "block";
                } else {
                    courses[i].style.display = "none";
                }
            }
        };
    }


    // -------------------------
    // Enroll Popup
    // -------------------------
    var enrollButtons = document.getElementsByClassName("enroll-btn");
    var modal = document.getElementById("enrollModal");
    var closeBtn = document.getElementById("closeModal");
    var courseNameText = document.getElementById("courseName");

    for (var i = 0; i < enrollButtons.length; i++) {
        enrollButtons[i].onclick = function () {
            var courseName = this.getAttribute("data-course");
            courseNameText.innerText = courseName;
            modal.style.display = "block";
        };
    }

    if (closeBtn) {
        closeBtn.onclick = function () {
            modal.style.display = "none";
        };
    }


    // -------------------------
    // Contact Form Validation
    // -------------------------
    var contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.onsubmit = function (e) {
            e.preventDefault();

            var name = document.getElementById("name").value;
            var email = document.getElementById("email").value;
            var message = document.getElementById("message").value;

            if (name === "" || email === "" || message === "") {
                alert("Please fill in all fields.");
                return false;
            }

            if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
                alert("Please enter a valid email.");
                return false;
            }

            alert("Form submitted successfully!");
            contactForm.reset();
        };
    }


    // -------------------------
    // Scroll To Top Button
    // -------------------------
    var topBtn = document.getElementById("topBtn");

    window.onscroll = function () {

        if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }
    };

    if (topBtn) {
        topBtn.onclick = function () {
            window.scrollTo(0, 0);
        };
    }

});