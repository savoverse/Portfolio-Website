(function(){
      emailjs.init("qxBCK7mW3j3Am7waR"); // ✅ Tumhara Public Key
    })();

    document.getElementById("contact-form").addEventListener("submit", function(e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      const confirmation = document.getElementById("confirmation");

      if (!name || !email || !message) {
        alert("⚠️ Please fill in all fields!");
        return;
      }

      emailjs.send("service_u7mwp0a", "template_7vuo7aa", {
        from_name: name,
        from_email: email,
        message: message
      }).then(() => {
        confirmation.style.display = "block";
        document.getElementById("contact-form").reset();
      }).catch(err => alert("❌ Error: " + JSON.stringify(err)));
    });
    // Auto year update (HTML me default year pe overwrite karega)
document.addEventListener("DOMContentLoaded", () => {
  const year = new Date().getFullYear();
  const copy = document.getElementById("copyright");
  copy.innerHTML = `© ${year} <strong>Muzammil Ahmed Portfolio</strong> — All rights reserved.`;
});
