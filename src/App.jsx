
import React, { useState } from "react";
import "./App.css";

function App() {
  const [period, setPeriod] = useState("7");
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [showAll, setShowAll] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState("");
  const [authPage, setAuthPage] = useState("welcome");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [language, setLanguage] = useState("en");


  const [appointments, setAppointments] = useState(() => {
    return JSON.parse(localStorage.getItem("careconnect_appointments") || "[]");
  });

  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [showPayment, setShowPayment] = useState(false);

  const saveAppointment = () => {
  const newAppointment = {
    id: Date.now(),
    patientName: userName,
    doctorName: selectedDoctor,
    date: selectedDate,
    time: selectedTime,
    token: appointments.length + 1,
    status: "Confirmed",
    paymentStatus: "Paid",
    waitingTime: appointments.length * 10 + 10
  };

  const updatedAppointments = [...appointments, newAppointment];

  setAppointments(updatedAppointments);

  localStorage.setItem(
    "careconnect_appointments",
    JSON.stringify(updatedAppointments)
  );

  setShowPayment(false);
  setActiveMenu("My Appointments");

  alert("Payment successful! Appointment confirmed.");
};



  const stats = [
    { title: "Total Visitors", value: "12,480", change: "+12.5%", icon: "people", color: "purple" },
    { title: "Average Wait Time", value: "12 min", change: "-8.2%", icon: "clock", color: "green" },
    { title: "Active Queues", value: "24", change: "+6.4%", icon: "queue", color: "orange" },
    { title: "Service Rate", value: "94.8%", change: "+2.1%", icon: "activity", color: "blue" }
  ];

  const chartData = {
    7: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      values: [35, 55, 45, 75, 60, 85, 95]
    },
    30: {
      labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
      values: [45, 65, 55, 90]
    },
    90: {
      labels: ["Oct", "Nov", "Dec"],
      values: [40, 65, 95]
    }
  };

  const transactions = [
    ["#QS1024", "Main Branch", "10:30 AM", "12 min", "Active"],
    ["#QS1025", "City Center", "10:15 AM", "8 min", "Completed"],
    ["#QS1026", "North Branch", "09:50 AM", "18 min", "Active"],
    ["#QS1027", "East Branch", "09:30 AM", "5 min", "Completed"],
    ["#QS1028", "West Branch", "09:10 AM", "15 min", "Waiting"],
    ["#QS1029", "Main Branch", "08:55 AM", "10 min", "Completed"]
  ];

  const points = chartData[period].values
    .map((value, index) => {
      const x = 30 + index * (340 / (chartData[period].values.length - 1));
      const y = 175 - value * 1.5;
      return `${x},${y}`;
    }).join(" ");

    if (!isLoggedIn) {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f4f5fb",
      fontFamily: "Arial, sans-serif",
      padding: "20px"
    }}>
      <div style={{
        background: "white",
        padding: "40px",
        borderRadius: "18px",
        width: "100%",
        maxWidth: "430px",
        boxShadow: "0 5px 25px rgba(0,0,0,0.08)"
      }}>

        <h1 style={{ color: "#6558d3", textAlign: "center" }}>
          CareConnect
        </h1>

        {authPage === "welcome" && (
          <>
            <h2 style={{ textAlign: "center" }}>Welcome!</h2>
            <p style={{ textAlign: "center", color: "#666" }}>
              Your healthcare journey starts here.
            </p>

            <h3 style={{ textAlign: "center" }}>Continue as</h3>

            <button
              onClick={() => {
                setUserRole("Doctor");
                setAuthPage("register");
              }}
              style={authButton}
            >
              Register as Doctor
            </button>

            <button
              onClick={() => {
                setUserRole("Patient");
                setAuthPage("register");
              }}
              style={authButton}
            >
              Register as Patient
            </button>

            <p style={{ textAlign: "center" }}>
              Already have an account?
              <button
                onClick={() => setAuthPage("login")}
                style={linkButton}
              >
                Login
              </button>
            </p>
          </>
        )}

        {(authPage === "register" || authPage === "login") && (
          <>
            <h2 style={{ textAlign: "center" }}>
              {authPage === "register" ? "Create Account" : "Login"}
            </h2>

            {authPage === "register" && (
              <input
                placeholder="Full Name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                style={authInput}
              />
            )}

            <input
              placeholder="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={authInput}
            />

            <input
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={authInput}
            />

            <button
              onClick={() => {
                if (
                  !email.trim() ||
                  !password.trim() ||
                  (authPage === "register" && !userName.trim())
                ) {
                  alert("Please fill all required fields.");
                  return;
                }

                if (authPage === "register") {
                  setAuthPage("login");
                  alert("Registration completed! Please login.");
                } else {
                  setIsLoggedIn(true);
                  setActiveMenu("Dashboard");
                }
              }}
              style={authButton}
            >
              {authPage === "register" ? "Register" : "Login"}
            </button>

            <button
              onClick={() => setAuthPage("welcome")}
              style={linkButton}
            >
              Back
            </button>
          </>
        )}
      </div>
    </div>
  );
}



if (userRole === "Patient") {
  const translations = {
    en: {
      dashboard: "Dashboard",
      find: "Find a Doctor",
      book: "Book Appointment",
      appointments: "My Appointments",
      prescriptions: "My Prescriptions",
      reports: "Medical Reports",
      profile: "My Profile",
      help: "Help & Support",
      welcome: "Welcome",
      subtitle: "Your health matters. Manage your healthcare in one place.",
      overview: "Your Health Overview",
      upcoming: "Upcoming Appointments",
      medicines: "Prescriptions",
      reportsCount: "Medical Reports",
      explore: "Explore",
      quick: "Quick Actions",
      bookNow: "Book an appointment",
      findNow: "Explore doctors",
      view: "View appointments",
      logout: "Logout",
      language: "Language",
      support: "Need assistance?",
      supportText: "We are here to help you.",
      coming: "This section will be connected to your healthcare records.",
      back: "Back to Dashboard",
      noData: "No records available yet.",
      doctorText: "Find the right specialist for your healthcare needs.",
      appointmentText: "Schedule and manage your doctor visits.",
      prescriptionText: "Check your prescribed medicines and instructions.",
      reportText: "Access your health reports in one place.",
      profileText: "View and update your personal information."
    },
    te: {
      dashboard: "డాష్‌బోర్డ్",
      find: "డాక్టర్‌ను వెతకండి",
      book: "అపాయింట్‌మెంట్ బుక్ చేయండి",
      appointments: "నా అపాయింట్‌మెంట్లు",
      prescriptions: "నా మందుల వివరాలు",
      reports: "మెడికల్ రిపోర్ట్స్",
      profile: "నా ప్రొఫైల్",
      help: "సహాయం",
      welcome: "స్వాగతం",
      subtitle: "మీ ఆరోగ్యం ముఖ్యం. మీ ఆరోగ్య వివరాలను ఒకేచోట నిర్వహించండి.",
      overview: "మీ ఆరోగ్య వివరాలు",
      upcoming: "అపాయింట్‌మెంట్లు",
      medicines: "ప్రిస్క్రిప్షన్లు",
      reportsCount: "మెడికల్ రిపోర్ట్స్",
      explore: "చూడండి",
      quick: "త్వరిత సేవలు",
      bookNow: "అపాయింట్‌మెంట్ బుక్ చేయండి",
      findNow: "డాక్టర్లను చూడండి",
      view: "అపాయింట్‌మెంట్లు చూడండి",
      logout: "లాగ్ అవుట్",
      language: "భాష",
      support: "సహాయం కావాలా?",
      supportText: "మీకు సహాయం చేయడానికి మేమున్నాం.",
      coming: "ఈ విభాగం మీ ఆరోగ్య వివరాలతో త్వరలో కనెక్ట్ అవుతుంది.",
      back: "డాష్‌బోర్డ్‌కు తిరిగి వెళ్లండి",
      noData: "ప్రస్తుతం వివరాలు అందుబాటులో లేవు.",
      doctorText: "మీ ఆరోగ్య అవసరాలకు సరైన డాక్టర్‌ను కనుగొనండి.",
      appointmentText: "మీ డాక్టర్ అపాయింట్‌మెంట్లను నిర్వహించండి.",
      prescriptionText: "మీ మందులు మరియు వాటి వివరాలను చూడండి.",
      reportText: "మీ ఆరోగ్య రిపోర్టులను ఒకేచోట చూడండి.",
      profileText: "మీ వ్యక్తిగత వివరాలను చూడండి, మార్చండి."
    },
    hi: {
      dashboard: "डैशबोर्ड",
      find: "डॉक्टर खोजें",
      book: "अपॉइंटमेंट बुक करें",
      appointments: "मेरी अपॉइंटमेंट",
      prescriptions: "मेरी दवाइयाँ",
      reports: "मेडिकल रिपोर्ट",
      profile: "मेरी प्रोफ़ाइल",
      help: "सहायता",
      welcome: "स्वागत है",
      subtitle: "आपका स्वास्थ्य महत्वपूर्ण है। अपनी स्वास्थ्य सेवाओं को एक जगह प्रबंधित करें।",
      overview: "आपकी स्वास्थ्य जानकारी",
      upcoming: "अपॉइंटमेंट",
      medicines: "प्रिस्क्रिप्शन",
      reportsCount: "मेडिकल रिपोर्ट",
      explore: "देखें",
      quick: "त्वरित सेवाएँ",
      bookNow: "अपॉइंटमेंट बुक करें",
      findNow: "डॉक्टर देखें",
      view: "अपॉइंटमेंट देखें",
      logout: "लॉग आउट",
      language: "भाषा",
      support: "मदद चाहिए?",
      supportText: "हम आपकी सहायता के लिए यहाँ हैं।",
      coming: "यह सेक्शन जल्द ही आपके स्वास्थ्य रिकॉर्ड से जुड़ेगा।",
      back: "डैशबोर्ड पर वापस जाएँ",
      noData: "अभी कोई जानकारी उपलब्ध नहीं है।",
      doctorText: "अपनी स्वास्थ्य आवश्यकताओं के लिए सही डॉक्टर खोजें।",
      appointmentText: "अपनी डॉक्टर अपॉइंटमेंट प्रबंधित करें।",
      prescriptionText: "अपनी दवाइयों और निर्देशों को देखें।",
      reportText: "अपनी स्वास्थ्य रिपोर्ट एक जगह देखें।",
      profileText: "अपनी व्यक्तिगत जानकारी देखें और अपडेट करें।"
    }
  };

  const t = translations[language];

  const menuItems = [
    ["Dashboard", t.dashboard, "▦"],
    ["Find a Doctor", t.find, "⚕"],
    ["Book Appointment", t.book, "＋"],
    ["My Appointments", t.appointments, "▣"],
    ["My Prescriptions", t.prescriptions, "℞"],
    ["Medical Reports", t.reports, "▤"],
    ["My Profile", t.profile, "♙"]
  ];

  const cards = [
    [t.find, t.doctorText, "⚕", "#eeeaff", "Find a Doctor"],
    [t.book, t.appointmentText, "＋", "#e5f8ef", "Book Appointment"],
    [t.appointments, t.appointmentText, "▣", "#fff1df", "My Appointments"],
    [t.prescriptions, t.prescriptionText, "℞", "#e8f1ff", "My Prescriptions"],
    [t.reports, t.reportText, "▤", "#ffeaf0", "Medical Reports"],
    [t.profile, t.profileText, "♙", "#f2eaff", "My Profile"]
  ];

  const pageDescriptions = {
    "Find a Doctor": t.doctorText,
    "Book Appointment": t.appointmentText,
    "My Appointments": t.appointmentText,
    "My Prescriptions": t.prescriptionText,
    "Medical Reports": t.reportText,
    "My Profile": t.profileText
  };


const doctors = [
  {
    id: 1,
    name: "Dr. Ananya Reddy",
    specialization: "Cardiologist",
    experience: "12 years",
    fee: 500,
    rating: "4.9"
  },
  {
    id: 2,
    name: "Dr. Rahul Sharma",
    specialization: "Dermatologist",
    experience: "8 years",
    fee: 400,
    rating: "4.8"
  },
  {
    id: 3,
    name: "Dr. Priya Nair",
    specialization: "Gynecologist",
    experience: "10 years",
    fee: 450,
    rating: "4.9"
  },
  {
    id: 4,
    name: "Dr. Arjun Kumar",
    specialization: "Neurologist",
    experience: "15 years",
    fee: 600,
    rating: "4.7"
  },
  {
    id: 5,
    name: "Dr. Sneha Patel",
    specialization: "General Physician",
    experience: "7 years",
    fee: 300,
    rating: "4.8"
  }
];


  return (
    <div className="dashboard patient-dashboard">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <span>Care<span className="brand-highlight">Connect</span></span>
        </div>

        <p className="nav-heading">PATIENT MENU</p>

        {menuItems.map(([key, label, icon]) => (
          <button
            key={key}
            className={`nav-link ${activeMenu === key ? "selected" : ""}`}
            onClick={() => setActiveMenu(key)}
          >
            <span>{icon}</span>
            {label}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="help-box">
            <div className="help-icon">?</div>
            <strong>{t.support}</strong>
            <p>{t.supportText}</p>
            <button onClick={() => setActiveMenu("Help Center")}>
              {t.help} →
            </button>
          </div>

          <div className="user-profile">
            <div className="avatar">
              {userName ? userName.substring(0, 2).toUpperCase() : "PT"}
            </div>
            <div>
              <strong>{userName}</strong>
              <small>Patient</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>
              {activeMenu === "Dashboard"
                ? t.dashboard
                : menuItems.find(item => item[0] === activeMenu)?.[1] || t.help}
            </h1>
            <p>CareConnect · Your personal healthcare portal</p>
          </div>

          <div className="patient-header-actions">
            <label className="language-label">
              {t.language}
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="en">English</option>
                <option value="te">తెలుగు</option>
                <option value="hi">हिंदी</option>
              </select>
            </label>

            <div className="top-avatar">
              {userName ? userName.substring(0, 2).toUpperCase() : "PT"}
            </div>

            <button
              className="patient-logout"
              onClick={() => {
                setIsLoggedIn(false);
                setAuthPage("welcome");
              }}
            >
              {t.logout}
            </button>
          </div>
        </header>

        {activeMenu === "Dashboard" && (
          <>
            <section className="patient-welcome-banner">
              <div>
                <span className="patient-welcome-tag">CARECONNECT HEALTH PORTAL</span>
                <h2>{t.welcome}, {userName} 👋</h2>
                <p>{t.subtitle}</p>
                <button onClick={() => setActiveMenu("Find a Doctor")}>
                  {t.findNow} →
                </button>
              </div>
              <div className="patient-banner-icon">✚</div>
            </section>

            <h2 className="patient-section-heading">{t.overview}</h2>

            <section className="patient-stats-grid">
              <div className="patient-stat-card">
                <span className="patient-stat-icon">▣</span>
                <p>{t.upcoming}</p>
                <h2>--</h2>
                <small>{t.noData}</small>
              </div>

              <div className="patient-stat-card">
                <span className="patient-stat-icon">℞</span>
                <p>{t.medicines}</p>
                <h2>--</h2>
                <small>{t.noData}</small>
              </div>

              <div className="patient-stat-card">
                <span className="patient-stat-icon">▤</span>
                <p>{t.reportsCount}</p>
                <h2>--</h2>
                <small>{t.noData}</small>
              </div>
            </section>

            <div className="patient-section-title-row">
              <h2 className="patient-section-heading">{t.quick}</h2>
            </div>

            <section className="patient-feature-grid">
              {cards.map(([title, description, icon, color, menu]) => (
                <button
                  className="patient-feature-card"
                  key={menu}
                  onClick={() => setActiveMenu(menu)}
                >
                  <div
                    className="patient-feature-icon"
                    style={{ background: color }}
                  >
                    {icon}
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="patient-card-link">
                    {t.explore} →
                  </span>
                </button>
              ))}
            </section>
          </>
        )}

        {activeMenu !== "Dashboard" && (
          <section className="content-card patient-detail-card">
            <div className="patient-detail-icon">✚</div>
            <h2>
              {menuItems.find(item => item[0] === activeMenu)?.[1] || t.help}
            </h2>
            <p>
              {pageDescriptions[activeMenu] || t.supportText}
            </p>

            {activeMenu === "My Profile" && (
              <div className="patient-profile-details">
                <p><strong>Name:</strong> {userName}</p>
                <p><strong>Email:</strong> {email}</p>
                <p><strong>Account:</strong> Patient</p>
              </div>
            )}


{activeMenu === "My Appointments" && (
  <div className="my-appointments">
    <h2>My Appointments 📅</h2>

    {appointments.filter(
      (appointment) => appointment.patientName === userName
    ).length === 0 ? (
      <p>No appointments booked yet.</p>
    ) : (
      appointments
        .filter((appointment) => appointment.patientName === userName)
        .map((appointment) => (
          <div className="appointment-card" key={appointment.id}>
            <h3>Dr. {appointment.doctorName}</h3>
            <p>📅 Date: {appointment.date}</p>
            <p>🕒 Time: {appointment.time}</p>
            <p>🎫 Token: #{appointment.token}</p>
            <p>⏳ Estimated Waiting: {appointment.waitingTime} minutes</p>
            <span className="appointment-status">
              {appointment.status}
            </span>
            <p>Payment: {appointment.paymentStatus}</p>
          </div>
        ))
    )}
  </div>
)}


            {activeMenu !== "My Profile" &&
 activeMenu !== "Find a Doctor" &&
 activeMenu !== "Book Appointment" && (
              <div className="patient-empty-state">
                <span>📋</span>
                <p>{t.coming}</p>
                <small>{t.noData}</small>
              </div>
            )}

           
{activeMenu === "Find a Doctor" && (
  <div className="doctors-grid">
    {doctors.map((doctor) => (
      <div className="doctor-card" key={doctor.id}>
        <div className="doctor-avatar">👨‍⚕️</div>

        <h3>{doctor.name}</h3>
        <p className="doctor-specialization">
          {doctor.specialization}
        </p>

        <p>⭐ {doctor.rating} Rating</p>
        <p>Experience: {doctor.experience}</p>
        <h3>₹{doctor.fee} <small>Consultation Fee</small></h3>

        <button
          className="patient-primary-button"
          onClick={() => {
            setSelectedDoctor(doctor.name);
            setActiveMenu("Book Appointment");
          }}
        >
          Book Appointment →
        </button>
      </div>
    ))}
  </div>
)}


{activeMenu === "Book Appointment" && (
  <div className="booking-card">
    <h2>Book Your Appointment 📅</h2>
    <p>Choose your doctor and preferred appointment time.</p>

    <label>Select Doctor</label>
    <select
      value={selectedDoctor}
      onChange={(e) => setSelectedDoctor(e.target.value)}
    >
      <option value="">Choose a doctor</option>
      {doctors.map((doctor) => (
        <option key={doctor.id} value={doctor.name}>
          {doctor.name} - {doctor.specialization}
        </option>
      ))}
    </select>

    <label>Appointment Date</label>
    <input
      type="date"
      min={new Date().toISOString().split("T")[0]}
      value={selectedDate}
      onChange={(e) => setSelectedDate(e.target.value)}
    />

    <label>Appointment Time</label>
    <select
      value={selectedTime}
      onChange={(e) => setSelectedTime(e.target.value)}
    >
      <option value="">Choose time</option>
      <option value="10:00 AM">10:00 AM</option>
      <option value="11:00 AM">11:00 AM</option>
      <option value="12:00 PM">12:00 PM</option>
      <option value="02:00 PM">02:00 PM</option>
      <option value="03:00 PM">03:00 PM</option>
      <option value="04:00 PM">04:00 PM</option>
    </select>

    <button
      className="patient-primary-button"
      onClick={() => {
        if (!selectedDoctor || !selectedDate || !selectedTime) {
          alert("Please select doctor, date and time.");
          return;
        }
        setShowPayment(true);
      }}
    >
      Continue to Payment →
    </button>

    
{showPayment && (
  <div className="demo-payment-box">
    <h3>Scan & Pay 📱</h3>
    <p>Scan this QR code using your UPI app</p>

    <div className="demo-qr">
      <div className="qr-pattern">▦</div>
      <strong>CARECONNECT</strong>
      <small>DEMO PAYMENT</small>
    </div>

    <h2>₹500</h2>
    <p>Doctor: {selectedDoctor}</p>
    <p>Date: {selectedDate}</p>
    <p>Time: {selectedTime}</p>

    <button
      className="patient-primary-button"
      onClick={saveAppointment}
    >
      Payment Done - Confirm Appointment
    </button>

    <button
      className="patient-back-button"
      onClick={() => setShowPayment(false)}
    >
      Cancel
    </button>

    <small>
      Demo QR only. No actual payment is processed.
    </small>
  </div>
)}

  </div>
)}


            <button
              className="patient-back-button"
              onClick={() => setActiveMenu("Dashboard")}
            >
              ← {t.back}
            </button>
          </section>
        )}

      </main>
    </div>
  );
}




  return (
    <div className="dashboard">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">Q</div>
          <span>Queue<span className="brand-highlight">Sense</span></span>
        </div>

        <p className="nav-heading">WORKSPACE</p>

        {[
          ["Dashboard", "▦"],
          ["Analytics", "◫"],
          ["Live Queues", "◷"],
          ["Customers", "♙"]
        ].map(([name, icon]) => (
          <button
            key={name}
            className={`nav-link ${activeMenu === name ? "selected" : ""}`}
            onClick={() => setActiveMenu(name)}
          >
            <span>{icon}</span>{name}
          </button>
        ))}

        <p className="nav-heading general-heading">PREFERENCES</p>

        <button className="nav-link" onClick={() => setActiveMenu("Settings")}>
          <span>⚙</span>Settings
        </button>

        <div className="sidebar-bottom">
          <div className="help-box">
            <div className="help-icon">?</div>
            <strong>Need help?</strong>
            <p>Contact our support team.</p>
            <button onClick={() => setActiveMenu("Help Center")}>Get support →</button>
          </div>
          <div className="user-profile">
            <div className="avatar">{userName ? userName.substring(0, 2).toUpperCase() : "DR"}</div>
            <div>
              <strong>{userName}</strong>
              <small>{userRole}</small>
            </div>
            <span>⋯</span>
          </div>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>{activeMenu}</h1>
            <p>Monitor and manage your queue operations.</p>
          </div>

          <div className="topbar-actions">
            <span className="notification">♧</span>
            <div className="top-avatar">
              {userName ? userName.substring(0, 2).toUpperCase() : "DR"}
            </div>
          </div>
        </header>

        
{activeMenu === "Dashboard" && (
  <>
    <section className="welcome-row">
      <div>
        <h2>Good morning, Admin 👋</h2>
        <p>Here's what's happening with your queues today.</p>
      </div>
      <span className="live-indicator">
        <span></span> Live overview
      </span>
    </section>

    <section className="stats-grid">
      {stats.map((stat) => (
        <div className="stat-card" key={stat.title}>
          <div className="stat-heading">
            <span>{stat.title}</span>
            <div className={`stat-icon ${stat.color}`}>
              {stat.icon === "people" ? "♙" :
               stat.icon === "clock" ? "◷" :
               stat.icon === "queue" ? "▤" : "↗"}
            </div>
          </div>
          <h2>{stat.value}</h2>
          <p>
            <span className="positive">{stat.change}</span>
            {" "}compared to last month
          </p>
        </div>
      ))}
    </section>

    <section className="charts-grid">
      <div className="content-card performance-card">
        <div className="card-header">
          <div>
            <h3>Queue Performance</h3>
            <p>Visitor activity over time</p>
          </div>

          <select value={period} onChange={(e) => setPeriod(e.target.value)}>
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
        </div>

        <div className="chart">
          <div className="chart-y-labels">
            <span>100</span>
            <span>75</span>
            <span>50</span>
            <span>25</span>
            <span>0</span>
          </div>

          <div className="chart-visual">
            {[0, 1, 2, 3, 4].map((line) => (
              <div className="chart-gridline" key={line}></div>
            ))}

            <svg viewBox="0 0 400 190" preserveAspectRatio="none">
              <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7779e8" stopOpacity=".24" />
                  <stop offset="100%" stopColor="#7779e8" stopOpacity="0" />
                </linearGradient>
              </defs>

              <polygon
                points={`30,190 ${points} 370,190`}
                fill="url(#areaGradient)"
              />

              <polyline
                points={points}
                fill="none"
                stroke="#7779e8"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {chartData[period].values.map((value, index) => (
                <circle
                  key={index}
                  cx={30 + index * (340 / (chartData[period].values.length - 1))}
                  cy={175 - value * 1.5}
                  r="4"
                  fill="#7779e8"
                  stroke="white"
                  strokeWidth="2"
                />
              ))}
            </svg>

            <div className="chart-x-labels">
              {chartData[period].labels.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="content-card distribution-card">
        <div className="card-header">
          <div>
            <h3>Queue Distribution</h3>
            <p>Current queue status</p>
          </div>
        </div>

        <div className="donut-wrapper">
          <div className="donut">
            <div className="donut-center">
              <strong>248</strong>
              <span>Total</span>
            </div>
          </div>
        </div>

        <div className="legend">
          <div>
            <span className="dot purple-dot"></span>
            Completed <strong>55%</strong>
          </div>
          <div>
            <span className="dot green-dot"></span>
            Waiting <strong>30%</strong>
          </div>
          <div>
            <span className="dot orange-dot"></span>
            In service <strong>15%</strong>
          </div>
        </div>
      </div>
    </section>

    <section className="content-card table-card">
      <div className="card-header">
        <div>
          <h3>Recent Queue Activity</h3>
          <p>Latest queue updates across branches</p>
        </div>

        <button className="view-button" onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show less ↑" : "View all →"}
        </button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>QUEUE ID</th>
              <th>BRANCH</th>
              <th>TIME</th>
              <th>WAIT TIME</th>
              <th>STATUS</th>
            </tr>
          </thead>

          <tbody>
            {transactions.slice(0, showAll ? 6 : 4).map((item) => (
              <tr key={item[0]}>
                <td className="queue-id">{item[0]}</td>
                <td>{item[1]}</td>
                <td>{item[2]}</td>
                <td>{item[3]}</td>
                <td>
                  <span className={`status ${item[4].toLowerCase()}`}>
                    {item[4]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  </>
)}

{activeMenu === "Analytics" && (
  <>
    <section className="welcome-row">
      <div>
        <h2>Analytics & Reports</h2>
        <p>Understand queue performance and service efficiency.</p>
      </div>
    </section>

    <section className="stats-grid">
      {stats.map((stat) => (
        <div className="stat-card" key={stat.title}>
          <div className="stat-heading">{stat.title}</div>
          <h2>{stat.value}</h2>
          <p><span className="positive">{stat.change}</span> compared to last month</p>
        </div>
      ))}
    </section>

    <section className="content-card">
      <div className="card-header">
        <div>
          <h3>Visitor Performance Report</h3>
          <p>Analyse visitor activity over different periods.</p>
        </div>
        <select value={period} onChange={(e) => setPeriod(e.target.value)}>
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
        </select>
      </div>

      <div className="chart">
        <div className="chart-y-labels">
          <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
        </div>
        <div className="chart-visual">
          {[0, 1, 2, 3, 4].map(line => (
            <div className="chart-gridline" key={line}></div>
          ))}
          <svg viewBox="0 0 400 190" preserveAspectRatio="none">
            <polyline
              points={points}
              fill="none"
              stroke="#7779e8"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <div className="chart-x-labels">
            {chartData[period].labels.map(label => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  </>
)}

{activeMenu === "Live Queues" && (
  <>
            <section className="welcome-row">
              <div>
                <h2>Live Queue Management</h2>
                <p>Monitor current queues and customer waiting times.</p>
              </div>
              <span className="live-indicator"><span></span> Live monitoring</span>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-heading">Active Queues</div>
                <h2>24</h2>
                <p>Currently running</p>
              </div>
              <div className="stat-card">
                <div className="stat-heading">Waiting Customers</div>
                <h2>74</h2>
                <p>Across all branches</p>
              </div>
              <div className="stat-card">
                <div className="stat-heading">In Service</div>
                <h2>18</h2>
                <p>Currently being served</p>
              </div>
              <div className="stat-card">
                <div className="stat-heading">Average Wait</div>
                <h2>12 min</h2>
                <p>Current average</p>
              </div>
            </section>

            <section className="content-card table-card">
              <div className="card-header">
                <div>
                  <h3>Current Queue Status</h3>
                  <p>Queue information across branches</p>
                </div>
              </div>

              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>QUEUE ID</th>
                      <th>BRANCH</th>
                      <th>TIME</th>
                      <th>WAIT TIME</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map(item => (
                      <tr key={item[0]}>
                        <td className="queue-id">{item[0]}</td>
                        <td>{item[1]}</td>
                        <td>{item[2]}</td>
                        <td>{item[3]}</td>
                        <td>
                          <span className={`status ${item[4].toLowerCase()}`}>
                            {item[4]}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {activeMenu === "Customers" && (
          <>
            <section className="welcome-row">
              <div>
                <h2>Customer Management</h2>
                <p>View customer queue records and service details.</p>
              </div>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-heading">Total Customers</div>
                <h2>12,480</h2>
                <p>Registered visitors</p>
              </div>
              <div className="stat-card">
                <div className="stat-heading">Waiting Customers</div>
                <h2>74</h2>
                <p>Currently waiting</p>
              </div>
              <div className="stat-card">
                <div className="stat-heading">Served Today</div>
                <h2>186</h2>
                <p>Successfully served</p>
              </div>
              <div className="stat-card">
                <div className="stat-heading">Average Wait</div>
                <h2>12 min</h2>
                <p>Today's average</p>
              </div>
            </section>

            <section className="content-card table-card">
              <div className="card-header">
                <div>
                  <h3>Customer Queue Records</h3>
                  <p>Customer activity and service status</p>
                </div>
              </div>

              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>CUSTOMER / TOKEN</th>
                      <th>BRANCH</th>
                      <th>ARRIVAL TIME</th>
                      <th>WAIT TIME</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((item, index) => (
                      <tr key={item[0]}>
                        <td className="queue-id">Customer {index + 1} ({item[0]})</td>
                        <td>{item[1]}</td>
                        <td>{item[2]}</td>
                        <td>{item[3]}</td>
                        <td>
                          <span className={`status ${item[4].toLowerCase()}`}>
                            {item[4]}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {activeMenu === "Settings" && (
          <section className="content-card">
            <h3>General Settings</h3>
            <p>Manage your QueueSense dashboard preferences.</p>
            <div style={{ marginTop: "25px" }}>
              <p><strong>Application:</strong> QueueSense</p>
              <p style={{ marginTop: "15px" }}><strong>Account:</strong> Administrator</p>
              <p style={{ marginTop: "15px" }}><strong>Theme:</strong> Light Mode</p>
            </div>
          </section>
        )}

        {activeMenu === "Help Center" && (
          <section className="content-card">
            <h3>Help Center</h3>
            <p>Welcome to QueueSense support.</p>
            <p style={{ marginTop: "20px" }}>
              Contact your system administrator for assistance.
            </p>
          </section>
        )}



        <footer className="footer">
          <span>© 2026 QueueSense. All rights reserved.</span>
          <span>Smart queue management system</span>
        </footer>

      </main>
    </div>
  );
}

const authButton = {
  width: "100%",
  padding: "13px",
  marginTop: "15px",
  border: "none",
  borderRadius: "8px",
  background: "#6558d3",
  color: "white",
  fontSize: "15px",
  cursor: "pointer"
};

const authInput = {
  width: "100%",
  padding: "13px",
  marginTop: "15px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  boxSizing: "border-box"
};

const linkButton = {
  border: "none",
  background: "none",
  color: "#6558d3",
  cursor: "pointer",
  marginLeft: "5px"
};

export default App;
