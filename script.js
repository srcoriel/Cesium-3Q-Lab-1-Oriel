const E = 2.7183;
const R = 8.4611 * 10**-5;

function calculateRateOfGrowth() {
    let population = parseFloat(document.getElementById("input-population").value);
    let time = parseFloat(document.getElementById("input-time").value);

    let rate = population * (E**(R*time));

    let output = `The rate of growth is ${rate}`;
    document.getElementById("result-rate").innerText = output;

}