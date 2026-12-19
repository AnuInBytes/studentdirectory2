// layout.js - shared header, footer and table helpers used by EVERY page.
// Writing the navigation once here means every page stays consistent.

const NAV_LINKS = [
  ["index.html", "Overview"],
  ["directory.html", "Directory"],
  ["alphabetical.html", "A–Z List"],
  ["programmes.html", "By Programme"],
  ["categories.html", "Categories & Fields"],
  ["request.html", "Request Correction"]
];

function buildHeader() {
  const current = location.pathname.split("/").pop() || "index.html";
  const links = NAV_LINKS.map(([href, label]) =>
    `<li><a href="${href}" class="${href === current ? "active" : ""}">${label}</a></li>`
  ).join("");

  document.getElementById("site-header").innerHTML = `
    <div class="container header-inner">
      <a class="brand" href="index.html" title="Back to Directory Home">🎓 Student Directory <span class="home-tag">← Home</span></a>
      <button class="menu-btn" id="menuBtn" aria-label="Toggle menu">☰</button>
      <nav><ul id="navList">${links}</ul></nav>
    </div>`;

  document.getElementById("menuBtn").addEventListener("click", () => {
    document.getElementById("navList").classList.toggle("open");
  });
}

function buildFooter() {
  document.getElementById("site-footer").innerHTML = `
    <div class="container">
      <p><strong>Notice:</strong> All names, emails and phone numbers on this website are <strong>sample (fictional) information</strong> created for a course project. They do not belong to real people.</p>
      <p><a href="index.html">Return to Directory Home</a> · Student Contact Directory © ${new Date().getFullYear()}</p>
    </div>`;
}

// ---- Table helpers shared by directory / alphabetical / programmes pages ----
const TABLE_HEAD = `
  <thead><tr>
    <th>Name</th><th>Student ID</th><th>Programme</th><th>Year</th>
    <th>Email</th><th>Phone</th><th>Details</th>
  </tr></thead>`;

function rowHTML(s) {
  return `<tr>
    <td>${s.name}</td>
    <td>${s.studentId}</td>
    <td>${s.programme}</td>
    <td>Year ${s.year}</td>
    <td><a href="mailto:${s.email}">${s.email}</a></td>
    <td>${s.phone}</td>
    <td><a class="btn-small" href="student.html?id=${s.id}">View</a></td>
  </tr>`;
}

function tableHTML(list) {
  return `<div class="table-wrap"><table>${TABLE_HEAD}<tbody>${list.map(rowHTML).join("")}</tbody></table></div>`;
}

buildHeader();
buildFooter();
