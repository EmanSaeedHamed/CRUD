var nameInput = document.getElementById("nameInput");
var priceInput = document.getElementById("priceInput");
var categoryInput = document.getElementById("categoryInput");
var descInput = document.getElementById("descInput");
var imageInput = document.getElementById("imageInput");
var updateFormBtn = document.getElementById("updateFormBtn");
var submiteFormBtn = document.getElementById("submiteFormBtn");
var searchInput = document.getElementById("searchInput");
var products = [];
var temp;
var regex = {
    nameInput : {
        value : /^[A-Z][a-z]{2,10}$/ ,
        isValid : false
    } ,
    priceInput : {
        value : /^([1-9][0-9]{3,5})$/ ,
        isValid : false
    } ,
    categoryInput : {
        value : /^(tv)|(laptop)|(mobile)$/i ,
        isValid : false
    } ,
    descInput : {
        value : /^[a-zA-Z\s]{5,30}$/ ,
        isValid : false
    } ,
    imageInput : {
        value : /\.(jpg|jpeg|png|gif)$/i ,
        isValid : true
    }
};


if(localStorage.getItem("products") !== null){
    products = JSON.parse(localStorage.getItem("products"));
    displayProduct(products);
}

function addProduct() {
    var product = {
        id : products.length,
        productName : nameInput.value,
        productPrice : priceInput.value,
        productCategory : categoryInput.value,
        productDesc : descInput.value,
        productImage : imageInput.files[0]?.name
    };
    products.push(product);
    localStorage.setItem("products",JSON.stringify(products));
    displayProduct(products);
    clearForm();
    submiteFormBtn.disabled = true;
}

function displayProduct(list) {
    var cartona = "" ;
    var counter = 1;
    for (var i = 0; i < list.length; i++) {
        if(list[i] == null){
            continue;
        }
        
        if(searchInput.value == ""){
            list[i].newName = null;
        }
              
        cartona += `
               <tr class="align-middle">
      <th scope="row">${counter++}</th>
      <td><img class="d-block m-auto" src="images/${list[i].productImage? list[i].productImage : "noImage.png"}" alt="product image"></td>
      <td>${list[i].newName ? list[i].newName : list[i].productName}</td>
      <td>${list[i].productPrice}</td>
      <td>${list[i].productCategory}</td>
      <td>${list[i].productDesc}</td>
      <td>
        <div class="d-flex justify-content-center column-gap-2">
<button onclick="deleteProduct(${list[i].id})" class="btn btn-danger d-flex align-items-center column-gap-1"><i class="fa-solid fa-trash"></i> <span>Delete</span></button>
<button onclick="fillForm(${list[i].id})" class="btn btn-success d-flex align-items-center column-gap-1"><i class="fa-solid fa-pen-to-square"></i> <span>Update</span></button>
</div>
      </td>
    </tr>
        `
    }
    document.getElementById("tableBody").innerHTML = cartona;
}

function fillForm(id) {
    temp = id;
    nameInput.value = products[temp]?.productName;
    priceInput.value = products[temp]?.productPrice;
    categoryInput.value = products[temp]?.productCategory;
    descInput.value = products[temp]?.productDesc;
    updateFormBtn.classList.replace("d-none","d-block");
    submiteFormBtn.classList.replace("d-block","d-none");
    validateProduct(nameInput);
    validateProduct(priceInput);
    validateProduct(categoryInput);
    validateProduct(descInput);
}

function updateTable() {
    products[temp].newName?products[temp].newName = nameInput.value : products[temp].productName  = nameInput.value;
    products[temp].productImage = imageInput.files[0]?.name;
    products[temp].productPrice = priceInput.value;
    products[temp].productCategory = categoryInput.value;
    products[temp].productDesc = descInput.value;
    localStorage.setItem("products",JSON.stringify(products));
    displayProduct(products);
    clearForm();
    updateFormBtn.classList.replace("d-block","d-none");
    submiteFormBtn.classList.replace("d-none","d-block");
}

function deleteProduct(id) {
    products[id] = null;
    localStorage.setItem("products",JSON.stringify(products));
    displayProduct(products);
    clearForm();
}

function clearForm() {
    nameInput.value = "" ;
    priceInput.value = "" ;
    categoryInput.value = "" ;
    descInput.value = "" ;
    imageInput.value = "" ;
    searchInput.value = "" ;
    nameInput.classList.remove("is-invalid");
    nameInput.classList.remove("is-valid");
    priceInput.classList.remove("is-valid");
    priceInput.classList.remove("is-invalid");
    categoryInput.classList.remove("is-invalid");
    categoryInput.classList.remove("is-valid");
    descInput.classList.remove("is-invalid");
    descInput.classList.remove("is-valid");
    imageInput.classList.remove("is-invalid");
    imageInput.classList.remove("is-valid");

}

function searchProduct(term) {
    if(term == ""){
        displayProduct(products);
        return
    }
    var searchList = [];
    for(var i = 0; i < products.length; i++) {
        if(products[i]?.productName.toLowerCase().includes(term.toLowerCase())) {
            products[i].newName = products[i].productName.toLowerCase().replaceAll(term.toLowerCase(),`<span class="bg-warning">${term.toLowerCase()}</span>`);
            searchList.push(products[i]);
        }
    }
    displayProduct(searchList);
}


function validateProduct(element) {
    
    if(regex[element.id].value.test(element.value)) {
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
        regex[element.id].isValid = true;
        element.nextElementSibling.classList.replace("d-block","d-none");
    }
    else {
        element.classList.remove("is-valid");
        element.classList.add("is-invalid");
        regex[element.id].isValid = false;
        element.nextElementSibling.classList.replace("d-none","d-block");
    }
    
    if(element.id == "imageInput") {
        if(regex[element.id].value.test(element.files[0].name)){
            element.classList.add("is-valid");
        element.classList.remove("is-invalid");
        regex[element.id].isValid = true;
        element.nextElementSibling.classList.replace("d-block","d-none");
        
    }
    else {
        element.classList.remove("is-valid");
        element.classList.add("is-invalid");
        regex[element.id].isValid = false;
        element.nextElementSibling.classList.replace("d-none","d-block");
    }
    }

    if(element.value == "") {
        element.classList.remove("is-invalid");
        element.nextElementSibling.classList.replace("d-block","d-none");
    }

    toggleAddBtn ();
}

function toggleAddBtn () {
    if(regex.nameInput.isValid == true 
        && regex.priceInput.isValid == true
        && regex.categoryInput.isValid == true
        && regex.descInput.isValid == true
        && regex.imageInput.isValid == true) {
        submiteFormBtn.disabled = false;
        updateFormBtn.disabled = false;
    }
    else {
        submiteFormBtn.disabled = true;
        updateFormBtn.disabled = true;
    }
    
}

