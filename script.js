let yourname = document.getElementById("yourname");
let friend_name = document.getElementById("friend-name");
let submit_btn = document.getElementById("submit-btn");
// Error: This ID was "result_div" but the HTML ID is "result-div".
let result_div = document.getElementById("result-div");

submit_btn.addEventListener("click", ()=> {
    // Error: The JS variable was "friend_name.value" but the HTML ID was "friend-name", so you were referencing it correctly, but for consistency in JS I recommend changing "friend_name" to "friendName" as is common practice.
    if(yourname.value.trim() !== "" && friend_name.value.trim() !== "") {
        result_div.innerHTML = "";
        let friendship_score = Math.round(Math.random() * 100);

        // This is a correct part of your code
        let heading = document.createElement("h3");
        heading.textContent = yourname.value + " AND " + friend_name.value + " FRIENDSHIP SCORE IS: " +  friendship_score + "%"; // Added the % symbol for better formatting.
        result_div.appendChild(heading);

        // This is a correct part of your code
        let score = document.createElement("p");
        if (friendship_score > 75) {
            score.textContent = "Best Friends ❤️"; // Added a heart emoji.
        } else if (friendship_score > 60) {
            score.textContent = "Good Friends 😊";
        } else if (friendship_score > 45) {
            score.textContent = "Just Friends 👍";
        } else {
            score.textContent = "Enemy 💔";
        }
        result_div.appendChild(score);
    } else {
        // Error: You had no else statement. If a user clicks the button without entering a name, nothing happens.
        // Correction: Added a message to prompt the user to enter both names.
        result_div.innerHTML = "<h3>Please enter both names to get your score.</h3>";
    }
});