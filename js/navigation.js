// Basic helpers

function findCourseById(id) {
  return courses.find((c) => c.id === id);
}

function findInternshipById(id) {
  return internships.find((i) => i.id === id);
}

// Dashboard rendering

function calculateProfileCompletion() {
  let completed = 0;
  const total = 5;

  if (studentProfile.name && studentProfile.degree) completed += 1;
  if (studentProfile.skills && studentProfile.skills.length > 0) completed += 1;
  if (certificates && certificates.length > 0) completed += 1;
  if (portfolioProjects && portfolioProjects.length > 0) completed += 1;
  if (internshipApplications && internshipApplications.length > 0) completed += 1;

  const percent = Math.round((completed / total) * 100);
  return Math.min(100, Math.max(20, percent)); // keep it visually meaningful
}

function renderDashboard() {
  const progressFill = document.getElementById("profile-progress-fill");
  const progressLabel = document.getElementById("profile-progress-label");
  const certCount = document.getElementById("dashboard-cert-count");
  const applicationCount = document.getElementById("dashboard-application-count");
  const enrolledContainer = document.getElementById("enrolled-courses-list");
  const applicationsContainer = document.getElementById("internship-applications-list");
  const certificatesContainer = document.getElementById("earned-certificates-list");
  const portfolioContainer = document.getElementById("portfolio-projects-list");

  if (!progressFill) return;

  const completion = calculateProfileCompletion();
  progressFill.style.width = completion + "%";
  if (progressLabel) {
    progressLabel.textContent = `${completion}% complete – stronger profile for companies`;
  }

  if (certCount) certCount.textContent = String(certificates.length);
  if (applicationCount) applicationCount.textContent = String(internshipApplications.length);

  if (enrolledContainer) {
    enrolledContainer.innerHTML = "";
    enrolledCourseIds.forEach((courseId) => {
      const course = findCourseById(courseId);
      if (!course) return;
      const card = document.createElement("article");
      card.className = "sb-course-card";
      card.innerHTML = `
        <div class="sb-course-header">
          <div>
            <h3 class="sb-course-title">${course.name}</h3>
            <p class="sb-course-partner">${course.partner}</p>
          </div>
          <span class="sb-meta-pill">In progress</span>
        </div>
        <div class="sb-meta-row">
          <span class="sb-meta-pill">${course.mode}</span>
          <span class="sb-meta-pill">${course.duration}</span>
          <span class="sb-meta-pill">${course.focus}</span>
        </div>
        <div class="sb-card-footer">
          <button class="sb-btn sb-btn-ghost" type="button">View course outline</button>
          <span class="sb-badge-note">Verified Partner</span>
        </div>
      `;
      enrolledContainer.appendChild(card);
    });
  }

  if (applicationsContainer) {
    applicationsContainer.innerHTML = "";
    internshipApplications.forEach((app) => {
      const internship = findInternshipById(app.internshipId);
      if (!internship) return;
      const card = document.createElement("article");
      card.className = "sb-internship-card";
      card.innerHTML = `
        <div class="sb-internship-header">
          <div>
            <h3 class="sb-internship-title">${internship.role}</h3>
            <p class="sb-internship-company">${internship.company}</p>
          </div>
          <span class="sb-meta-pill">${app.status}</span>
        </div>
        <div class="sb-meta-row">
          <span class="sb-meta-pill">${internship.duration}</span>
          <span class="sb-meta-pill">${internship.location}</span>
        </div>
        <div class="sb-card-footer">
          <button class="sb-btn sb-btn-ghost" type="button">View application</button>
          <span class="sb-badge-note">Verified Internship</span>
        </div>
      `;
      applicationsContainer.appendChild(card);
    });
  }

  if (certificatesContainer) {
    certificatesContainer.innerHTML = "";
    certificates.forEach((cert) => {
      const badge = document.createElement("span");
      badge.className = "sb-badge-pill";
      badge.textContent = `${cert.name} • ${cert.partner}`;
      certificatesContainer.appendChild(badge);
    });
  }

  if (portfolioContainer) {
    portfolioContainer.innerHTML = "";
    portfolioProjects.forEach((proj) => {
      const card = document.createElement("article");
      card.className = "sb-course-card";
      card.innerHTML = `
        <h3 class="sb-course-title">${proj.title}</h3>
        <p class="sb-card-text">${proj.description}</p>
        <p class="sb-card-text"><strong>Impact:</strong> ${proj.outcome}</p>
        <div class="sb-skill-tags">
          ${proj.skills.map((s) => `<span class="sb-skill-tag">${s}</span>`).join("")}
        </div>
      `;
      portfolioContainer.appendChild(card);
    });
  }
}

// Profile rendering

function renderProfile() {
  const nameEl = document.getElementById("profile-name");
  const initialsEl = document.getElementById("profile-initials");
  const collegeEl = document.getElementById("profile-college");
  const locationEl = document.getElementById("profile-location");
  const visibilityToggle = document.getElementById("profile-visibility-toggle");
  const visibilityText = document.getElementById("profile-visibility-text");
  const skillsList = document.getElementById("profile-skills-list");
  const certList = document.getElementById("profile-certificates-list");
  const portfolioList = document.getElementById("profile-portfolio-list");
  const internshipsList = document.getElementById("profile-internships-list");
  const statsList = document.getElementById("profile-stats-list");

  if (!nameEl) return;

  nameEl.textContent = studentProfile.name;
  collegeEl.textContent = `${studentProfile.college} • ${studentProfile.degree}`;
  locationEl.textContent = studentProfile.location;

  const initials = studentProfile.name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("");
  if (initialsEl) initialsEl.textContent = initials;

  if (visibilityToggle) {
    visibilityToggle.checked = studentProfile.visibility;
    const updateVisibilityText = () => {
      if (visibilityText) {
        visibilityText.textContent = visibilityToggle.checked
          ? "Your profile is currently visible to verified internship partners."
          : "Your profile is hidden. Turn this on so companies can discover you.";
      }
    };
    updateVisibilityText();
    visibilityToggle.addEventListener("change", updateVisibilityText);
  }

  if (skillsList) {
    skillsList.innerHTML = "";
    studentProfile.skills.forEach((skill) => {
      const badge = document.createElement("span");
      badge.className = "sb-badge-pill";
      badge.textContent = skill;
      skillsList.appendChild(badge);
    });
  }

  if (certList) {
    certList.innerHTML = "";
    certificates.forEach((cert) => {
      const card = document.createElement("article");
      card.className = "sb-course-card";
      card.innerHTML = `
        <h3 class="sb-course-title">${cert.name}</h3>
        <p class="sb-course-partner">${cert.partner}</p>
        <p class="sb-card-text">Issued: ${cert.issuedOn}</p>
        <span class="sb-badge-verified-partner">
          <span class="sb-icon-check"></span>
          Verified certificate
        </span>
      `;
      certList.appendChild(card);
    });
  }

  if (portfolioList) {
    portfolioList.innerHTML = "";
    portfolioProjects.forEach((proj) => {
      const card = document.createElement("article");
      card.className = "sb-course-card";
      card.innerHTML = `
        <h3 class="sb-course-title">${proj.title}</h3>
        <p class="sb-card-text">${proj.description}</p>
        <p class="sb-card-text"><strong>Impact:</strong> ${proj.outcome}</p>
        <div class="sb-skill-tags">
          ${proj.skills.map((s) => `<span class="sb-skill-tag">${s}</span>`).join("")}
        </div>
      `;
      portfolioList.appendChild(card);
    });
  }

  if (internshipsList) {
    internshipsList.innerHTML = "";
    internshipApplications.forEach((app) => {
      const internship = findInternshipById(app.internshipId);
      if (!internship) return;
      const item = document.createElement("article");
      item.className = "sb-timeline-item";
      item.innerHTML = `
        <h3 class="sb-timeline-title">${internship.role} – ${internship.company}</h3>
        <p class="sb-timeline-meta">${internship.duration} • ${internship.location}</p>
        <p class="sb-timeline-text">
          Application status: <strong>${app.status}</strong>${
            app.appliedOn && app.appliedOn !== "—" ? ` • Applied on ${app.appliedOn}` : ""
          }
        </p>
      `;
      internshipsList.appendChild(item);
    });
  }

  if (statsList) {
    statsList.innerHTML = "";
    const entries = [
      ["Skills added", studentProfile.skills.length],
      ["Verified certificates", certificates.length],
      ["Portfolio projects", portfolioProjects.length],
      ["Internship applications", internshipApplications.length],
    ];
    entries.forEach(([label, value]) => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${label}</span><span>${value}</span>`;
      statsList.appendChild(li);
    });
  }
}

// Enrollment functions

function saveEnrollment(courseId, formData) {
  try {
    const enrollments = JSON.parse(localStorage.getItem("skillbridge_enrollments") || "[]");
    const enrollment = {
      courseId: courseId,
      enrolledAt: new Date().toISOString(),
      studentInfo: formData,
    };
    enrollments.push(enrollment);
    localStorage.setItem("skillbridge_enrollments", JSON.stringify(enrollments));
    
    // Update in-memory array
    if (!enrolledCourseIds.includes(courseId)) {
      enrolledCourseIds.push(courseId);
    }
    return true;
  } catch (e) {
    console.error("Error saving enrollment:", e);
    return false;
  }
}

function loadEnrollments() {
  try {
    const stored = localStorage.getItem("skillbridge_enrollments");
    if (!stored) return;
    
    const enrollments = JSON.parse(stored);
    enrollments.forEach((enrollment) => {
      if (!enrolledCourseIds.includes(enrollment.courseId)) {
        enrolledCourseIds.push(enrollment.courseId);
      }
    });
  } catch (e) {
    console.error("Error loading enrollments:", e);
  }
}

function isEnrolled(courseId) {
  return enrolledCourseIds.includes(courseId);
}

// Courses rendering

function renderCourses() {
  const list = document.getElementById("courses-list");
  const modeFilter = document.getElementById("course-mode-filter");
  if (!list) return;

  function applyFilter() {
    const mode = modeFilter ? modeFilter.value : "all";
    list.innerHTML = "";

    courses
      .filter((course) => (mode === "all" ? true : course.mode === mode))
      .forEach((course) => {
        const enrolled = isEnrolled(course.id);
        const card = document.createElement("article");
        card.className = "sb-course-card";
        card.innerHTML = `
          <div class="sb-course-header">
            <div>
              <h3 class="sb-course-title">${course.name}</h3>
              <p class="sb-course-partner">${course.partner}</p>
            </div>
            <span class="sb-badge-verified-partner">
              <span class="sb-icon-check"></span>
              Verified Partner
            </span>
          </div>
          <div class="sb-meta-row">
            <span class="sb-meta-pill">${course.mode}</span>
            <span class="sb-meta-pill">${course.duration}</span>
            <span class="sb-meta-pill">${course.level}</span>
            <span class="sb-meta-pill">${course.focus}</span>
          </div>
          <div class="sb-card-footer">
            ${enrolled 
              ? '<span class="sb-btn sb-btn-secondary" style="cursor: default; opacity: 0.7">Enrolled</span>' 
              : `<a href="enroll.html?courseId=${course.id}" class="sb-btn sb-btn-primary">Enroll</a>`
            }
            <span class="sb-badge-note">Manually verified for quality</span>
          </div>
        `;
        list.appendChild(card);
      });
  }

  applyFilter();
  if (modeFilter) {
    modeFilter.addEventListener("change", applyFilter);
  }
}

// Application functions

function saveApplication(internshipId, formData) {
  try {
    const applications = JSON.parse(localStorage.getItem("skillbridge_applications") || "[]");
    const application = {
      internshipId: internshipId,
      appliedAt: new Date().toISOString(),
      status: "Applied",
      formData: formData,
    };
    applications.push(application);
    localStorage.setItem("skillbridge_applications", JSON.stringify(applications));
    
    // Update in-memory array
    const exists = internshipApplications.find((app) => app.internshipId === internshipId);
    if (!exists) {
      internshipApplications.push({
        internshipId: internshipId,
        status: "Applied",
        appliedOn: new Date().toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" }),
      });
    }
    return true;
  } catch (e) {
    console.error("Error saving application:", e);
    return false;
  }
}

function loadApplications() {
  try {
    const stored = localStorage.getItem("skillbridge_applications");
    if (!stored) return;
    
    const applications = JSON.parse(stored);
    applications.forEach((app) => {
      const exists = internshipApplications.find((a) => a.internshipId === app.internshipId);
      if (!exists) {
        internshipApplications.push({
          internshipId: app.internshipId,
          status: app.status || "Applied",
          appliedOn: new Date(app.appliedAt).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" }),
        });
      }
    });
  } catch (e) {
    console.error("Error loading applications:", e);
  }
}

function hasApplied(internshipId) {
  return internshipApplications.some((app) => app.internshipId === internshipId);
}

function openApplicationModal(internshipId) {
  const internship = findInternshipById(internshipId);
  if (!internship) return;
  
  const modal = document.getElementById("application-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalInfo = document.getElementById("modal-internship-info");
  const form = document.getElementById("application-form");
  
  modalTitle.textContent = `Apply for ${internship.role}`;
  document.getElementById("application-internship-id").value = internshipId;
  
  modalInfo.innerHTML = `
    <h3 class="sb-card-title">${internship.role}</h3>
    <p class="sb-course-partner">${internship.company}</p>
    <div class="sb-meta-row" style="margin-top: 0.5rem">
      <span class="sb-meta-pill">${internship.duration}</span>
      <span class="sb-meta-pill">${internship.location}</span>
    </div>
    <div class="sb-skill-tags" style="margin-top: 0.5rem">
      ${internship.skills.map((s) => `<span class="sb-skill-tag">${s}</span>`).join("")}
    </div>
  `;
  
  // Pre-fill form if student profile data exists
  if (studentProfile && studentProfile.name) {
    document.getElementById("app-name").value = studentProfile.name;
  }
  if (studentProfile && studentProfile.college) {
    document.getElementById("app-college").value = studentProfile.college;
  }
  
  // Reset form
  document.getElementById("app-email").value = "";
  document.getElementById("app-cover-letter").value = "";
  document.getElementById("app-resume").value = "";
  
  // Clear errors
  document.querySelectorAll("#application-form .error-message").forEach((el) => {
    el.style.display = "none";
    el.textContent = "";
  });
  
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeApplicationModal() {
  const modal = document.getElementById("application-modal");
  modal.style.display = "none";
  document.body.style.overflow = "";
}

function handleApplicationForm(e) {
  e.preventDefault();
  
  // Clear previous errors
  document.querySelectorAll("#application-form .error-message").forEach((el) => {
    el.style.display = "none";
    el.textContent = "";
  });
  
  const formData = {
    name: document.getElementById("app-name").value.trim(),
    email: document.getElementById("app-email").value.trim(),
    college: document.getElementById("app-college").value.trim(),
    coverLetter: document.getElementById("app-cover-letter").value.trim(),
    resumeLink: document.getElementById("app-resume").value.trim(),
  };
  
  const internshipId = document.getElementById("application-internship-id").value;
  
  // Validation
  let hasErrors = false;
  if (!formData.name) {
    showAppError("error-app-name", "Name is required");
    hasErrors = true;
  }
  if (!formData.email || !formData.email.includes("@")) {
    showAppError("error-app-email", "Valid email is required");
    hasErrors = true;
  }
  if (!formData.college) {
    showAppError("error-app-college", "College/University is required");
    hasErrors = true;
  }
  if (!formData.coverLetter || formData.coverLetter.length < 50) {
    showAppError("error-app-cover-letter", "Cover letter must be at least 50 characters");
    hasErrors = true;
  }
  
  if (hasErrors) return;
  
  // Save application
  if (saveApplication(internshipId, formData)) {
    closeApplicationModal();
    
    // Show success notification
    showSuccessNotification("Application submitted successfully!");
    
    // Re-render internships to update UI
    renderInternships();
  } else {
    alert("Error submitting application. Please try again.");
  }
}

function showAppError(id, message) {
  const errorEl = document.getElementById(id);
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.style.display = "block";
  }
}

function showSuccessNotification(message) {
  const notification = document.createElement("div");
  notification.style.cssText = `
    position: fixed;
    top: 5rem;
    right: 1rem;
    background-color: var(--sb-success-soft);
    color: #166534;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 2000;
    font-weight: 550;
    animation: slideInRight 0.3s ease-out;
  `;
  notification.textContent = `✓ ${message}`;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = "fadeOut 0.3s ease-out";
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Internships rendering

function renderInternships() {
  const list = document.getElementById("internships-list");
  if (!list) return;

  list.innerHTML = "";
  internships.forEach((internship) => {
    const applied = hasApplied(internship.id);
    const card = document.createElement("article");
    card.className = "sb-internship-card";
    card.innerHTML = `
      <div class="sb-internship-header">
        <div>
          <h3 class="sb-internship-title">${internship.role}</h3>
          <p class="sb-internship-company">${internship.company}</p>
        </div>
        <span class="sb-badge-verified-internship">
          <span class="sb-icon-check"></span>
          Verified Internship
        </span>
      </div>
      <div class="sb-meta-row">
        <span class="sb-meta-pill">${internship.duration}</span>
        <span class="sb-meta-pill">${internship.location}</span>
      </div>
      <div class="sb-skill-tags">
        ${internship.skills.map((s) => `<span class="sb-skill-tag">${s}</span>`).join("")}
      </div>
      <div class="sb-card-footer">
        ${applied 
          ? '<span class="sb-btn sb-btn-secondary" style="cursor: default; opacity: 0.7">Applied</span>' 
          : `<button class="sb-btn sb-btn-primary" type="button" data-internship-id="${internship.id}">Apply</button>`
        }
        <span class="sb-badge-note">Manually checked for authenticity</span>
      </div>
    `;
    
    // Add click handler for Apply button
    if (!applied) {
      const applyBtn = card.querySelector('button[data-internship-id]');
      if (applyBtn) {
        applyBtn.addEventListener("click", () => openApplicationModal(internship.id));
      }
    }
    
    list.appendChild(card);
  });
  
  // Setup modal close handlers
  const modal = document.getElementById("application-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const cancelBtn = document.getElementById("modal-cancel-btn");
  const form = document.getElementById("application-form");
  
  if (closeBtn) {
    closeBtn.addEventListener("click", closeApplicationModal);
  }
  if (cancelBtn) {
    cancelBtn.addEventListener("click", closeApplicationModal);
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeApplicationModal();
      }
    });
  }
  if (form) {
    form.addEventListener("submit", handleApplicationForm);
  }
}

// Enrollment page rendering

function renderEnrollmentPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const courseId = urlParams.get("courseId");
  
  if (!courseId) {
    window.location.href = "courses.html";
    return;
  }
  
  const course = findCourseById(courseId);
  if (!course) {
    window.location.href = "courses.html";
    return;
  }
  
  // Populate course info
  document.getElementById("enroll-course-name").textContent = course.name;
  document.getElementById("enroll-course-partner").textContent = course.partner;
  document.getElementById("course-id-input").value = courseId;
  
  const metaRow = document.getElementById("enroll-course-meta");
  metaRow.innerHTML = `
    <span class="sb-meta-pill">${course.mode}</span>
    <span class="sb-meta-pill">${course.duration}</span>
    <span class="sb-meta-pill">${course.level}</span>
  `;
  
  // Handle form submission
  const form = document.getElementById("enrollment-form");
  form.addEventListener("submit", handleEnrollmentForm);
}

function handleEnrollmentForm(e) {
  e.preventDefault();
  
  // Clear previous errors
  document.querySelectorAll(".error-message").forEach((el) => {
    el.style.display = "none";
    el.textContent = "";
  });
  
  const formData = {
    name: document.getElementById("enroll-name").value.trim(),
    email: document.getElementById("enroll-email").value.trim(),
    college: document.getElementById("enroll-college").value.trim(),
    phone: document.getElementById("enroll-phone").value.trim(),
    year: document.getElementById("enroll-year").value,
  };
  
  const courseId = document.getElementById("course-id-input").value;
  
  // Validation
  let hasErrors = false;
  if (!formData.name) {
    showError("error-name", "Name is required");
    hasErrors = true;
  }
  if (!formData.email || !formData.email.includes("@")) {
    showError("error-email", "Valid email is required");
    hasErrors = true;
  }
  if (!formData.college) {
    showError("error-college", "College/University is required");
    hasErrors = true;
  }
  if (!formData.year) {
    showError("error-year", "Year of study is required");
    hasErrors = true;
  }
  
  if (hasErrors) return;
  
  // Save enrollment
  if (saveEnrollment(courseId, formData)) {
    document.getElementById("enrollment-form").style.display = "none";
    document.getElementById("success-message").style.display = "block";
    
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 2000);
  } else {
    alert("Error saving enrollment. Please try again.");
  }
}

function showError(id, message) {
  const errorEl = document.getElementById(id);
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.style.display = "block";
  }
}

// Add CSS animations for notifications
const style = document.createElement("style");
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  @keyframes fadeOut {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Init

document.addEventListener("DOMContentLoaded", () => {
  // Load enrollments and applications from localStorage
  loadEnrollments();
  loadApplications();
  
  const body = document.body;
  if (body.classList.contains("page-dashboard")) {
    renderDashboard();
  } else if (body.classList.contains("page-profile")) {
    renderProfile();
  } else if (body.classList.contains("page-courses")) {
    renderCourses();
  } else if (body.classList.contains("page-internships")) {
    renderInternships();
  } else if (body.classList.contains("page-enroll")) {
    renderEnrollmentPage();
  }
});

