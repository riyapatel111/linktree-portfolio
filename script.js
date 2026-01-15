// Optional: Add interaction or analytics here
console.log("Welcome to my links page!");

// Example: Add a simple click effect or logging if needed
const buttons = document.querySelectorAll('.link-btn');

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Just a console log for now
        console.log(`Clicked on ${button.querySelector('span').innerText}`);
    });
});
