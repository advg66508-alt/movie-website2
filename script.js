// =========================
// ACTIVE CATEGORY
// =========================

let activeCategory = "all";


// =========================
// SEARCH MOVIES
// =========================

function searchMovies() {

    const input =
        document.getElementById("searchInput");

    const keyword =
        input
            ? input.value.toLowerCase().trim()
            : "";

    const movies =
        document.querySelectorAll(".movie-card");

    const noResults =
        document.getElementById("noResults");

    let foundMovies = 0;


    movies.forEach(function(movie) {

        const title =
            movie.getAttribute("data-title") || "";

        const text =
            movie.innerText || "";

        const category =
            movie.getAttribute("data-category") || "";


        const movieText =
            (title + " " + text).toLowerCase();


        const matchSearch =
            movieText.includes(keyword);


        const matchCategory =
            activeCategory === "all" ||
            category === activeCategory;


        if (matchSearch && matchCategory) {

            movie.style.display = "";

            foundMovies++;

        } else {

            movie.style.display = "none";

        }

    });


    // =========================
    // NO RESULTS
    // =========================

    if (noResults) {

        if (foundMovies === 0) {

            noResults.style.display = "block";

        } else {

            noResults.style.display = "none";

        }

    }

}



// =========================
// FILTER MOVIES
// =========================

function filterMovies(category) {

    activeCategory = category;


    const buttons =
        document.querySelectorAll(
            ".categories button"
        );


    buttons.forEach(function(button) {

        button.classList.remove("active");

    });


    buttons.forEach(function(button) {

        const onclickText =
            button.getAttribute("onclick");


        if (
            onclickText ===
            "filterMovies('" + category + "')"
        ) {

            button.classList.add("active");

        }

    });


    searchMovies();

}



// =========================
// SLIDE MOVIES
// =========================

function slideMovies(direction) {

    const movies =
        document.querySelector(".movies");


    if (!movies) {

        return;

    }


    movies.scrollBy({

        left: direction * 500,

        behavior: "smooth"

    });

}



// =========================
// SEARCH WHILE TYPING
// =========================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        const searchInput =
            document.getElementById(
                "searchInput"
            );


        if (searchInput) {

            searchInput.addEventListener(
                "input",
                searchMovies
            );

        }


        // ตั้งค่า All เป็นค่าเริ่มต้น

        const allButton =
            document.querySelector(
                ".categories button"
            );


        if (allButton) {

            allButton.classList.add(
                "active"
            );

        }


        searchMovies();

    }
);