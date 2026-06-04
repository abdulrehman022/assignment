const category = document.getElementById("category");

const leftInput = document.getElementById("leftInput");
const rightInput = document.getElementById("rightInput");

const leftUnit = document.getElementById("leftUnit");
const rightUnit = document.getElementById("rightUnit");

const formulaText = document.getElementById("formulaText");

let activeSide = "left";

const data = {

    length: {
        meter: 1,
        kilometer: 1000,
        centimeter: 0.01,
        millimeter: 0.001,
        inch: 0.0254,
        foot: 0.3048,
        yard: 0.9144,
        mile: 1609.34
    },

    mass: {
        kilogram: 1,
        gram: 0.001,
        milligram: 0.000001,
        pound: 0.453592,
        ounce: 0.0283495
    },

    storage: {
        bit: 0.125,
        byte: 1,
        kilobyte: 1024,
        megabyte: 1024 ** 2,
        gigabyte: 1024 ** 3,
        terabyte: 1024 ** 4
    }

};

function loadUnits() {

    const selected = category.value;

    leftUnit.innerHTML = "";
    rightUnit.innerHTML = "";

    if (selected === "temperature") {

        const units = [
            "celsius",
            "fahrenheit",
            "kelvin"
        ];

        units.forEach(unit => {

            leftUnit.innerHTML +=
                `<option value="${unit}">${unit}</option>`;

            rightUnit.innerHTML +=
                `<option value="${unit}">${unit}</option>`;
        });

    } else {

        Object.keys(data[selected]).forEach(unit => {

            leftUnit.innerHTML +=
                `<option value="${unit}">${unit}</option>`;

            rightUnit.innerHTML +=
                `<option value="${unit}">${unit}</option>`;
        });
    }

    rightUnit.selectedIndex = 1;

    convertFromLeft();
}

function convert(value, from, to, categoryName) {

    if (categoryName === "temperature") {

        return temperatureConvert(
            value,
            from,
            to
        );
    }

    let baseValue =
        value * data[categoryName][from];

    return baseValue /
        data[categoryName][to];
}

function temperatureConvert(
    value,
    from,
    to
) {

    let celsius;

    if (from === "celsius")
        celsius = value;

    else if (from === "fahrenheit")
        celsius = (value - 32) * 5 / 9;

    else
        celsius = value - 273.15;

    if (to === "celsius")
        return celsius;

    else if (to === "fahrenheit")
        return (celsius * 9 / 5) + 32;

    else
        return celsius + 273.15;
}

function updateFormula() {

    const result = convert(
        1,
        leftUnit.value,
        rightUnit.value,
        category.value
    );

    formulaText.textContent =
        `1 ${leftUnit.value} = ${result.toFixed(6)} ${rightUnit.value}`;
}

function convertFromLeft() {

    const value =
        parseFloat(leftInput.value) || 0;

    const result = convert(
        value,
        leftUnit.value,
        rightUnit.value,
        category.value
    );

    rightInput.value =
        Number(result.toFixed(6));

    updateFormula();
}

function convertFromRight() {

    const value =
        parseFloat(rightInput.value) || 0;

    const result = convert(
        value,
        rightUnit.value,
        leftUnit.value,
        category.value
    );

    leftInput.value =
        Number(result.toFixed(6));

    updateFormula();
}

leftInput.addEventListener(
    "input",
    () => {
        activeSide = "left";
        convertFromLeft();
    }
);

rightInput.addEventListener(
    "input",
    () => {
        activeSide = "right";
        convertFromRight();
    }
);

leftUnit.addEventListener(
    "change",
    () => {

        if (activeSide === "left")
            convertFromLeft();
        else
            convertFromRight();
    }
);

rightUnit.addEventListener(
    "change",
    () => {

        if (activeSide === "left")
            convertFromLeft();
        else
            convertFromRight();
    }
);

category.addEventListener(
    "change",
    loadUnits
);

loadUnits();