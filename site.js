const data = window.siteData || {};

const setText = (selector, value) => {
  if (!value) return;
  document.querySelectorAll(selector).forEach((node) => {
    node.textContent = value;
  });
};

const setEmail = (selector, email) => {
  if (!email) return;
  document.querySelectorAll(selector).forEach((node) => {
    node.textContent = email;
    node.setAttribute("href", `mailto:${email}`);
  });
};

const setPhone = (selector, phone) => {
  if (!phone) return;
  document.querySelectorAll(selector).forEach((node) => {
    node.textContent = phone;
    node.setAttribute("href", `tel:${phone}`);
  });
};

setText("[data-org-name]", data.orgName);
setText("[data-hero-heading]", data.heroHeading);
setText("[data-hero-text]", data.heroText);
setText("[data-about-heading]", data.aboutHeading);
setText("[data-about-text]", data.aboutText);
setText("[data-mission-statement]", data.missionStatement);
setText("[data-support-text]", data.supportText);
setText("[data-location-text]", data.locationText);
setEmail("[data-contact-email]", data.contactEmail);
setPhone("[data-phone-number]", data.phoneNumber);

const programList = document.querySelector("[data-program-list]");
if (programList && Array.isArray(data.programs) && data.programs.length > 0) {
  programList.replaceChildren(
    ...data.programs.map((program) => {
      const article = document.createElement("article");
      const title = document.createElement("h3");
      const description = document.createElement("p");

      title.textContent = program.title;
      description.textContent = program.description;
      article.append(title, description);
      return article;
    }),
  );
}
