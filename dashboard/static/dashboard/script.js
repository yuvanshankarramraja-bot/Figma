
// ========================================
// STUDIO WORKSPACE - JAVASCRIPT
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    // GET HTML ELEMENTS

    const projectDialog = document.getElementById("projectDialog");

    const newProjectBtn = document.getElementById("newProjectBtn");

    const quickCreateBtn = document.getElementById("quickCreateBtn");

    const closeDialogBtn = document.getElementById("closeDialogBtn");

    const cancelBtn = document.getElementById("cancelBtn");

    const projectName = document.getElementById("projectName");

    const projectForm = document.getElementById("projectForm");


    // ========================================
    // OPEN PROJECT DIALOG
    // ========================================

    function openProjectDialog() {

        if (projectDialog) {
            projectDialog.showModal();

            if (projectName) {
                projectName.focus();
            }
        }

    }


    // ========================================
    // CLOSE PROJECT DIALOG
    // ========================================

    function closeProjectDialog() {

        if (projectDialog) {
            projectDialog.close();
        }

    }


    // ========================================
    // NEW PROJECT BUTTON
    // ========================================

    if (newProjectBtn) {

        newProjectBtn.addEventListener("click", function () {

            openProjectDialog();

        });

    }


    // ========================================
    // QUICK CREATE BUTTON
    // ========================================

    if (quickCreateBtn) {

        quickCreateBtn.addEventListener("click", function () {

            openProjectDialog();

        });

    }


    // ========================================
    // CLOSE BUTTON
    // ========================================

    if (closeDialogBtn) {

        closeDialogBtn.addEventListener("click", function () {

            closeProjectDialog();

        });

    }


    // ========================================
    // CANCEL BUTTON
    // ========================================

    if (cancelBtn) {

        cancelBtn.addEventListener("click", function () {

            closeProjectDialog();

        });

    }


    // ========================================
    // PROJECT FORM VALIDATION
    // ========================================

    if (projectForm) {

        projectForm.addEventListener("submit", function (event) {

            const name = projectName.value.trim();

            if (name === "") {

                event.preventDefault();

                alert("Please enter a project name.");

                projectName.focus();

                return;

            }

        });

    }


    // ========================================
    // PROJECT PROGRESS BAR
    // ========================================

    const progressBars = document.querySelectorAll(".progress-fill");

    progressBars.forEach(function (bar) {

        let progress = Number(bar.dataset.progress);

        if (!Number.isFinite(progress)) {
            progress = 0;
        }

        progress = Math.max(0, Math.min(progress, 100));

        bar.style.width = progress + "%";

    });


    // ========================================
    // SEARCH INPUT
    // ========================================

    const searchInput = document.querySelector(
        '.search input[name="q"]'
    );

    if (searchInput) {

        searchInput.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                searchInput.value = "";

            }

        });

    }


    // ========================================
    // SMOOTH NAVIGATION
    // ========================================

    document.querySelectorAll('.nav-links a[href^="#"]').forEach(
        function (link) {

            link.addEventListener("click", function () {

                const targetId = link.getAttribute("href");

                const target = document.querySelector(targetId);

                if (target) {

                    target.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            });

        }
    );


    console.log("Studio Dashboard JavaScript Loaded Successfully!");

});
