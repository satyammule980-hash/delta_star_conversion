
function getValues(ids) {
    const values = ids.map(id =>
        document.getElementById(id).value.trim()
    );

    if (values.some(value => value === "")) {
        return null;
    }

    const numbers = values.map(Number);

    if (numbers.some(value =>
        !Number.isFinite(value) || value <= 0
    )) {
        return null;
    }

    return numbers;
}

function showResult(id, html, isError = false) {
    const box = document.getElementById(id);

    box.style.display = "block";
    box.innerHTML = html;
    box.className = isError ? "result error" : "result";
}

function format(value) {
    return Number(value.toPrecision(10)).toString();
}

function starToDelta() {
    const values = getValues(["ra", "rb", "rc"]);

    if (!values) {
        showResult(
            "starResult",
            "Please enter all three positive resistance values.",
            true
        );
        return;
    }

    const [ra, rb, rc] = values;

    const sum = ra * rb + rb * rc + rc * ra;

    const rab = sum / rc;
    const rbc = sum / ra;
    const rca = sum / rb;

    showResult("starResult", `
        <h3>Star to Delta Results</h3>
        RAB = ${format(rab)} Ω<br>
        RBC = ${format(rbc)} Ω<br>
        RCA = ${format(rca)} Ω
    `);
}

function deltaToStar() {
    const values = getValues(["rab", "rbc", "rca"]);

    if (!values) {
        showResult(
            "deltaResult",
            "Please enter all three positive resistance values.",
            true
        );
        return;
    }

    const [rab, rbc, rca] = values;

    const sum = rab + rbc + rca;

    const ra = (rab * rca) / sum;
    const rb = (rab * rbc) / sum;
    const rc = (rbc * rca) / sum;

    showResult("deltaResult", `
        <h3>Delta to Star Results</h3>
        RA = ${format(ra)} Ω<br>
        RB = ${format(rb)} Ω<br>
        RC = ${format(rc)} Ω
    `);
}

function resetAll() {
    document.querySelectorAll("input").forEach(input => {
        input.value = "";
    });

    document.querySelectorAll(".result").forEach(result => {
        result.style.display = "none";
        result.innerHTML = "";
        result.className = "result";
    });
}
