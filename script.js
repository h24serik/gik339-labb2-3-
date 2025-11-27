// Checkbox
const checkbox = document.querySelector(".checkbox");
console.log(checkbox);

// Textfält
const textFieldElements = document.getElementsByClassName("textField");
console.log(textFieldElements);

// Knappen
const button = document.getElementById("button");
console.log(button);

// Div-element
const infoDiv = document.getElementsByTagName("div")[1];
console.log(infoDiv);

function handleInput(e) {
    console.log("Event från:", e.target);

    const fieldName = e.target.name;
    const fieldValue = e.target.value;
    console.log(fieldName);
    console.log(fieldValue);

    if (fieldName === "content") {
        infoDiv.innerHTML = e.target.value;
    }
}

// Koppla eventlyssnare
for (const textFieldElement of textFieldElements){
    textFieldElement.addEventListener("input", handleInput);
}

checkbox.addEventListener("change", function () {
    const colorValue = document.getElementById("color").value;
    infoDiv.style.backgroundColor = colorValue;
});

button.addEventListener("click", function () {
    infoDiv.remove();
});

