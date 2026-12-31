// Header Search Category Label & Form Submit
document.addEventListener("DOMContentLoaded", () => {
    const catSelect = document.getElementById("search-cat");
    const catLabel = document.getElementById("cat-label");
    const searchForm = document.getElementById("search-form");
    const searchInput = document.getElementById("search-input");
    const searchStatus = document.getElementById("search-status");

    if (catSelect && catLabel) {
        catSelect.addEventListener("change", () => {
            const option = catSelect.options[catSelect.selectedIndex];
            catLabel.textContent = option.value === "all" ? "All" : option.text;
        });
    }

    if (searchForm && searchInput) {
        searchForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const query = searchInput.value.trim();
            if (!query) {
                if (searchStatus) searchStatus.textContent = "Enter a product name to search.";
                searchInput.focus();
                return;
            }

            const category = catSelect?.selectedOptions[0]?.text || "All Categories";
            if (searchStatus) {
                searchStatus.textContent = `Demo search: “${query}” in ${category}.`;
            }
        });
    }
});
