// Header Search Category Label & Form Submit
document.addEventListener("DOMContentLoaded", () => {
    const catSelect = document.getElementById("search-cat");
    const catLabel = document.getElementById("cat-label");
    const searchForm = document.getElementById("search-form");
    const searchInput = document.getElementById("search-input");

    if (catSelect && catLabel) {
        catSelect.addEventListener("change", () => {
            const option = catSelect.options[catSelect.selectedIndex];
            catLabel.textContent = option.value === "all" ? "All" : option.text;
        });
    }

    if (searchForm && searchInput) {
        searchForm.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!searchInput.value.trim()) {
                searchInput.focus();
            }
        });
    }
});
