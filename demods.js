
let cal = (num) => {
    document.getElementById("ans").value += num;
}

let val = () => {
    let v = document.getElementById("ans").value;

    let e = eval(v);

    document.getElementById("ans").value = e;
}

let cl = () => {
    document.getElementById("ans").value = "";
}
