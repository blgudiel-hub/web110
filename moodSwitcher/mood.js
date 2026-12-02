// Brian Gudiel 12/1/26

//variables used to connect to HTML attributes 
const quote = document.querySelector("#quote");
const title = document.querySelector("#title");
const buttons = document.querySelector("#buttons");

//stores the styles used for the HTML file
const moods = {
    happy: {
        name: "Happy",
        bg: "#FFD700",
        text: "#bd26b0",
        message: "I'm feeling good right now."
    },

    calm: {
        name: "Calm",
        bg: "#ADD8E6",
        text: "#000080",
        message: "Getting relax."
    },

    angry: {
        name: "Angry",
        bg: "#FF0000",
        text: "#FFFFFF",
        message: "Getting fueled up."
    },

    sleepy: {
        name: "Sleepy",
        bg: "#2E2E5E",
        text: "#FFFFFF",
        message: "I would like to go home now, I am tired after this."
    }
};

//function used to change colors
function handleMoodButtonClick(moodClick) {

    if (moodClick.target.classList.contains("mood-btn")) {

        const mood = moodClick.target.getAttribute("data-mood");

        //use to change colors based on button clicked, uses data from the "moods" variable
        const moodSettings = moods[mood];

        //changes background color
        document.body.style.backgroundColor = moodSettings.bg;
        
        //changes text color
        document.body.style.color = moodSettings.text;

        //changes message depending on which button clicked
        quote.textContent = moodSettings.message;

        //changes name of button clicked
        title.textContent = moodSettings.name;

        // displays messages and name of button
        console.log("Mood selected:", mood);
        console.log("Mood settings:", moodSettings);
    }
}

// adds a event listener that uses the "click" event and calls upon the handler/function for the buttons in html
buttons.addEventListener("click", handleMoodButtonClick);
