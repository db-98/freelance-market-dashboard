const demoClients = [
    { name: "Ana Petrović", project: "Landing Page", status: "Completed" },
    { name: "Petar Peric", project: "Dashboard UI", status: "In Progress" }
  ];
  
  let clients = [...demoClients];
  
  
  const table = document.getElementById("clientsTable");
  const searchInput = document.getElementById("searchInput");
  
  const clientsCount = document.getElementById("clientsCount");
  const completedCount = document.getElementById("completedCount");
  const progressCount = document.getElementById("progressCount");
  
  // RENDER TABLE
  function renderTable(data) {
    table.innerHTML = "";
    data.forEach(client => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${client.name}</td>
        <td>${client.project}</td>
        <td>${client.status}</td>
      `;
      table.appendChild(row);
    });
  }
  
  // UPDATE COUNTS
  function updateStats() {
    clientsCount.innerText = clients.length;
    completedCount.innerText = clients.filter(c => c.status === "Completed").length;
    progressCount.innerText = clients.filter(c => c.status === "In Progress").length;
  }
  
  // SEARCH
  searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();
    const filtered = clients.filter(client =>
      client.name.toLowerCase().includes(value)
    );
    renderTable(filtered);
  });
  
  // FILTER BY CARD
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
      const filter = card.dataset.filter;
      if (filter === "all") {
        renderTable(clients);
      } else {
        renderTable(clients.filter(c => c.status === filter));
      }
    });
  });
  
  // ADD CLIENT
  document.getElementById("addClientBtn").addEventListener("click", () => {
    const name = document.getElementById("nameInput").value;
    const project = document.getElementById("projectInput").value;
    const status = document.getElementById("statusInput").value;
  
    if (!name || !project) return alert("Fill all fields");
  
    clients.push({ name, project, status }); 
    renderTable(clients);
    updateStats();
  
    document.getElementById("nameInput").value = "";
    document.getElementById("projectInput").value = "";
  });
  
  // INIT
  renderTable(clients);
  updateStats();
  