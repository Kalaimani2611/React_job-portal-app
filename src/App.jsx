
import { useState } from "react";
function App() {
  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "TechNova",
      logo: "https://cdn-icons-png.flaticon.com/512/1055/1055687.png",
      location: "Chennai",
      salary: "6 LPA",
      description: "React Developer with JavaScript skills."
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "CodeCraft",
      logo: "https://cdn-icons-png.flaticon.com/512/6062/6062646.png",
      location: "Bangalore",
      salary: "8 LPA",
      description: "Node.js & MongoDB Developer."
    },
    {
      id: 3,
      title: "UI/UX Designer",
      company: "Pixel Studio",
      logo: "https://cdn-icons-png.flaticon.com/512/1055/1055683.png",
      location: "Hyderabad",
      salary: "5 LPA",
      description: "Creative Figma Designer."
     },
    {
      id: 4,
      title: "Data Analyst",
      company: "DataWorks",
      logo: "https://cdn-icons-png.flaticon.com/512/4149/4149647.png",
      location: "Bangalore",
      salary: "7 LPA",
      description: "Python & Power BI knowledge."
    }, 
  {
  id: 5,
  title: "Software Engineer",
  company: "Infosys",
  logo: "https://cdn-icons-png.flaticon.com/512/1055/1055672.png",
  location: "Chennai",
  salary: "6.5 LPA",
  description: "Java, Spring Boot and SQL skills."
  },
{
  id: 6,
  title: "Full Stack Developer",
  company: "TCS",
  logo: "https://cdn-icons-png.flaticon.com/512/2721/2721268.png",
  location: "Coimbatore",
  salary: "8 LPA",
  description: "React, Node.js and MongoDB knowledge."
 },
{
  id: 7,
  title: "Cloud Engineer",
  company: "Wipro",
  logo: "https://cdn-icons-png.flaticon.com/512/2103/2103633.png",
  location: "Hyderabad",
  salary: "9 LPA",
  description: "AWS, Azure and DevOps experience."
},
{
  id: 8,
  title: "Cyber Security Analyst",
  company: "HCLTech",
  logo: "https://cdn-icons-png.flaticon.com/512/4300/4300059.png",
  location: "Pune",
  salary: "7.5 LPA",
  description: "Network security and ethical hacking skills."
},
{
  id: 9,
  title: "AI/ML Engineer",
  company: "Zoho",
  logo: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png",
  location: "Chennai",
  salary: "10 LPA",
  description: "Machine Learning, Python and Deep Learning."
}
  ];

  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [savedJobs, setSavedJobs] = useState([]);
  const [darkMode, setDarkMode] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const toggleSave = (id) => {
    if (savedJobs.includes(id)) {
      setSavedJobs(savedJobs.filter((job) => job !== id));
    } else {
      setSavedJobs([...savedJobs, id]);
    }
  };

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase())
  );

  if (!loggedIn) {
    return (
      <div className="login-page">
        <div className="glass">
          <h1>CareerHub 🚀</h1>
        

          <input
  type="email"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

<input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>
  
  {error && (
    <p className="error-msg">{error}</p>
  )}

  <button
    onClick={() => {
      const emailPattern =
        /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

      const passwordPattern =
        /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

      if (!emailPattern.test(email)) {
        setError("⚠️ Enter a valid Gmail address" );
      } else if (!passwordPattern.test(password)) {
        setError(
          "⚠️ Password must contain letters and numbers"
        );
      } else {
        setError("");
        setLoggedIn(true);
      }
    }}
  >
    Login
  </button>
        </div>
      </div>
    );
  }

  return (
    <div
  className={`container ${
    darkMode ? "dark-mode" : "light-mode"
  }`}
>
      <div className="header">
  <h1 className="title">
    🚀 CareerHub - find your dream job
  </h1>

  <button
  className="theme-btn"
  onClick={() => setDarkMode(!darkMode)}
>
  {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
</button>

<div className="notification">
  🔔 <span>3 New Jobs</span>
</div>

 <div
  className="admin-profile"
  onClick={() => setShowMenu(!showMenu)}
> 
    <img
      src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
      alt="Admin"
    />

    <div>
     <h4>Admin 🟢</h4>
    <p>CareerHub Manager</p> 
    </div>
    {showMenu && (
  <div className="dropdown-menu">
    <p onClick={() => setShowProfile(true)}>
      👤 Profile
      </p>
    <p>⚙️ Settings</p>
    <p onClick={() => setLoggedIn(false)}>
      🚪 Logout
    </p>
  </div>
    )}
  </div>
   </div>
    
  <div className="categories">
  <div className="category-card">💻 IT Jobs</div>
  <div className="category-card">📊 Data Analyst</div>
  <div className="category-card">🎨 UI/UX</div>
  <div className="category-card">📱 Mobile Developer</div>
    </div>
      <div className="top-section">
        <input
          type="text"
          placeholder="Search Role or Location..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <input type="file" />
      </div>
<div className="stats-section">
  <div className="stat-card">
    <h2>{jobs.length}</h2>
    <p>Total Jobs</p>
  </div>

  <div className="stat-card">
    <h2>{savedJobs.length}</h2>
    <p>Saved Jobs</p>
  </div>

  <div className="stat-card">
    <h2>{filteredJobs.length}</h2>
    <p>Search Results</p>
  </div>

  <div className="stat-card">
    <h2>4</h2>
    <p>Companies</p>
  </div>
</div>
      <div className="job-grid">
        {filteredJobs.map((job) => (
          <div className="card" key={job.id}>
            <div className="badge">🔥 Hiring Now</div>
            <img
              src={job.logo}
              alt={job.company}
              className="company-logo"
            />
            <h2>{job.title}</h2>

            <h4>{job.company}</h4>
            <p>📍 {job.location}</p>

            <p>💰 {job.salary}</p>

            <div className="btn-group">
              <button onClick={() => setSelectedJob(job)}>
                Details
              </button>

              <button onClick={() => toggleSave(job.id)}>
                {savedJobs.includes(job.id)
                  ? "Saved ❤️"
                  : "Save"}
              </button>
              <button className="apply-btn">
                 Apply Now 👆
              </button>
            </div>
          </div>
        ))}
      </div>
      {selectedJob && (
        <div className="modal">
          <div className="modal-content">
            <h2>{selectedJob.title}</h2>

            <h3>{selectedJob.company}</h3>

            <p>{selectedJob.description}</p>

            <p>
              <strong>Salary:</strong>{" "}
              {selectedJob.salary}
            </p>

            <button onClick={() => setSelectedJob(null)}>
              Close
            </button>
          </div>
        </div>
      )}

    {showProfile && (
  <div className="profile-modal">
    <div className="profile-content">

      <img
        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        alt="Admin"
        className="profile-pic"
      />

      <h2>Admin 🟢</h2>

      <p><strong>Role:</strong> CareerHub Manager</p>

      <p><strong>Email:</strong> admin@careerhub.com</p>

      <p><strong>Location:</strong> Chennai, India</p>

      <p><strong>Experience:</strong> 5 Years</p>

      <button
        onClick={() => setShowProfile(false)}
      >
        Close
      </button>

    </div>
  </div>
)}

      <footer className="footer">
        © 2026 CareerHub | Built with React 🚀
      </footer>

      </div>
  );
}
export default App;
