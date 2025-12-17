
function generate_table() {
    var start = +document.getElementById("start").value;
    var end = +document.getElementById("end").value;
    var table = +document.getElementById("Table").value;
    var result = document.getElementById("output");
    result.innerHTML = "";

    if (!start && !end && !table) {
        result.innerHTML = "0 x 0 = 0";
    }
    for (let i = start; i <= end; i++) {
        // console.log(`${table} x ${i} = ${table * i}`);

        result.innerHTML += table + " x " + i + " = " + (table * i) + "<br>";
    }
}




