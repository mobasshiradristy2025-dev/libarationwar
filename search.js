// ===============================
// Document Search Functionality
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.getElementById("searchInput");
    const documentCards = document.querySelectorAll(".document");
    const container = document.getElementById("documentContainer");

    // Create "No Results" Message
    const noResult = document.createElement("div");
    noResult.className = "col-12 text-center mt-5";
    noResult.innerHTML = `
        <h3 class="text-danger">No Documents Found</h3>
        <p>Try searching with another keyword.</p>
    `;
    noResult.style.display = "none";
    container.appendChild(noResult);

    // Search Event
    searchInput.addEventListener("keyup", () => {

        const keyword = searchInput.value.toLowerCase().trim();

        let found = false;

        documentCards.forEach(card => {

            const title = card.querySelector(".card-title").textContent.toLowerCase();
            const description = card.querySelector(".card-text").textContent.toLowerCase();

            if (
                title.includes(keyword) ||
                description.includes(keyword)
            ) {

                card.style.display = "block";
                found = true;

            } else {

                card.style.display = "none";

            }

        });

        noResult.style.display = found ? "none" : "block";

    });

});

// ===============================
// Clear Search with ESC Key
// ===============================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        const searchInput = document.getElementById("searchInput");

        if (searchInput) {

            searchInput.value = "";

            searchInput.dispatchEvent(new Event("keyup"));

        }

    }

});

// ===============================
// Highlight Search Box on Focus
// ===============================

const input = document.getElementById("searchInput");

if (input) {

    input.addEventListener("focus", () => {

        input.style.border = "2px solid #dc3545";
        input.style.boxShadow = "0 0 10px rgba(220,53,69,.4)";

    });

    input.addEventListener("blur", () => {

        input.style.border = "";
        input.style.boxShadow = "";

    });

}

console.log("Document Search Loaded Successfully");