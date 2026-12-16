// Proteção do dashboard
const token = sessionStorage.getItem("token");
const role = sessionStorage.getItem("role");

if (!token || role !== "ROLE_ADMIN") {
    window.location.href = "login.html";
}

const themeToggle = document.getElementById("themeToggle");

// Recupera o tema salvo
const savedTheme = localStorage.getItem("theme") || "dark";

// Aplica o tema inicial
document.documentElement.setAttribute("data-theme", savedTheme);

// Atualiza o ícone conforme o tema
function updateThemeIcon(theme) {
    themeToggle.textContent = theme === "dark" ? "☀" : "☾";
}

// Atualiza o ícone ao carregar a página
updateThemeIcon(savedTheme);

// Alterna o tema
themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "light" ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", newTheme);

    // Salva a preferência
    localStorage.setItem("theme", newTheme);

    // Atualiza o ícone
    updateThemeIcon(newTheme);
});

// MENU DO USUÁRIO
const userMenuTrigger = document.getElementById("userMenuTrigger");
const userDropdown = document.getElementById("userDropdown");

userMenuTrigger.addEventListener("click", () => {
    const isOpen = userMenuTrigger.getAttribute("aria-expanded") === "true";

    userDropdown.hidden = isOpen;
    userMenuTrigger.setAttribute("aria-expanded", String(!isOpen));
});

// Fechar ao clicar fora
document.addEventListener("click", (event) => {
    const clickedInside =
        userMenuTrigger.contains(event.target) ||
        userDropdown.contains(event.target);

    if (!clickedInside) {
        userDropdown.hidden = true;
        userMenuTrigger.setAttribute("aria-expanded", "false");
    }
});

// Fechar com ESC
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        userDropdown.hidden = true;
        userMenuTrigger.setAttribute("aria-expanded", "false");
    }
});

// Sair
const logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("role");
    sessionStorage.removeItem("expiration");

    window.location.href = "login.html";
});


// MODAL DE FUNCIONARIO
const employeeModal = document.getElementById("employeeModal");
const addEmployeeButton = document.getElementById("addEmployeeButton");
const closeEmployeeModal = document.getElementById("closeEmployeeModal");
const cancelEmployeeModal = document.getElementById("cancelEmployeeModal");

// Abrir modal
if (addEmployeeButton && employeeModal) {
    addEmployeeButton.addEventListener("click", () => {
        employeeModal.hidden = false;
    });
}

// Fechar modal pelo botão X
if (closeEmployeeModal && employeeModal) {
    closeEmployeeModal.addEventListener("click", () => {
        employeeModal.hidden = true;
    });
}

// Fechar modal pelo botão Cancelar
if (cancelEmployeeModal && employeeModal) {
    cancelEmployeeModal.addEventListener("click", () => {
        employeeModal.hidden = true;
    });
}

// MODAL DE DEPARTAMENTOS

const departmentModal = document.getElementById("departmentModal");
const addDepartmentButton = document.getElementById("addDepartmentButton");
const closeDepartmentModal = document.getElementById("closeDepartmentModal");
const cancelDepartmentModal = document.getElementById("cancelDepartmentModal");

// Abrir modal
if (addDepartmentButton && departmentModal) {
    addDepartmentButton.addEventListener("click", () => {
        departmentModal.hidden = false;
    });
}

// Fechar pelo botão X
if (closeDepartmentModal && departmentModal) {
    closeDepartmentModal.addEventListener("click", () => {
        departmentModal.hidden = true;
    });
}

// Fechar pelo botão Cancelar
if (cancelDepartmentModal && departmentModal) {
    cancelDepartmentModal.addEventListener("click", () => {
        departmentModal.hidden = true;
    });
}
