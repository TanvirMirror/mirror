function filterUniversities() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const country = document.getElementById("countryFilter").value;
  const scholarship = document.getElementById("scholarshipFilter").value;

  const universities = document.querySelectorAll(".uni-card");

  universities.forEach(uni => {
    const uniText = uni.innerText.toLowerCase();
    const uniCountry = uni.getAttribute("data-country");
    const uniScholarship = uni.getAttribute("data-scholarship");

    let visible = true;

    if (search && !uniText.includes(search)) {
      visible = false;
    }

    if (country && uniCountry !== country) {
      visible = false;
    }

    if (scholarship && uniScholarship !== scholarship) {
      visible = false;
    }

    uni.style.display = visible ? "block" : "none";
  });
}
