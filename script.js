const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");
const submitStatus = document.getElementById("submit-status");
const submit = document.getElementById("add");
const empList = document.getElementById("emp-list")

submit.addEventListener("click", addEmployee);

let employees = [];
let counter = 1;

function addEmployee(e) {
    e.preventDefault();

    let name = nameInput.value.trim();
    let profession = professionInput.value.trim();
    let age = ageInput.value.trim();

    if (name == "" || profession == "" || age == "") {
        submitStatus.style.color = "red";
        submitStatus.textContent = "Error: Please Make Sure All the fields before adding an employee";
        return;
    }

    let emp = {
        id: counter++,
        name,
        profession,
        age
    }

    employees.push(emp);
    console.log(employees);

    submitStatus.style.color = "green";
    submitStatus.textContent = "Success: Employee Added!";


    nameInput.value = "";
    professionInput.value = "";
    age.value = "";

    renderUi();
}

const p = document.getElementById("zero-emp");

function renderUi() {

    empList.innerHTML="";

    if (employees.length != 0) {
        employees.forEach(emp => {
            let outDiv = document.createElement("div");
            outDiv.className = "emp-item";

            let inDiv = document.createElement("div");
            inDiv.className = "emp-details";

            inDiv.innerHTML = `
            <p><b>ID:</b> ${emp.id}</p>
                <p><b>Name:</b> ${emp.name}</p>
                <p><b>Profession:</b> ${emp.profession}</p>
                <p><b>Age:</b> ${emp.age}</p>`;

            outDiv.appendChild(inDiv);

            let delBtn = document.createElement("button");
            delBtn.className="delete";
            delBtn.textContent = "Delete";
            delBtn.addEventListener("click", () => deleteEmployee(emp.id));

            outDiv.appendChild(delBtn);

            empList.appendChild(outDiv);
        })
        empList.removeChild(p);
    }

}

function deleteEmployee(id){
    employees=employees.filter(emp => emp.id!=id);
    renderUi();
}