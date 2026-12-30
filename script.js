
// Inspirational Quotes
const quotes = [
    "Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.",
    "Excellence is a continuous process and not an accident.",
    "If you want to shine like a sun, first burn like a sun.",
    "To succeed in your mission, you must have single-minded devotion to your goal."
];

const quoteText = document.getElementById("quote-text");
const quoteButton = document.getElementById("quote-button");

let currentQuoteIndex = 0;

quoteButton.addEventListener("click", function () {
    currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;

    quoteText.textContent = quotes[currentQuoteIndex];
});


// Back To Top Button
const backToTopButton = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }
});

backToTopButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

