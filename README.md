<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Student Registration — Group 7 University Resource Sharing Platform</title>
  <style>
    * {
      box-sizing: border-box;
      font-family: Arial, sans-serif;
    }
    body {
      background-color: #f4f6f9;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
    }
    .card {
      background: #ffffff;
      padding: 2rem;
      border-radius: 10px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      width: 100%;
      max-width: 400px;
    }
    h2 {
      margin-top: 0;
      color: #1f2937;
      text-align: center;
    }
    p.subtitle {
      text-align: center;
      color: #6b7280;
      font-size: 0.9rem;
      margin-bottom: 1.5rem;
    }
    label {
      display: block;
      margin-bottom: 0.4rem;
      font-weight: bold;
      color: #374151;
    }
    input {
      width: 100%;
      padding: 0.65rem;
      margin-bottom: 1rem;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      font-size: 1rem;
    }
    button {
      width: 100%;
      padding: 0.75rem;
      background-color: #2563eb;
      color: #ffffff;
      border: none;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: bold;
      cursor: pointer;
    }
    button:hover {
      background-color: #1d4ed8;
    }
    .message {
      margin-top: 1rem;
      padding: 0.75rem;
      border-radius: 6px;
      font-size: 0.9rem;
      display: none;
    }
    .error {
      background-color: #fee2e2;
      color: #991b1b;
      border: 1px solid #f87171;
    }
    .success {
      background-color: #dcfce7;
      color: #166534;
      border: 1px solid #4ade80;
    }
  </style>
</head>
<body>
  <div class="card">
    <h2>Student Registration</h2>
    <p class="subtitle">Group 7 — University Sharing Resource Platform</p>

    <form id="registerForm">
      <label for="username">Username</label>
      <input type="text" id="username" placeholder="Enter your student username" />

      <label for="password">Password</label>
      <input type="password" id="password" placeholder="Create a password" />

      <button type="submit">Register Account</button>
    </form>

    <div id="feedback" class="message"></div>
  </div>

  <script>
    const MAX_USERS = 2000;
    const users = [
      { username: "abebe", password: "123", uploadCount: 0 }
    ];

    const form = document.getElementById("registerForm");
    const feedback = document.getElementById("feedback");

    function showMessage(text, isError) {
      feedback.textContent = text;
      feedback.className = "message " + (isError ? "error" : "success");
      feedback.style.display = "block";
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (users.length >= MAX_USERS) {
        showMessage("Error: System is full.", true);
        return;
      }

      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!username || !password) {
        showMessage("Error: Fields cannot be empty.", true);
        return;
      }

      const exists = users.some(
        (u) => u.username.toLowerCase() === username.toLowerCase()
      );

      if (exists) {
        showMessage("Error: Username already taken.", true);
        return;
      }

      users.push({ username: username, password: password, uploadCount: 0 });
      showMessage("Registration successful! Welcome, " + username + ".", false);
      form.reset();
    });
  </script>
</body>
</html>
