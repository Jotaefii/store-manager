const API_URL = "http://localhost:8080";

const loginForm = document.getElementById("loginForm");
const errorMessage = document.getElementById("errorMessage");

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  errorMessage.textContent = "";

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Não foi possível realizar o login.");
    }

    sessionStorage.setItem("token", data.token);
    sessionStorage.setItem("role", data.role);
    sessionStorage.setItem("expiration", data.expiration);

    if (data.role === "ROLE_ADMIN") {
      window.location.href = "../pages/dashboard.html";
    } else if (data.role === "ROLE_FUNCIONARIO") {
      window.location.href = "../pages/employee.html";
    } else {
      errorMessage.textContent = "Perfil de usuário não reconhecido.";
    }
    
  } catch (error) {
    console.error("Erro no login:", error);
    errorMessage.textContent = error.message;
  }
});
