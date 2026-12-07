
const items = document.querySelectorAll(".explore-item");

items.forEach(function(item) {
    item.classList.add("hidden");
});

function revealItems() {
    items.forEach(function(item) {
        const position = item.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 50) {
            item.classList.remove("hidden");
            item.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealItems);
window.addEventListener("load", revealItems);

revealItems();

const storySearch = document.getElementById("storySearch");
const filterButtons = document.querySelectorAll(".filter-button");
const storyCards = document.querySelectorAll(".story-card");
const noStories = document.getElementById("noStories");

let selectedCategory = "all";

function filterStories() {
    let keyword = storySearch.value.toLowerCase();
    let visibleStories = 0;

    storyCards.forEach(function(card) {
        let category = card.dataset.category;
        let content = card.textContent.toLowerCase();

        let matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        let matchesSearch = content.includes(keyword);

        if (matchesCategory && matchesSearch) {
            card.style.display = "";
            visibleStories++;
        } else {
            card.style.display = "none";
        }
    });

    noStories.hidden = visibleStories !== 0;
}

if (storySearch) {
    storySearch.addEventListener("input", filterStories);

    filterButtons.forEach(function(button) {
        button.addEventListener("click", function() {

            filterButtons.forEach(function(item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            selectedCategory = button.dataset.category;

            filterStories();
        });
    });
}

const storyForm = document.getElementById("storyForm");

if (storyForm) {

    const authorName = document.getElementById("authorName");
    const anonymous = document.getElementById("anonymous");
    const storyTitle = document.getElementById("storyTitle");
    const storyMessage = document.getElementById("storyMessage");
    const characterCount = document.getElementById("characterCount");
    const storySuccess = document.getElementById("storySuccess");
    const successMessage = document.getElementById("successMessage");
    const writeAnother = document.getElementById("writeAnother");

    anonymous.addEventListener("change", function() {

        if (anonymous.checked) {
            authorName.value = "";
            authorName.disabled = true;
        } else {
            authorName.disabled = false;
        }

    });

    storyMessage.addEventListener("input", function() {

        characterCount.textContent =
            storyMessage.value.length + " / 1500 characters";

        if (storyMessage.value.length >= 1400) {
            characterCount.style.color = "#b64a4e";
        } else {
            characterCount.style.color = "#a28b75";
        }

    });

    storyForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (storyMessage.value.trim().length < 30) {
            alert("Please write at least 30 characters.");
            storyMessage.focus();
            return;
        }

        if (storyTitle.value.trim() === "") {
            alert("Please enter a story title.");
            storyTitle.focus();
            return;
        }

        let name = authorName.value.trim();

        if (anonymous.checked || name === "") {
            name = "Anonymous";
        }

        successMessage.textContent =
            "Thank you, " + name + ". Your story, \"" +
            storyTitle.value.trim() +
            "\", has completed the form demonstration.";

        storyForm.reset();
        authorName.disabled = false;
        characterCount.textContent = "0 / 1500 characters";
        characterCount.style.color = "#a28b75";

        storyForm.hidden = true;
        storySuccess.hidden = false;

        storySuccess.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

    writeAnother.addEventListener("click", function() {

        storySuccess.hidden = true;
        storyForm.hidden = false;
        successMessage.textContent = "";

    });

}

const animatedStories = document.querySelectorAll(".story-card");

if (animatedStories.length > 0 &&
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    const storyObserver = new IntersectionObserver(function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                entry.target.classList.remove("story-hidden");
                entry.target.classList.add("story-visible");
                storyObserver.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.1
    });

    animatedStories.forEach(function(card) {
        card.classList.add("story-hidden");
        storyObserver.observe(card);
    });

}
