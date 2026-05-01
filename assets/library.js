const menuToggle = document.querySelector(".menu-toggle");
const subHolder = document.querySelectorAll(".sub-holder");
const menu = document.querySelector("nav");
const closeMenu = document.querySelector(".menu-close");
const form = document.querySelector("#applyForm");
const subError = document.querySelector("#sub-error");
const submitbtn = document.querySelector(".Submit-form");


function toggleMenu() {
  menu.classList.toggle("show-menu");
}
menuToggle.addEventListener("click", () => {
  toggleMenu();
});
closeMenu.addEventListener("click", () => {
  toggleMenu();
});
menu.addEventListener("click", (e) => {
  if (e.target.tagName !== "A") {
    return;
  }
  toggleMenu();
});
document.addEventListener("DOMContentLoaded", () => {
  const screens = document.querySelector(".loading-screen");
  const loader = document.querySelector(".loader");

  setTimeout(() => {
    screens.classList.add("shrink");
    loader.classList.add("hide-it");
  }, 1500);

  screens.addEventListener("transitionend", (e) => {
    if (e.propertyName === "height") {
      loader.remove();
      screens.remove();
    }
  });
});
form?.addEventListener("submit", async (e) => {
  e.preventDefault();

  // ⛔ prevent double submit
  if (submitbtn.disabled) return;

  // checkbox validation
  const subjectsChecked = form.querySelectorAll(
    'input[name="subjects[]"]:checked'
  );

  if (subjectsChecked.length === 0) {
    subError.style.display = "block";
    return;
  }
  subError.style.display = "none";

  // collect form data
  const formData = new FormData(form);

  const subjects = formData.getAll("subjects[]").join(", ");
  formData.set("subjects", subjects);
  formData.delete("subjects[]");

  // 🔒 lock button
  submitbtn.disabled = true;
  const originalText = submitbtn.textContent;
  submitbtn.textContent = "Submitting...";

  try {
    const res = await fetch(
      "https://script.google.com/macros/s/AKfycbzBjlNjzCibZt-mg6VJMdLKyikwhMwEhvzLbboJyvUV61obWLBk3jgLWZX6om1dQx2eSA/exec",
      {
        method: "POST",
        body: formData,
      }
    );

    if (!res.ok) {
      throw new Error("Server error");
    }

    const text = await res.text();
    if (text !== "SUCCESS") {
      throw new Error(text);
    }

    alert("Form submitted successfully!");
    form.reset();

  } catch (error) {
    alert("Form submission failed. Please try again.");
    console.error(error);

  } finally {
    // 🔓 always unlock button
    submitbtn.disabled = false;
    submitbtn.textContent = originalText;
  }
});
