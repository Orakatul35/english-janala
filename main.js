const input1 = document.getElementById("input1");
const input2 = document.getElementById("input2");
const submitBtn = document.getElementById("submitBtn");
const banner  = document.getElementById("banner");
const lesson = document.getElementById("lesson");
// Event listener for button click
submitBtn.addEventListener("click", () => {
    const value1 = input1.value.trim();
    const value2 = input2.value.trim();

    if (!value1) {
        alert("Please Tell your name first");
    }
    else if(!value2){
        alert("Wrong password.Contact admin to get new login code");
    }
    else if( value2 !== "123456"){
        alert("Wrong password.Contact admin to get new login code");
    }
     else {
        banner.classList.add("hidden");
        lesson.classList.remove("hidden");
        nav.classList.remove("hidden")

    }
});
// Load all lessons when the page loads
function loadLessons() {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then(res => res.json())
        .then(data => displayLessons(data.data))
        .catch(err => console.error("Error loading lessons:", err));
}

// Display lesson buttons
function displayLessons(lessons) {
    const lessonContainer = document.getElementById("lesson-content");
    lessonContainer.innerHTML = ""; // Clear previous content

    lessons.forEach(lesson => {
    
        const btn = document.createElement("button");
        btn.className = "lesson-btn btn btn-outline btn-primary";
        btn.innerHTML = `<img src="./assets/fa-book-open.png" alt="Book Icon" style="width: 20px; margin-right: 5px;"> Lesson-${lesson.level_no}`;
        btn.dataset.lesson = lesson.level_no;
        lessonContainer.appendChild(btn);
    });

    // Add event listener to the lesson container (Event Delegation)
    lessonContainer.addEventListener("click", event => {
        if (event.target.classList.contains("lesson-btn")) {
            fetchWords(event.target.dataset.lesson);
        }
    });
}

// Fetch words for selected lesson
function fetchWords(lessonId) {
    fetch(`https://openapi.programming-hero.com/api/level/${lessonId}`)
        .then(res => res.json())
        .then(data => displayWords(data.data))
        .catch(err => console.error("Error loading words:", err));
}

// Display words in cards
function displayWords(words) {
    const lessonCard = document.getElementById("lesson-card");
    lessonCard.innerHTML = ""; // Clear previous content

    if (!words.length) {
        lessonCard.innerHTML =  `<div class="items-center p-6 space-y-6  flex flex-col justify-center">
        <img src="./assets/alert-error.png" alt="">
        <h2 class="text-lg text-center text-gray-400">এই Lesson এ  এখনো Vocabularies যুক্ত হয়নি</h2>
        <h2 class="text-2xl text-center font-bold text-gray-800">নেক্সট Lesson এ যান</h2>
      </div>`;
        return;
    }

    words.forEach(word => {
        const card = document.createElement("div");
        lessonCard.className = "flex flex-wrap justify-center gap-4 mt-8 bg-gray-50";
        card.innerHTML = `
          <div class=" bg-white w-96 items-center text-center justify-center space-y-6 py-4 m-4 border border-gray-200 hover:bg-cyan-50 rounded-xl">
            <h2 class="text-2xl font-bold">${word.word}</h2>
            <p class="text-xl font-medium"><span class = text-xs text-gray>Meaning/Pronunciation</span><br> ${word.pronunciation}/${word.meaning}</p>
            <h2 class="text-2xl font-semibold"></h2>
            <div class="flex justify-around p-4">
                <button onclick="" class="btn bg-slate-50"><i class="fa-solid fa-circle-info"></i></button>
                <button class="btn bg-slate-50"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>
        </div>
        `;
        lessonCard.appendChild(card);
    });

    // Add event listener for audio buttons
    lessonCard.addEventListener("click", event => {
        if (event.target.classList.contains("play-audio")) {
            const audioUrl = event.target.dataset.audio;
            if (audioUrl) new Audio(audioUrl).play();
        }
    });
}

// Load lessons on page load
loadLessons();

  
loadLesson();
wordDetails(); 
