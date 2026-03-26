document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("status");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      message: document.getElementById("message").value.trim()
    };

    if (!data.name || !data.email || !data.message) {
      status.innerText = "⚠️ Please fill all fields";
      return;
    }

    try {
      status.innerText = "Sending... ⏳";

      const res = await fetch("https://portfolio-backend-3ocm.onrender.com/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await res.json();

      if (res.ok) {
        status.innerText = "✅ Message sent successfully!";
        form.reset();
      } else {
        status.innerText = result.message || "❌ Failed to send message";
      }

    } catch (err) {
      console.error(err);
      status.innerText = "❌ Server error";
    }
  });
});