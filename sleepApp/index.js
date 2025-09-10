const clcBtn = document.getElementById("calc-btn");
const refreshBtn = document.getElementById("refresh-btn");
const returnBtn = document.getElementById("return-btn");
const wakeUpHoursDiv = document.getElementById("wakeup-hours-div");
const promptSection = document.getElementById("prompt-section");
const imageContainer = document.getElementById("img-container");
const resultSection = document.getElementById("result-section");

clcBtn.addEventListener("click", calcWakeUpTimes);/**the type of event to listen for (e.g. “click”, “scroll”, “keydown”), and the function to be executed when the event is triggered. */
refreshBtn.addEventListener("click", calcWakeUpTimes);
returnBtn.addEventListener("click", () => {
  promptSection.classList.remove("hidden");
  imageContainer.classList.remove("hidden");
  resultSection.classList.add("hidden");
});

function calcWakeUpTimes() {
  const fallAsleepTime = new Date();
  fallAsleepTime.setMinutes(fallAsleepTime.getMinutes() + 14);

  const wakeUpTime = new Date(fallAsleepTime);
  // const wakeUpTimes = [];
  wakeUpHoursDiv.innerHTML = "";//when func runs, this empties the html content
  for (let i = 1; i <= 6; i++) {
    wakeUpTime.setMinutes(wakeUpTime.getMinutes() + 90);
    const wakeUpTimeString = wakeUpTime.toLocaleTimeString("en-US", {
      timeStyle: "short",
    });
    // wakeUpTimes.push(wakeUpTimeString);
    //const cycleDiv = document.getElementById(`cycle-${i}`);
    //cycleDiv.textContent = wakeUpTimeString;
    const cycleDiv = document.createElement("div");
    cycleDiv.classList.add("cycle");//class=
    cycleDiv.setAttribute("id", `cycle-${i}`);
    cycleDiv.textContent = wakeUpTimeString;
    wakeUpHoursDiv.appendChild(cycleDiv);//this subentry defined by 4 lines above has child name cycleDiv
    //these 5 lines mean: <div id="cycle-1" class="cycle">TIME</div>
  }

  promptSection.classList.add("hidden");/**switch visibility */
  imageContainer.classList.add("hidden");
  resultSection.classList.remove("hidden");

  // console.log("Wake-up times:", wakeUpTimes.join(", "));
}

const calcBtn = document.getElementById("calc-btn");
calcBtn.onclick = calcWakeUpTimes;