// Variables + conditional
let name = "Alex";
let age = 17;
if (age >= 18) {
  document.getElementById("ageResult").innerText = name + " is an adult.";
} else {
  document.getElementById("ageResult").innerText = name + " is a minor.";
}

// Function 1: change greeting text
function changeGreeting() {
  document.getElementById("greeting").innerText = "Welcome, " + name + "!";
}

// Function 2: create number list
function showNumbers(limit) {
  let list = document.getElementById("numberList");
  list.innerHTML = "";
  for (let i = 1; i <= limit; i++) {  // for loop
    let item = document.createElement("li");
    item.innerText = i;
    list.appendChild(item);
  }
}

// While loop example
let count = 0;
while (count < 2) {
  console.log("While loop count: " + count);
  count++;
}

// Event listeners (DOM interactions)
document.getElementById("greetBtn").addEventListener("click", changeGreeting);
document.getElementById("listBtn").addEventListener("click", function() {
  showNumbers(5);
});
