let selectedRow = null;

// Form Submit hone par trigger hoga
document.querySelector(".btn-submit").addEventListener("click", function (e) {
  e.preventDefault();
  let formData = readFormData();
  if (selectedRow == null) {
    insertNewRecord(formData);
  } else {
    updateRecord(formData);
  }
  resetForm();
});

// 1. READ: Form se data nikalna
function readFormData() {
  let formData = {};
  formData["userName"] = document.getElementById("userName").value;
  formData["userCity"] = document.getElementById("userCity").value;
  formData["userSalary"] = document.getElementById("userSalary").value;
  return formData;
}

// 2. CREATE: Table mein naya data dalna
function insertNewRecord(data) {
  let table = document
    .getElementById("employeeList")
    .getElementsByTagName("tbody")[0];
  let newRow = table.insertRow(table.length);

  newRow.insertCell(0).innerHTML = data.userName;
  newRow.insertCell(1).innerHTML = data.userCity;
  newRow.insertCell(2).innerHTML = data.userSalary;
  newRow.insertCell(3).innerHTML = `
        <button class="btn-edit" onclick="onEdit(this)">Edit</button>
        <button class="btn-delete" onclick="onDelete(this)">Delete</button>
    `;
}

// 3. RESET: Form ko khali karna
function resetForm() {
  document.getElementById("userName").value = "";
  document.getElementById("userCity").value = "";
  document.getElementById("userSalary").value = "";
  selectedRow = null;
  document.querySelector(".btn-submit").innerHTML = "Submit";
}

// 4. EDIT: Data ko table se wapas form mein lana
function onEdit(td) {
  selectedRow = td.parentElement.parentElement;
  document.getElementById("userName").value = selectedRow.cells[0].innerHTML;
  document.getElementById("userCity").value = selectedRow.cells[1].innerHTML;
  document.getElementById("userSalary").value = selectedRow.cells[2].innerHTML;

  // Button ka text badal kar 'Update' kar dena
  document.querySelector(".btn-submit").innerHTML = "Update";
}

// 5. UPDATE: Edit kiya hua data table mein wapas save karna
function updateRecord(formData) {
  selectedRow.cells[0].innerHTML = formData.userName;
  selectedRow.cells[1].innerHTML = formData.userCity;
  selectedRow.cells[2].innerHTML = formData.salary;
  document.querySelector(".btn-submit").innerHTML = "Submit";
}

// 6. DELETE: Table se row hatana
function onDelete(td) {
  if (confirm("Kya aap is record ko delete karna chahte hain?")) {
    let row = td.parentElement.parentElement;
    document.getElementById("employeeList").deleteRow(row.rowIndex);
    resetForm();
  }
}
