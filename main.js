const copyrightYearElem = document.getElementById("copyright-year");
if (copyrightYearElem) {
  copyrightYearElem.textContent = new Date().getFullYear();
}

const contactEmail = ["contact", "mikewall", "music"];
const contactLinkElem = document.getElementById("contact-link");
if (contactLinkElem) {
  contactLinkElem.href = `mailto:${contactEmail[0]}@${contactEmail[1]}.${contactEmail[2]}`;
}
