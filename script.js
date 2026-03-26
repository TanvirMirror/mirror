function enroll(courseName) {
  localStorage.setItem("selectedCourse", courseName);
  window.location.href = "enroll.html";
}

function submitEnrollment(event) {
  event.preventDefault();

  const enrollmentData = {
    course: document.getElementById("course").value,
    email: document.getElementById("email").value,
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    target: document.getElementById("target").value
  };

  localStorage.setItem("enrollment", JSON.stringify(enrollmentData));

  alert("Enrollment submitted successfully!");
  window.location.href = "dashboard.html";
}

// Auto-fill enrollment form
if (window.location.pathname.includes("enroll.html")) {
  document.getElementById("course").value =
    localStorage.getItem("selectedCourse");

  document.getElementById("email").value =
    localStorage.getItem("userEmail");
}
