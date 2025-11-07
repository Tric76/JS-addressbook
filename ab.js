//const screen = document.querySelector(".screen");


//function rerender() {
//  screen.innerText = buffer;
//};

const showAction = document.getElementById("show-action");

const userForm = document.getElementById("user-form");


const actions = {
  showAll: () => { showAllItems(); },
  search: () => { searchItems (); },
  new: () => { newItem (); },
  delete: () => { deleteItem(); }
};


document.querySelectorAll(".button").forEach(button => {
  button.addEventListener("click", () => {
//    const array = Array.from(button.classlist);
//    const actionClass = array.find(c => c !== "button");


    const actionClass = Array.from(button.classList).find(c => c !== "button");
    if (actions[actionClass]) {
      actions[actionClass](); 
    }
  });
});

function drawInputFields() {
       
    const inputFirstname = document.createElement("input");
    inputFirstname.type = "text";
    inputFirstname.placeholder = "Frst name...";

    const inputSecondname = document.createElement("input");
    inputSecondname.type = "text";
    inputSecondname.placeholder = "Second name...";

    const inputEmail = document.createElement("input");
    inputEmail.type = "email";
    inputEmail.placeholder = "Email...";

    const inputTel = document.createElement("input");
    inputTel.type = "tel";
    inputTel.placeholder = "Tel nr...";

    const button = document.createElement("button");
        button.textContent = "OK";

        button.addEventListener("click", () => {
        var userInput = {"first name": inputFirstname.value, 
                        "second name": inputSecondname.value,
                        "email": inputEmail.value, 
                        "telephone": inputTel.value}; 
        showAction.textContent = userInput;

    return userInput
  });


    userForm.textContent = "";
    userForm.appendChild(inputFirstname);
    userForm.appendChild(inputSecondname);
    userForm.appendChild(inputEmail);
    userForm.appendChild(inputTel);
    userForm.appendChild(button);
}



function showAllItems() {
    showAction.textContent = "Alle items worden getoond!";
    userForm.textContent = "";
    const loaded = JSON.parse(localStorage.getItem("myData"));
   // showAction.textContent = loaded;
    console.log(loaded);

}

function searchItems() {
    showAction.textContent = "Zoeken gestart...";
    userForm.textContent = "";
    drawInputFields();
}

function newItem() {
    showAction.textContent = "Nieuwe item aanmaken...";
    userForm.textContent = "";
    

    const data = drawInputFields();
    console.log(data);
    localStorage.setItem("myData", JSON.stringify(data));
    console.log(data); 
    try {
    const obj = JSON.parse(data);
    } catch(e) {
    console.error("Ongeldige JSON:", e);
}

//    const loaded = JSON.parse(localStorage.getItem("myData"));
//    console.log(loaded);
}

function deleteItem() {
    showAction.textContent = "Item verwijderd!";
    userForm.textContent = "";

}

// const data = { name: "Patric", age: 42 };
// localStorage.setItem("myData", JSON.stringify(data));

// ophalen:
// const loaded = JSON.parse(localStorage.getItem("myData"));
// console.log(loaded);
