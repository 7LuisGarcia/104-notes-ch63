// Array to store pets (acting as a simple database)
let pets = [];

// Pet Class (optional, but good practice)
class Pet {
    constructor(name, service, species, breed, ownerName, ownerPhone) {
        
        this.name = name;
        this.service = service;
        this.species = species;
        this.breed = breed;
        this.ownerName = ownerName;
        this.ownerPhone = ownerPhone;
    }
}

// Function to handle pet registration
function registerPet(event) {
    event.preventDefault(); // Prevent form submission from refreshing the page

    const name = document.getElementById('pet-name').value;
    const service = document.getElementById('pet-service').value;
    const species = document.getElementById('pet-species').value;
    const breed = document.getElementById('pet-breed').value;
    const ownerName = document.getElementById('owner-name').value;
    const ownerPhone = document.getElementById('owner-phone').value;
    const id = Date.now(); // Simple unique ID using timestamp

    const newPet = new Pet(id, name, service, species, breed, ownerName, ownerPhone);
    pets.push(newPet);

    displayPets(); // Refresh the table
    clearForm();   // Clear input fields
}

// Function to display pets in the table
function displayPets() {
    const tableBody = document.getElementById('pets-table-body');
    tableBody.innerHTML = ''; // Clear the table body before re-rendering

    pets.forEach(pet => {
        const row = tableBody.insertRow();
        row.insertCell(0).textContent = pet.id;
        row.insertCell(1).textContent = pet.name;
        row.insertCell(2).textContent = pet.service;
        row.insertCell(3).textContent = pet.species;
        row.insertCell(4).textContent = pet.breed;
        row.insertCell(5).textContent = pet.ownerName;
        row.insertCell(6).textContent = pet.ownerPhone;

        const deleteCell = row.insertCell(7);
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.classList.add('delete-btn');
        deleteButton.onclick = () => deletePet(pet.id);
        deleteCell.appendChild(deleteButton);
    });
}

// Function to delete a pet by ID
function deletePet(id) {
    pets = pets.filter(pet => pet.id !== id);
    displayPets(); // Refresh the table
}

// Function to clear the form fields
function clearForm() {
    document.getElementById('registration-form').reset();
}

// Event listener for the registration form
document.getElementById('registration-form').addEventListener('submit', registerPet);

// Initial display
displayPets();

