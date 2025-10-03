const container = document.getElementById("userContainer");
const reloadBtn = document.getElementById("reload");

async function fetchUsers() {
  container.innerHTML = "<p>Loading...</p>";
  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error("HTTP error " + res.status);
    let users = await res.json();

    container.innerHTML = "";
    users.forEach(u => {
      let card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h3>${u.name}</h3>
        <p><b>Email:</b> ${u.email}</p>
        <p><b>Address:</b> ${u.address.street}, ${u.address.city}</p>
      `;
      container.appendChild(card);
    });
  } catch (err) {
    container.innerHTML = <p style="color:red">Error: ${err.message}</p>;
  }
}

reloadBtn.addEventListener("click", fetchUsers);
fetchUsers();
