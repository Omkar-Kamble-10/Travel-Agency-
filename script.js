// ====== EDIT ONLY THIS VALUE TO REUSE WEBSITE ======
const SITE_NAME = "GlobeTrotter Travel Agency"; 
// For college: "Sunrise Engineering College"
// For events:  "Spark Event Management"
// ===================================================

document.addEventListener("DOMContentLoaded", () => {
  // Insert site name everywhere we marked data-site-name
  document.querySelectorAll("[data-site-name]").forEach(el => {
    el.textContent = SITE_NAME;
  });

  // Update page title to include site name
  const originalTitle = document.title || "Home";
  document.title = `${SITE_NAME} | ${originalTitle}`;
});
