const copyrightYearElem = document.getElementById("copyright-year");
if (copyrightYearElem) {
  copyrightYearElem.textContent = new Date().getFullYear();
}

const contactEmailArray = ["contact", "mikewall", "music"];
const contactEmailAddress = `${contactEmailArray[0]}@${contactEmailArray[1]}.${contactEmailArray[2]}`;
const contactLinkElem = document.getElementById("contact-link");

if (contactLinkElem) {
  contactLinkElem.addEventListener("click", function (event) {
    event.preventDefault();
    if (confirm(`Send an email to ${contactEmailAddress}?`)) {
      window.location.href = `mailto:${contactEmailAddress}`;
    }
  });
}

const cardContactEmailElem = document.getElementById("contact-email");
if (cardContactEmailElem) {
  cardContactEmailElem.textContent = contactEmailAddress;
}
