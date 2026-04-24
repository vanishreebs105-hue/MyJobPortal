let currentUser = null;

// Default jobs (important for demo)
let jobs = [
  { id: 1, title: "Frontend Developer", location: "Bangalore", salary: "₹30,000" },
  { id: 2, title: "Backend Developer", location: "Hyderabad", salary: "₹40,000" }
];

let applications = [];

// Load default jobs on page load
window.onload = () => {
  displayJobs(jobs);
};

// LOGIN
function login() {
  const name = document.getElementById("username").value;
  const role = document.getElementById("role").value;

  if (!name) {
    alert("Please enter your name");
    return;
  }

  currentUser = { name, role };

  // Show sections
  if (role === "employer") {
    document.getElementById("employerSection").classList.remove("hidden");
    document.getElementById("applicationsSection").classList.add("hidden");
  } else {
    document.getElementById("applicationsSection").classList.remove("hidden");
    document.getElementById("employerSection").classList.add("hidden");
  }

  alert("Logged in as " + role);
}

// ADD JOB
function addJob() {
  const title = document.getElementById("jobTitle").value;
  const location = document.getElementById("jobLocation").value;
  const salary = document.getElementById("jobSalary").value;

  if (!title || !location || !salary) {
    alert("Fill all fields");
    return;
  }

  const job = {
    id: Date.now(),
    title,
    location,
    salary
  };

  jobs.push(job);

  displayJobs(jobs);

  // Clear fields
  document.getElementById("jobTitle").value = "";
  document.getElementById("jobLocation").value = "";
  document.getElementById("jobSalary").value = "";
}

// DISPLAY JOBS
function displayJobs(jobArray) {
  const jobList = document.getElementById("jobList");

  jobList.innerHTML = jobArray.map(job => `
    <div class="job">
      <h3>${job.title}</h3>
      <p>Location: ${job.location}</p>
      <p>Salary: ${job.salary}</p>
      ${
        currentUser && currentUser.role === "jobseeker"
        ? `<button onclick="applyJob(${job.id})">Apply</button>`
        : ""
      }
    </div>
  `).join("");
}

// SEARCH
function searchJobs() {
  const keyword = document.getElementById("searchInput").value.toLowerCase();

  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(keyword)
  );

  displayJobs(filtered);
}

// APPLY JOB
function applyJob(jobId) {
  const job = jobs.find(j => j.id === jobId);

  // Prevent duplicate applications
  if (applications.some(a => a.id === jobId)) {
    alert("Already applied!");
    return;
  }

  applications.push(job);

  updateApplications();
}

// UPDATE APPLICATION LIST
function updateApplications() {
  const list = document.getElementById("applicationsList");

  list.innerHTML = applications.map(job =>
    `<li>${job.title} - ${job.location} (${job.salary})</li>`
  ).join("");
}