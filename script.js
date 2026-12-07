```javascript
let display = document.getElementById("display");

// Add numbers and operators to display
function addValue(value) {
    display.value += value;
}

// Clear everything
function clearDisplay() {
    display.value = "";
}

// Delete the last number/operator
function deleteNumber() {
    display.value = display.value.slice(0, -1);
}

// Calculate the answer
function calculate() {
    try {
        display.value = eval(display.value);
    }
    catch {
        display.value = "Error";
    }
}
```


    