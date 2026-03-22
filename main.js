let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

let mood = 'create';
let tmp;
let searchMood = 'title';
let dataPro;

// Check Local Storage
if (localStorage.product != null) {
    dataPro = JSON.parse(localStorage.product);
} else {
    dataPro = [];
}

// Calculate Total
function getTotal() {
    if (price.value !== '') {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = '#040';
    } else {
        total.innerHTML = '';
        total.style.background = '#a00d02';
    }
}

// Submit Button (Create or Update)
submit.onclick = function () {
    let newpro = {
        title: title.value,
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value,
    };

    // Validation: Only proceed if main fields are not empty
    if (title.value != '' && price.value != '' && category.value != '' && newpro.count < 101) {
        
        if (mood === 'create') {
            if (newpro.count > 1) {
                for (let i = 0; i < newpro.count; i++) {
                    dataPro.push(newpro);
                }
            } else {
                dataPro.push(newpro);
            }
        } else {
            dataPro[tmp] = newpro;
            mood = 'create';
            submit.innerHTML = 'Create';
            count.style.display = 'block';
        }
        
        // Save and Clear ONLY on success
        localStorage.setItem('product', JSON.stringify(dataPro));
        cleardata();
        showdata();

    } else {
        // Feedback: Shake empty required inputs
        let requiredInputs = [title, price, category];
        requiredInputs.forEach(input => {
            if (input.value === '') {
                input.classList.add('error-shake');
                // Remove class after animation so it can re-trigger
                setTimeout(() => {
                    input.classList.remove('error-shake');
                }, 400);
            }
        });
    }
}

// Clear Inputs
function cleardata() {
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    count.value = '';
    category.value = '';
    total.innerHTML = '';
    total.style.background = '#a00d02';
}

// Read and Display Data
function showdata() {
    let table = '';
    for (let i = 0; i < dataPro.length; i++) {
        table += ` 
        <tr>
            <td>${i + 1}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updatedata(${i})" id="update">update</button></td>
            <td><button onclick="deletedata(${i})" id="delete">delete</button></td>
        </tr>
        `;
    }

    document.getElementById('tbody').innerHTML = table;
    let btnDelete = document.getElementById('deleteAll');
    if (dataPro.length > 0) {
        btnDelete.innerHTML = `
        <button onclick="deleteAll()">Delete All (${dataPro.length})</button>
        `;
    } else {
        btnDelete.innerHTML = '';
    }
}
showdata();

// Delete One Item
function deletedata(i) {
    dataPro.splice(i, 1);
    localStorage.product = JSON.stringify(dataPro);
    showdata();
}

// Delete All
function deleteAll() {
    localStorage.clear();
    dataPro.splice(0);
    showdata();
}

// Update
function updatedata(i) {
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    category.value = dataPro[i].category;
    getTotal();
    count.style.display = 'none';
    submit.innerHTML = 'Update';
    mood = 'update';
    tmp = i;
    scroll({
        top: 0,
        behavior: 'smooth',
    });
}

// Search Logic
function getserachmood(id) {
    let search = document.getElementById('search');
    if (id == 'searchtitle') {
        searchMood = 'title';
    } else {
        searchMood = 'category';
    }
    search.placeholder = 'Search By ' + searchMood;
    search.value = '';
    showdata();
    search.focus();
}

function searchdata(value) {
    let table = '';
    let val = value.toLowerCase();

    for (let i = 0; i < dataPro.length; i++) {
        let match = false;
        if (searchMood == 'title') {
            if (dataPro[i].title.toLowerCase().includes(val)) {
                match = true;
            }
        } else {
            if (dataPro[i].category.toLowerCase().includes(val)) {
                match = true;
            }
        }

        if (match) {
            table += ` 
            <tr>
                <td>${i + 1}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].total}</td>
                <td>${dataPro[i].category}</td>
                <td><button onclick="updatedata(${i})" id="update">update</button></td>
                <td><button onclick="deletedata(${i})" id="delete">delete</button></td>
            </tr>`;
        }
    }
    document.getElementById('tbody').innerHTML = table;
}