let total = 0;
function addExpense() {
    let name = document.getElementById("name").value;
    let amount = Number(document.getElementById("amount").value);
    let category = document.getElementById("category").value;
    if (name === "" || amount === 0 || category === "") {
        alert("Please enter all details");
        return;
    }
    let table = document.getElementById("list");
    let row = table.insertRow();
    row.insertCell(0).innerText = name;
    row.insertCell(1).innerText = category;
    row.insertCell(2).innerText = amount;
    let delCell = row.insertCell(3);
    let btn = document.createElement("button");
    btn.innerText = "Delete";
    delCell.appendChild(btn);
    btn.onclick = function () {
        table.deleteRow(row.rowIndex - 1);
        total -= amount;
        document.getElementById("total").innerText = total;
    };
    total += amount;
    document.getElementById("total").innerText = total;
    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
}
