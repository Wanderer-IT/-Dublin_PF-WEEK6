const loadBtn = document.getElementById("loadBtn");
const loadingDiv = document.getElementById("loading");
const errorDiv = document.getElementById("error");
const usersContainer = document.getElementById("usersContainer");
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

// State variable to store users
let users = [];

async function fetchUsers() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    // ✅ Handle HTTP errors
    if (!response.ok) {
        throw new Error("Failed to fetch users");
    }

    const data = await response.json();
    return data;
}

function createUserCard(user) {
    const card = document.createElement("div");
    card.className = "user-card";

    card.innerHTML = `
        <h3>${user.name}</h3>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Company:</strong> ${user.company.name}</p>
        <p><strong>City:</strong> ${user.address.city}</p>
    `;

    return card;
}

function renderUsers(userList) {
    usersContainer.innerHTML = "";

    // ✅ Show message if no users found
    if (userList.length === 0) {
        usersContainer.innerHTML = "<p>No users found.</p>";
        return;
    }

    userList.forEach(user => {
        const card = createUserCard(user);
        usersContainer.appendChild(card);
    });
}

function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase();

    const filtered = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm)
    );

    renderUsers(filtered);
}

// ✅ Load users
loadBtn.addEventListener("click", async () => {
    errorDiv.classList.add("hidden");
    usersContainer.innerHTML = "";

    loadingDiv.classList.remove("hidden");
    loadBtn.disabled = true;
    loadBtn.textContent = "Loading...";

    try {
        users = await fetchUsers();
        renderUsers(users);

    } catch (error) {
        errorDiv.textContent = "Error: Could not load users. Please try again.";
        errorDiv.classList.remove("hidden");
        console.error(error);

    } finally {
        loadingDiv.classList.add("hidden");
        loadBtn.disabled = false;
        loadBtn.textContent = "Load Users";
    }
});

searchInput.addEventListener("input", handleSearch);

searchBtn.addEventListener("click", handleSearch);