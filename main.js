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

