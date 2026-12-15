
// Portfolio JavaScript

console.log("Portfolio loaded successfully!");

// =================================
// CONTACT FORM
// =================================

const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        formFeedback.textContent = "Veuillez remplir tous les champs.";
        formFeedback.style.color = "#F87171";
        return;
    }

    const destination = "ton.email@example.com";

    const mailSubject = encodeURIComponent(subject);

    const mailBody = encodeURIComponent(
        "Nom : " + name +
        "\nEmail : " + email +
        "\n\nMessage :\n" + message
    );

    const mailtoLink =
        "mailto:" + destination +
        "?subject=" + mailSubject +
        "&body=" + mailBody;

    formFeedback.textContent =
        "Votre application de messagerie va s'ouvrir pour envoyer le message.";

    formFeedback.style.color = "#34D399";

    window.location.href = mailtoLink;

});
