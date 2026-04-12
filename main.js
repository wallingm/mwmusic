const copyrightYearElem = document.getElementById("copyright-year");
if (copyrightYearElem) {
  copyrightYearElem.textContent = new Date().getFullYear();
}

const contactEmail = ["contact", location.hostname];
const contactLinkElem = document.getElementById("contact-link");
if (contactLinkElem) {
  contactLinkElem.href = "mailto:" + contactEmail.join("@");
}
