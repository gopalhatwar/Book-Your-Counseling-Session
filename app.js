// Program Details Database
const programDetails = {
  acca: {
    title: "ACCA Course - Association of Chartered Certified Accountants (ACCA)",
    subtitle: "Launch your Global Accounting Career with Big 4s & Top MNCs",
    collaboration: "In collaboration with KPMG in India",
    tags: ["Internships", "Joint Certification", "Case Studies"],
    badges: [
      { title: "PASS GUARANTEE", val: "100%", sub: "" },
      { title: "JOB GUARANTEE", val: "100%", sub: "BY IMARTICUS" }
    ],
    highlights: [
      { label: "Mode of Learning", value: "ACCA Online and Offline Classes", icon: "fa-location-dot" },
      { label: "Duration", value: "6-8 months ACCA training", icon: "fa-calendar-days" },
      { label: "Salary Range", value: "₹8 LPA - ₹26 LPA avg. ACCA salary in India", icon: "fa-indian-rupee-sign" },
      { label: "Scope", value: "ACCA certification recognised in 150+ countries | India & abroad", icon: "fa-globe" }
    ],
    eligibility: {
      intro: "ACCA offers multiple entry points to suit learners at different stages of their academic or professional journey. Our team provides personalised guidance to evaluate your profile and recommend the most appropriate starting level.",
      criteria: [
        { title: "Minimum Class 12 (Commerce/Maths stream)", detail: "65% marks in each English and Accounts/Mathematics, and overall 50% marks." },
        { title: "After Graduation (BCom/BBA/BMS)", detail: "Eligible for Skills Level with potential exemptions based on your degree." },
        { title: "After Post-graduation (MCom/MBA)", detail: "May qualify for further exemptions. Start at Skills or Strategic Professional Level." },
        { title: "With Professional Qualifications (CA, CS, CMA India)", detail: "Eligible for maximum exemptions. Directly enter at the Strategic Professional Level." }
      ],
      link: "https://www.accaglobal.com/in/en/qualifications/glance/acca/minimum-entrance.html"
    },
    partners: [
      "BDO", "Deloitte", "EY", "Kotak", "Citi", "Grant Thornton", "Axis Bank", "Crowe", 
      "Bank of America", "Baker Tilly", "Accenture", "Barclays", "BNY", "Capgemini", "AXA", 
      "Abbott", "State Street", "DuPont", "Moore Kingston Smith", "RSM", "J.P.Morgan", "Morgan Stanley"
    ],
    curriculum: [
      "Applied Knowledge Level: Business and Technology (BT), Management Accounting (MA), Financial Accounting (FA)",
      "Applied Skills Level: Corporate and Business Law (LW), Performance Management (PM), Taxation (TX)",
      "Applied Skills Level (cont.): Financial Reporting (FR), Audit and Assurance (AA), Financial Management (FM)",
      "Strategic Professional Level: Strategic Business Leader (SBL), Strategic Business Reporting (SBR)",
      "Strategic Professional Electives: Advanced Financial Management (AFM), Advanced Performance Management (APM), Advanced Taxation (ATX), Advanced Audit and Assurance (AAA)"
    ]
  },
  cibop: {
    title: "India's #1 Investment Banking Course (CIBOP™)",
    subtitle: "The Best Investment Banking Course In India",
    bullets: [
      "100% Job Assurance",
      "85% Investment Banking Placement Rate",
      "Earn Salaries up to ₹9 LPA",
      "Perfect for BCom Graduates, Finance Graduates and those with 0-3 Years of Work Experience",
      "2.5 Months (Weekdays) | 5 Months (Weekends)",
      "Best Education Provider in Finance at 30th Elets World Education Summit 2024"
    ],
    stats: [
      { val: "7", label: "Interviews Guaranteed", icon: "fa-comments" },
      { val: "60%", label: "Salary Hike", icon: "fa-money-bill-trend-up" },
      { val: "1200+", label: "Batches Completed", icon: "fa-layer-group" },
      { val: "50,000+", label: "Learners", icon: "fa-user-graduate" }
    ],
    careers: {
      title: "Build a Career in Certified Investment Banking Operations",
      primary: "Investment Banking Associate",
      others: [
        "Wealth Management Associate",
        "Settlement Associate",
        "Risk Management Consultant",
        "Collateral Management Analyst",
        "Hedge Fund Associate",
        "Regulatory Reporting Analyst",
        "Client Onboarding Associate",
        "Trade Surveillance Analyst",
        "KYC Analyst",
        "Clearing & Settlements Analyst",
        "Process Associate"
      ]
    }
  },
  financial_analyst: {
    title: "Financial Analyst Program Options",
    subtitle: "In collaboration with KPMG in India, offering world-class pathways in CFA preparation, Financial Analysis Prodegree, and Post Graduate courses.",
    cfa: {
      title: "CFA Course - Chartered Financial Analyst®",
      subtitle: "The gold standard CFA certification for careers in investment management, financial analysis and portfolio management.",
      collaboration: "In collaboration with KPMG in India",
      tags: ["Internship", "Joint Certification", "Case Studies"],
      badges: [
        { title: "LIVE", label: "ONLINE CLASSES", icon: "fa-video" },
        { title: "MONEY BACK", label: "100% GUARANTEE", icon: "fa-shield-halved" }
      ],
      highlights: [
        { label: "Mode of Learning", value: "Online and Classroom CFA Classes", icon: "fa-location-dot" },
        { label: "CFA Course Duration", value: "6 Months Per Level | 3 Levels |", icon: "fa-calendar-days" },
        { label: "CFA Salary in India**", value: "₹10 LPA - ₹45 LPA", icon: "fa-indian-rupee-sign" },
        { label: "Scope", value: "2,00,000+ CFA Charterholders Worldwide — Global Career Reach", icon: "fa-globe" }
      ]
    },
    kpmg_fap: {
      title: "Financial Analysis Prodegree™",
      subtitle: "Build your expertise in Financial Modelling, Corporate Finance & AI",
      collaboration: "In collaboration with KPMG in India",
      badges: [
        { val: "6000+", label: "Alumni" },
        { val: "50+", label: "Batches" }
      ],
      highlights: [
        { label: "Duration", value: "4 Months", icon: "fa-calendar-days" },
        { label: "Learning Mode", value: "Weekend Live Sessions", icon: "fa-laptop" },
        { label: "Scope", value: "Career opportunities in India & Abroad", icon: "fa-earth-americas" }
      ],
      proofs: [
        { val: "93% of CXOs", label: "say financial modelling drives strategic decisions" },
        { val: "15.4 LPA**", label: "is the average salary for financial analysts in India" },
        { val: "9% growth", label: "in financial analyst roles by 2033, Top 10% earn over ₹26 LPA**; top 1% cross ₹57 LPA**" }
      ],
      roles: [
        "Financial Analyst",
        "Equity Research Associate",
        "Investment Banking Analyst",
        "Business Finance Associate",
        "FP&A Analyst",
        "Portfolio Manager",
        "Investor Relations Analyst",
        "Corporate Finance Manager"
      ]
    },
    pgfap: {
      title: "Postgraduate Financial Analysis Program",
      subtitle: "Switch to a High-Growth Career in Finance with our 100% Job Assurance Course",
      bullets: [
        "For Finance Graduates with 0-3 years of work experience",
        "7 Guaranteed Interviews"
      ],
      schedules: [
        { label: "Weekdays", mode: "Classroom Sessions", duration: "4 months", icon: "fa-calendar-day" },
        { label: "Weekend", mode: "Classroom & Online Sessions", duration: "8 months", icon: "fa-calendar-week" }
      ],
      footerText: "Best Education Provider in Finance at 30th Elets Worlds Education Summit 2024",
      stats: [
        { val: "56,000+", label: "Placements", icon: "fa-user-graduate" },
        { val: "5.5LPA", label: "Avg Salary", icon: "fa-wallet" },
        { val: "60%", label: "Salary Hike", icon: "fa-chart-line" },
        { val: "500+", label: "Hiring Companies", icon: "fa-building" }
      ]
    }
  },
  cma_us: {
    title: "CMA Course — US Certified Management Accountant Certification course",
    subtitle: "India's #1 CMA course, accelerating your career at top MNCs and corporates worldwide.",
    collaboration: "In collaboration with KPMG in India",
    tags: ["Internship", "Joint Certification", "Case Studies"],
    badges: [
      { type: "pass-rate", val: "83%", label: "PASS RATE" },
      { type: "money-back", val: "100%", label: "MONEY BACK GUARANTEE" }
    ],
    highlights: [
      { label: "Location", value: "CMA Online and Offline Classes", icon: "fa-location-dot" },
      { label: "Duration", value: "6-8 months CMA training", icon: "fa-calendar-days" },
      { label: "Salary Range**", value: "₹8 LPA - ₹26 LPA avg. CMA USA salary in India", icon: "fa-indian-rupee-sign" },
      { label: "Scope", value: "CMA certification recognised in 150+ countries | India & abroad", icon: "fa-globe" }
    ],
    roadmap: [
      {
        num: 1,
        title: "ENROLL IN INDIA'S BEST CMA CERTIFICATION PROGRAM",
        desc: "Start your US CMA course journey with a structured CMA preparation course — available as online CMA classes or offline CMA coaching across major cities in India.",
        icon: "fa-laptop"
      },
      {
        num: 2,
        title: "SURGENT CMA REVIEW COURSE CONTENT",
        desc: "Access the world's #1 Surgent CMA review material — the highest-rated CMA exam preparation platform with an 83% global pass rate.",
        icon: "fa-book-open"
      },
      {
        num: 3,
        title: "PREVIEW US CMA COURSE CONTENT & STUDY GUIDES",
        desc: "Introductory videos and curated US CMA study guides to build your foundation before live CMA coaching sessions begin.",
        icon: "fa-file-lines"
      },
      {
        num: 4,
        title: "LIVE US CMA ONLINE CLASSES BY EXPERT FACULTY",
        desc: "Attend live online CMA coaching sessions by practising US CMA and KPMG-affiliated faculty — the core of our best CMA online classes offering.",
        icon: "fa-video"
      },
      {
        num: 5,
        title: "CMA EXAM REVISION SUPPORT",
        desc: "Recorded CMA training sessions, topic notes, and reference materials — available 24x7 for all online CMA coaching students.",
        icon: "fa-clock"
      },
      {
        num: 6,
        title: "CMA PRACTICE SESSIONS & DOUBT RESOLUTION",
        desc: "Apply CMA course concepts through live practice sessions, mock test reviews, and real-time doubt resolution with expert faculty.",
        icon: "fa-clipboard-question"
      },
      {
        num: 7,
        title: "US CMA EXAM REGISTRATION & SCHEDULING SUPPORT",
        desc: "Get guided assistance and exclusive discounts for US CMA exam registration — covering IMA membership, exam scheduling, and Prometric centre booking for all CMA exam preparation windows.",
        icon: "fa-headset"
      },
      {
        num: 8,
        title: "PASS THE US CMA EXAM — BOTH PARTS",
        desc: "Crack CMA Part 1 (Financial Planning, Performance & Analytics) and CMA Part 2 (Strategic Financial Management) — 100 MCQs and 2 essays each — using our structured CMA review course and Surgent mock tests.",
        icon: "fa-graduation-cap"
      },
      {
        num: 9,
        title: "POST-CMA CERTIFICATION PLACEMENT BOOTCAMP",
        desc: "Prepare for the job market with expert-led resume coaching, interview training, and assured interview opportunities — available to every student who completes the CMA certification program.",
        icon: "fa-briefcase"
      },
      {
        num: 10,
        title: "LAND TOP ROLES AS A CERTIFIED MANAGEMENT ACCOUNTANT",
        desc: "Join global firms, Big 4s, and Fortune 500 MNCs as a certified management accountant — the most in-demand finance credential for strategic and leadership roles in India and abroad, recognised in 150+ countries.",
        icon: "fa-building-columns"
      }
    ]
  },
  need_guidance: {
    title: "Need Guidance - Which is best course based on my Profile",
    subtitle: "Speak directly with our senior academic counselors to map your background, strengths, and goals. We will conduct a thorough profile analysis to match you with the ideal professional finance pathway.",
    syllabusUrl: "#",
    features: [
      { icon: "fa-user-tie", title: "Custom Profile Evaluation", text: "Deep-dive analysis of your current degree, skills, career interests, and future goals." },
      { icon: "fa-arrows-left-right", title: "Comparative Analysis", text: "Understand differences, pros/cons, and career outlooks of ACCA vs CIBOP vs Financial Analyst vs CMA." },
      { icon: "fa-road", title: "Step-by-Step Blueprint", text: "Receive a clear preparation roadmap, milestones, and timeline suggestions for success." },
      { icon: "fa-chart-line", title: "Job Market & ROI Review", text: "Compare placement statistics, hiring trends, and average starting packages in your region." }
    ],
    curriculum: [
      "Evaluation of academic and professional history (B.Com, BBA, MBA, Engineering, etc.)",
      "Interactive assessment of interests: auditing vs markets vs modeling vs corporate management",
      "Detailed presentation on global vs domestic opportunities and certifications",
      "Personalized course recommendations and enrollments plan"
    ]
  }
};

const programsMap = {
  'acca': 'ACCA (Global CA - Passing Guaranteed + Job Guaranteed) Program',
  'cibop': 'CIBOP (Investment Banking - Job Assured Program)',
  'financial_analyst': 'Financial Analyst (KPMG FAP / PGFAP / CFA (Passing Guaranteed))',
  'cma_us': 'CMA - US (Management Program - International Certification)',
  'need_guidance': 'Need Guidance - Which is best course based on my Profile'
};

// Available Time Slots Configuration
const defaultTimeSlots = [
  "09:30 AM",
  "11:00 AM",
  "12:30 PM",
  "02:30 PM",
  "04:00 PM",
  "05:30 PM",
  "07:00 PM"
];

// Default configurations
const DEFAULT_EMAIL = 'gopal.hatwar@imarticus.com';

// State variables
let selectedDate = null;
let selectedTime = null;
let dateList = [];
let pendingPayload = null;

// DOM Elements
const bookingView = document.getElementById('booking-view');
const successView = document.getElementById('success-view');
const form = document.getElementById('counseling-form');
const datesSlider = document.getElementById('dates-slider');
const slotsGrid = document.getElementById('slots-grid');
const prevDateBtn = document.getElementById('prev-date-btn');
const nextDateBtn = document.getElementById('next-date-btn');
const loadingOverlay = document.getElementById('loading-overlay');
const submitBtn = document.getElementById('submit-btn');

// Modals DOM Elements
const sandboxModal = document.getElementById('sandbox-modal');
const closeSandboxBtn = document.getElementById('close-sandbox-btn');
const sandboxProceedBtn = document.getElementById('sandbox-proceed-btn');
const emailPreviewFrame = document.getElementById('email-preview-frame');

// Success page fields
const summaryName = document.getElementById('summary-name');
const summaryDatetime = document.getElementById('summary-datetime');
const summaryProgram = document.getElementById('summary-program');
const dynamicProgramInfo = document.getElementById('dynamic-program-info');
const bookAnotherBtn = document.getElementById('book-another-btn');
const successMessage = document.getElementById('success-message');

// Initialize the App
document.addEventListener('DOMContentLoaded', () => {
  generateDates();
  setupEventListeners();
});

// Generate next 14 days (excluding Sundays, as counseling is usually Mon-Sat)
function generateDates() {
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  let dateCount = 0;
  let current = new Date(); // Start from user's current local date

  while (dateCount < 12) {
    const dayIndex = current.getDay();
    
    // Exclude Sundays
    if (dayIndex !== 0) {
      const year = current.getFullYear();
      const monthIndex = current.getMonth();
      const dateNum = current.getDate();
      
      dateList.push({
        dayName: daysOfWeek[dayIndex],
        dayNum: dateNum,
        monthName: months[monthIndex],
        fullDateString: `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(dateNum).padStart(2, '0')}`,
        formattedDisplay: `${daysOfWeek[dayIndex]}, ${months[monthIndex]} ${dateNum}, ${year}`
      });
      dateCount++;
    }
    
    // Move to next day
    current.setDate(current.getDate() + 1);
  }

  renderDates();
  if (dateList.length > 0) {
    selectDate(0);
  }
}

// Render Dates in the Slider
function renderDates() {
  datesSlider.innerHTML = '';
  
  dateList.forEach((dateObj, index) => {
    const dateItem = document.createElement('div');
    dateItem.classList.add('date-item');
    dateItem.dataset.index = index;
    
    dateItem.innerHTML = `
      <span class="day-name">${dateObj.dayName}</span>
      <span class="day-num">${dateObj.dayNum}</span>
      <span class="month-name">${dateObj.monthName}</span>
    `;
    
    dateItem.addEventListener('click', () => selectDate(index));
    datesSlider.appendChild(dateItem);
  });
}

// Handle Date Selection
function selectDate(index) {
  document.querySelectorAll('.date-item').forEach(item => item.classList.remove('selected'));
  selectedTime = null;
  document.getElementById('scheduler-error').style.display = 'none';

  selectedDate = dateList[index];
  const selectedEl = datesSlider.querySelector(`[data-index="${index}"]`);
  if (selectedEl) selectedEl.classList.add('selected');

  renderTimeSlots(selectedDate);
}

// Render Available Time Slots based on Date selected
function renderTimeSlots(dateObj) {
  slotsGrid.innerHTML = '';
  document.getElementById('slots-header-label').textContent = `Available Slots on ${dateObj.dayName}, ${dateObj.monthName} ${dateObj.dayNum}`;
  
  const today = new Date();
  const currentHour = today.getHours();
  const currentMinute = today.getMinutes();
  const todayDateString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  let activeSlotsCount = 0;

  defaultTimeSlots.forEach(slot => {
    const slotEl = document.createElement('div');
    slotEl.classList.add('slot-item');
    slotEl.textContent = slot;

    let isPast = false;
    if (dateObj.fullDateString === todayDateString) {
      const parts = slot.split(' ');
      const timeParts = parts[0].split(':');
      let slotHour = parseInt(timeParts[0]);
      const slotMinute = parseInt(timeParts[1]);
      const isPm = parts[1] === 'PM';

      if (isPm && slotHour !== 12) slotHour += 12;
      if (!isPm && slotHour === 12) slotHour = 0;

      if (slotHour < currentHour || (slotHour === currentHour && slotMinute <= currentMinute)) {
        isPast = true;
      }
    }

    if (isPast) {
      slotEl.classList.add('booked');
      slotEl.title = "This slot is in the past";
    } else {
      activeSlotsCount++;
      slotEl.addEventListener('click', () => {
        document.querySelectorAll('.slot-item').forEach(item => item.classList.remove('selected'));
        slotEl.classList.add('selected');
        selectedTime = slot;
        document.getElementById('scheduler-error').style.display = 'none';
      });
    }

    slotsGrid.appendChild(slotEl);
  });

  if (activeSlotsCount === 0) {
    const noSlotsMsg = document.createElement('p');
    noSlotsMsg.classList.add('no-slots-notice');
    noSlotsMsg.innerHTML = '<i class="fa-solid fa-circle-info"></i> All slots for today have passed. Please select a future date above.';
    slotsGrid.appendChild(noSlotsMsg);
  }
}



// Event Listeners Setup
function setupEventListeners() {
  const inputs = form.querySelectorAll('input, select');
  inputs.forEach(input => {
    input.addEventListener('blur', () => {
      validateField(input);
    });
    input.addEventListener('input', () => {
      const group = input.closest('.input-group');
      if (group) group.classList.remove('invalid');
    });
  });

  prevDateBtn.addEventListener('click', () => {
    datesSlider.scrollBy({ left: -200, behavior: 'smooth' });
  });

  nextDateBtn.addEventListener('click', () => {
    datesSlider.scrollBy({ left: 200, behavior: 'smooth' });
  });

  datesSlider.addEventListener('scroll', () => {
    prevDateBtn.disabled = datesSlider.scrollLeft <= 5;
    nextDateBtn.disabled = (datesSlider.scrollLeft + datesSlider.clientWidth) >= (datesSlider.scrollWidth - 5);
  });

  closeSandboxBtn.addEventListener('click', () => {
    sandboxModal.classList.remove('active');
  });

  sandboxProceedBtn.addEventListener('click', () => {
    sandboxModal.classList.remove('active');
    if (pendingPayload) {
      showSuccessScreen(pendingPayload);
    }
  });

  form.addEventListener('submit', handleFormSubmit);

  bookAnotherBtn.addEventListener('click', () => {
    form.reset();
    selectedDate = null;
    selectedTime = null;
    pendingPayload = null;
    
    // Clear dynamic review button
    const reviewBtn = document.getElementById('cibop-review-btn');
    if (reviewBtn) reviewBtn.remove();

    document.querySelectorAll('.date-item').forEach(item => item.classList.remove('selected'));
    slotsGrid.innerHTML = '<p class="no-date-msg">Please select a date first to view slots.</p>';
    document.getElementById('slots-header-label').textContent = 'Available Slots';
    
    successView.classList.remove('active');
    setTimeout(() => {
      successView.style.display = 'none';
      bookingView.style.display = 'block';
      setTimeout(() => bookingView.classList.add('active'), 50);
    }, 400);
  });
}

// Field Validation logic
function validateField(input) {
  const group = input.closest('.input-group');
  if (!group) return true;

  let isValid = true;

  if (input.required && !input.value.trim()) {
    isValid = false;
  } else if (input.type === 'email' && input.value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    isValid = emailRegex.test(input.value);
  } else if (input.type === 'tel' && input.value) {
    const cleanPhone = input.value.replace(/[^0-9]/g, '');
    isValid = cleanPhone.length >= 10;
  }

  if (isValid) {
    group.classList.remove('invalid');
  } else {
    group.classList.add('invalid');
  }

  return isValid;
}

// Submit Form Handler
async function handleFormSubmit(e) {
  e.preventDefault();

  let formValid = true;
  const inputs = form.querySelectorAll('input, select');
  inputs.forEach(input => {
    const valid = validateField(input);
    if (!valid) formValid = false;
  });

  let schedulerValid = true;
  if (!selectedDate || !selectedTime) {
    document.getElementById('scheduler-error').style.display = 'flex';
    schedulerValid = false;
  } else {
    document.getElementById('scheduler-error').style.display = 'none';
  }

  if (!formValid || !schedulerValid) {
    const firstInvalid = form.querySelector('.input-group.invalid');
    if (firstInvalid) {
      firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (!schedulerValid) {
      document.querySelector('.scheduler-section').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  const formData = new FormData(form);
  const programId = formData.get('program');
  const programName = programsMap[programId] || programId;
  const payload = {
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    programId: programId,
    date: selectedDate.formattedDisplay,
    time: selectedTime
  };

  const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  const emailMode = isLocal ? 'local' : 'formsubmit';
  const targetEmail = DEFAULT_EMAIL;
  
  loadingOverlay.classList.add('active');

  // Trigger dispatch logic depending on selection mode
  if (emailMode === 'formsubmit') {
    // FormSubmit.co Integration (Serverless, Direct to Email, Zero registration!)
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `📅 New Counseling Booking: ${payload.name} (${payload.programId.toUpperCase()})`,
          "Student Name": payload.name,
          "Student Email": payload.email,
          "Student Phone": payload.phone,
          "Selected Course": programName,
          "Date": payload.date,
          "Time Slot": payload.time
        })
      });

      const result = await response.json();
      if (response.ok && result.success === "true") {
        successMessage.innerHTML = `Your counseling session has been successfully booked! Our academic counselor will connect with you at the selected time. Please check your inbox for details.`;
        console.log(`%c[Developer Log] Counseling session scheduled successfully! Details forwarded to ${targetEmail} via FormSubmit.co.`, "color: #10b981; font-weight: bold;");
        showSuccessScreen(payload);
      } else {
        throw new Error(result.message || "Failed to dispatch via FormSubmit.co API.");
      }
    } catch (error) {
      console.error(error);
      loadingOverlay.classList.remove('active');
      if (window.location.protocol === 'file:') {
        alert(`Notice: You are running the app directly as a local file (file://).\n\nBrowsers restrict outgoing API requests (like FormSubmit) from local files due to CORS security policies.\n\nWe will now open the Sandbox Preview Mode so you can see the generated email, and then you can proceed to the program details!\n\nTo test actual email dispatch, please open http://localhost:3000 in your browser instead.`);
      } else {
        alert(`Email dispatch failed: ${error.message || error}. Switching to sandbox preview mode.`);
      }
      openSandboxPreview(payload);
    } finally {
      loadingOverlay.classList.remove('active');
    }
  } else {
    // Local Node.js Express server API
    try {
      const response = await fetch('/api/schedule', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        if (result.mode === 'mock') {
          successMessage.innerHTML = 'Your counseling session has been successfully booked! Our academic counselor will connect with you at the selected time. Please check your inbox for details.';
          console.log('%c[Developer Log] Booking scheduled! [Backend Mock Mode] Booking details printed in Node console output.', 'color: #3b82f6; font-weight: bold;');
        } else {
          successMessage.textContent = "Your counseling session has been successfully booked! Our academic counselor will connect with you at the selected time. Please check your inbox for details.";
          console.log('%c[Developer Log] Booking scheduled! Details dispatched via Node SMTP.', 'color: #10b981; font-weight: bold;');
        }
        showSuccessScreen(payload);
      } else {
        throw new Error(result.message || "Endpoint error");
      }
    } catch (error) {
      console.log('Local server unavailable, launching email sandbox preview.');
      loadingOverlay.classList.remove('active');
      openSandboxPreview(payload);
    } finally {
      loadingOverlay.classList.remove('active');
    }
  }
}

// Generate the beautiful HTML email mockup inside the Modal
function openSandboxPreview(payload) {
  pendingPayload = payload;
  const programName = programsMap[payload.programId] || payload.programId;
  const targetEmail = localStorage.getItem('web3forms_key') || DEFAULT_EMAIL;
  
  const htmlContent = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 550px; margin: 0 auto; padding: 20px; border-radius: 8px; background-color: #f8fafc; border: 1px solid #e2e8f0; color: #1e293b; text-align: left;">
      <div style="text-align: center; margin-bottom: 20px; border-bottom: 2px solid #cbd5e1; padding-bottom: 12px;">
        <h2 style="color: #0f6059; margin: 0; font-size: 20px;">Imarticus Learning Counseling</h2>
        <p style="color: #64748b; font-size: 13px; margin: 5px 0 0 0;">New Virtual Booking details for ${targetEmail}</p>
      </div>
      
      <div style="background-color: #ffffff; padding: 15px; border-radius: 6px; border: 1px solid #e2e8f0; margin-bottom: 15px;">
        <h3 style="color: #475569; font-size: 14px; margin: 0 0 10px 0; border-bottom: 1px solid #f1f5f9; padding-bottom: 5px;">Student Contact</h3>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
          <tr>
            <td style="padding: 4px 0; color: #64748b; width: 80px;">Name:</td>
            <td style="padding: 4px 0; color: #0f172a; font-weight: 600;">${payload.name}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #64748b;">Email:</td>
            <td style="padding: 4px 0; color: #6366f1; font-weight: 500;">${payload.email}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #64748b;">Phone:</td>
            <td style="padding: 4px 0; color: #0f172a;">${payload.phone}</td>
          </tr>
        </table>
      </div>

      <div style="background-color: #ffffff; padding: 15px; border-radius: 6px; border: 1px solid #e2e8f0; margin-bottom: 10px;">
        <h3 style="color: #475569; font-size: 14px; margin: 0 0 10px 0; border-bottom: 1px solid #f1f5f9; padding-bottom: 5px;">Booking Details</h3>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
          <tr>
            <td style="padding: 4px 0; color: #64748b; width: 80px;">Course:</td>
            <td style="padding: 4px 0; color: #3b82f6; font-weight: 600;">${programName}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #64748b;">Date:</td>
            <td style="padding: 4px 0; color: #0f172a; font-weight: 600;">${payload.date}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #64748b;">Slot:</td>
            <td style="padding: 4px 0; color: #10b981; font-weight: 600;">${payload.time}</td>
          </tr>
        </table>
      </div>
      
      <p style="font-size: 11px; color: #94a3b8; text-align: center; margin: 15px 0 0 0;">This email is dispatched dynamically on form submission.</p>
    </div>
  `;

  emailPreviewFrame.innerHTML = htmlContent;
  sandboxModal.classList.add('active');
}

// Render dynamic success screen and details cards
function showSuccessScreen(payload) {
  summaryName.textContent = payload.name;
  summaryDatetime.innerHTML = `<i class="fa-regular fa-calendar-check"></i> ${payload.date} at ${payload.time}`;
  
  const details = programDetails[payload.programId];
  if (details) {
    summaryProgram.textContent = details.title;
    
    if (payload.programId === 'acca') {
      // Custom rendering for ACCA program based on user image details
      const tagsHtml = details.tags.map(t => `<span class="acca-tag">${t}</span>`).join('');
      const badgesHtml = details.badges.map(b => `
        <div class="acca-badge-circle">
          <span class="acca-badge-title">${b.title}</span>
          <span class="acca-badge-val">${b.val}</span>
          <span class="acca-badge-sub">${b.sub ? b.sub : '★★★'}</span>
        </div>
      `).join('');
      
      const highlightsHtml = details.highlights.map(h => `
        <div class="acca-stat-card">
          <div class="acca-stat-header">
            <i class="fa-solid ${h.icon}"></i>
            <span>${h.label}</span>
          </div>
          <div class="acca-stat-value">${h.value}</div>
        </div>
      `).join('');
      
      const eligibilityCardsHtml = details.eligibility.criteria.map(c => `
        <div class="acca-eligibility-card">
          <div class="acca-eligibility-title">${c.title}</div>
          <div class="acca-eligibility-detail">${c.detail}</div>
        </div>
      `).join('');
      
      const partnersHtml = details.partners.map(p => `
        <div class="acca-partner-card">${p}</div>
      `).join('');
      
      dynamicProgramInfo.innerHTML = `
        <div class="acca-custom-layout">
          <!-- Title & Subtitle Header -->
          <div class="acca-header-container">
            <h4 class="acca-title">${details.title}</h4>
            <p class="acca-subtitle">${details.subtitle}</p>
            
            <div class="acca-collab-row">
              <span class="acca-collab-text">${details.collaboration}</span>
              <div class="acca-kpmg-logo-badge">KPMG</div>
            </div>
            
            <div class="acca-tags-container">
              ${tagsHtml}
            </div>
          </div>
          
          <!-- Badges for Guarantees -->
          <div class="acca-badges-row">
            ${badgesHtml}
          </div>
          
          <!-- 4-Column stats grid -->
          <div class="acca-stats-grid">
            ${highlightsHtml}
          </div>
          
          <!-- Eligibility Section -->
          <div class="acca-eligibility-sec">
            <h4 class="acca-sec-title">Eligibility for ACCA</h4>
            <p class="acca-sec-desc">${details.eligibility.intro}</p>
            
            <div class="acca-eligibility-cards-container">
              ${eligibilityCardsHtml}
            </div>
            
            <div class="acca-eligibility-footer-box">
              Use the ACCA Eligibility Checker to see if you meet the ACCA Qualification entry requirements.<br>
              <a href="${details.eligibility.link}" target="_blank">${details.eligibility.link}</a>
            </div>
          </div>
          
          <!-- Top Hiring Partners Grid -->
          <div class="acca-partners-sec">
            <h4 class="acca-sec-title">Top Hiring Partners</h4>
            <div class="acca-partners-grid">
              ${partnersHtml}
            </div>
          </div>
        </div>
      `;
    } else if (payload.programId === 'cibop') {
      // Custom rendering for CIBOP program based on user image details
      const bulletsHtml = details.bullets.map(b => `
        <li class="cibop-bullet-item">
          <i class="fa-solid fa-circle-check cibop-check-icon"></i>
          <span>${b}</span>
        </li>
      `).join('');

      const statsHtml = details.stats.map(s => `
        <div class="cibop-stat-card">
          <div class="cibop-stat-icon-wrapper">
            <i class="fa-solid ${s.icon}"></i>
          </div>
          <div class="cibop-stat-value">${s.val}</div>
          <div class="cibop-stat-label">${s.label}</div>
        </div>
      `).join('');

      const primaryPillHtml = `<span class="cibop-pill-primary">${details.careers.primary}</span>`;
      const otherPillsHtml = details.careers.others.map(c => `
        <span class="cibop-pill-secondary">${c}</span>
      `).join('');

      dynamicProgramInfo.innerHTML = `
        <div class="cibop-custom-layout">
          <!-- Badges / Awards Row -->
          <div class="cibop-badges-row">
            <!-- 100% Job Assurance Seal -->
            <div class="cibop-seal-gold">
              <span class="cibop-seal-percent">100%</span>
              <span class="cibop-seal-text">JOB ASSURANCE</span>
              <span class="cibop-seal-stars">★★★</span>
            </div>
            
            <!-- Elets World Education Summit 2024 Badge -->
            <div class="cibop-summit-badge">
              <div class="summit-logo-side">
                <span class="summit-edition">30<sup>th</sup> elets</span>
                <span class="summit-event">WORLD EDUCATION</span>
                <span class="summit-year">SUMMIT 2024</span>
              </div>
              <div class="summit-desc-side">
                <span class="summit-title">Best Education Provider</span>
                <span class="summit-subtitle">in Finance</span>
              </div>
            </div>
          </div>
          
          <!-- Header -->
          <div class="cibop-header-container">
            <h4 class="cibop-title">${details.title}</h4>
            <p class="cibop-subtitle">${details.subtitle}</p>
          </div>
          
          <!-- Checklist -->
          <ul class="cibop-checklist">
            ${bulletsHtml}
          </ul>
          
          <!-- 4-Column stats grid -->
          <div class="cibop-stats-grid">
            ${statsHtml}
          </div>
          
          <!-- Career Opportunities -->
          <div class="cibop-careers-sec">
            <h4 class="cibop-careers-title">${details.careers.title}</h4>
            <div class="cibop-pills-container">
              ${primaryPillHtml}
              ${otherPillsHtml}
            </div>
          </div>
        </div>
      `;
    } else if (payload.programId === 'financial_analyst') {
      // Custom rendering for Financial Analyst program containing 3 sub-sections
      const cfa = details.cfa;
      const kpmg_fap = details.kpmg_fap;
      const pgfap = details.pgfap;

      // 1. CFA HTML Rendering
      const cfaTagsHtml = cfa.tags.map(t => `<span class="fa-cfa-tag">${t}</span>`).join('');
      const cfaBadgesHtml = cfa.badges.map(b => `
        <div class="fa-cfa-badge-seal">
          <div class="fa-cfa-badge-icon"><i class="fa-solid ${b.icon}"></i></div>
          <span class="fa-cfa-badge-title">${b.title}</span>
          <span class="fa-cfa-badge-label">${b.label}</span>
        </div>
      `).join('');
      const cfaHighlightsHtml = cfa.highlights.map(h => `
        <div class="fa-cfa-stat-card">
          <div class="fa-cfa-stat-header">
            <i class="fa-solid ${h.icon}"></i>
            <span>${h.label}</span>
          </div>
          <div class="fa-cfa-stat-value">${h.value}</div>
        </div>
      `).join('');

      // 2. KPMG FAP HTML Rendering
      const kpmgBadgesHtml = kpmg_fap.badges.map(b => `
        <div class="fa-kpmg-badge-seal">
          <span class="fa-kpmg-badge-val">${b.val}</span>
          <span class="fa-kpmg-badge-label">${b.label}</span>
        </div>
      `).join('');
      const kpmgHighlightsHtml = kpmg_fap.highlights.map(h => `
        <div class="fa-kpmg-stat-card">
          <div class="fa-kpmg-stat-header">
            <i class="fa-solid ${h.icon}"></i>
            <span>${h.label}</span>
          </div>
          <div class="fa-kpmg-stat-value">${h.value}</div>
        </div>
      `).join('');
      const kpmgProofsHtml = kpmg_fap.proofs.map(p => `
        <div class="fa-kpmg-proof-item">
          <div class="fa-kpmg-proof-value">${p.val}</div>
          <div class="fa-kpmg-proof-label">${p.label}</div>
        </div>
      `).join('');
      const kpmgRolesHtml = kpmg_fap.roles.map(r => `
        <span class="fa-kpmg-role-pill">${r}</span>
      `).join('');

      // 3. PGFAP HTML Rendering
      const pgfapBulletsHtml = pgfap.bullets.map(b => `
        <li class="fa-pgfap-bullet">
          <i class="fa-solid fa-circle-check fa-pgfap-check"></i>
          <span>${b}</span>
        </li>
      `).join('');
      const pgfapSchedulesHtml = pgfap.schedules.map(s => `
        <div class="fa-pgfap-schedule-card">
          <div class="fa-pgfap-schedule-header">
            <i class="fa-solid ${s.icon}"></i>
            <strong>${s.label}</strong>
          </div>
          <div class="fa-pgfap-schedule-mode">${s.mode}</div>
          <div class="fa-pgfap-schedule-duration">${s.duration}</div>
        </div>
      `).join('');
      const pgfapStatsHtml = pgfap.stats.map(s => `
        <div class="fa-pgfap-stat-item">
          <div class="fa-pgfap-stat-icon"><i class="fa-solid ${s.icon}"></i></div>
          <div class="fa-pgfap-stat-val">${s.val}</div>
          <div class="fa-pgfap-stat-label">${s.label}</div>
        </div>
      `).join('');

      dynamicProgramInfo.innerHTML = `
        <div class="financial-analyst-wrapper">
          
          <!-- CFA SECTION -->
          <div class="fa-section-card cfa-section">
            <div class="fa-section-header">
              <div class="cfa-brand-logo-container">
                <svg class="cfa-brand-logo" viewBox="0 0 100 100" width="40" height="40" xmlns="http://www.w3.org/2000/svg">
                  <g fill="none" stroke-width="8" stroke-linecap="round">
                    <path d="M50 15 C70 15 70 35 50 50 C30 35 30 15 50 15" stroke="#00f2fe" />
                    <path d="M50 50 C70 65 70 85 50 85 C30 85 30 65 50 50" stroke="#0077b6" />
                    <path d="M50 50 C50 70 30 70 15 50 C30 30 50 30 50 50" stroke="#050522" />
                    <path d="M50 50 C50 30 70 30 85 50 C70 70 50 70 50 50" stroke="#0096c7" />
                  </g>
                </svg>
                <span class="cfa-brand-logo-text">CFA</span>
              </div>
              <h4 class="fa-section-title">${cfa.title}</h4>
              <p class="fa-section-subtitle">${cfa.subtitle}</p>
              
              <div class="fa-section-collab">
                <span>${cfa.collaboration}</span>
                <div class="fa-kpmg-badge">KPMG</div>
              </div>
              
              <div class="fa-cfa-tags-row">
                ${cfaTagsHtml}
              </div>
            </div>
            
            <div class="fa-cfa-badges-row">
              ${cfaBadgesHtml}
            </div>
            
            <div class="fa-cfa-highlights-grid">
              ${cfaHighlightsHtml}
            </div>
          </div>
          
          <!-- KPMG FAP SECTION -->
          <div class="fa-section-card kpmg-fap-section">
            <div class="fa-section-header">
              <h4 class="fa-section-title">${kpmg_fap.title}</h4>
              <p class="fa-section-subtitle">${kpmg_fap.subtitle}</p>
              
              <div class="fa-section-collab">
                <span>${kpmg_fap.collaboration}</span>
                <div class="fa-kpmg-badge">KPMG</div>
              </div>
            </div>
            
            <div class="fa-kpmg-badges-row">
              ${kpmgBadgesHtml}
            </div>
            
            <div class="fa-kpmg-highlights-grid">
              ${kpmgHighlightsHtml}
            </div>
            
            <div class="fa-kpmg-details-panel">
              <h5 class="fa-kpmg-panel-title">The critical skill powering business decisions today</h5>
              <p class="fa-kpmg-panel-desc">Financial analysis turns data into insights, helping businesses drive growth, manage risks, and stay ahead in a fast-changing world.</p>
              
              <div class="fa-kpmg-panel-grid">
                <div class="fa-kpmg-numbers-col">
                  <h6>Proof in the Numbers</h6>
                  <div class="fa-kpmg-proof-list">
                    ${kpmgProofsHtml}
                  </div>
                </div>
                
                <div class="fa-kpmg-roles-col">
                  <h6>Roles you'll be ready for</h6>
                  <div class="fa-kpmg-roles-grid">
                    ${kpmgRolesHtml}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- PGFAP SECTION -->
          <div class="fa-section-card pgfap-section">
            <div class="fa-pgfap-top-badges">
              <!-- 100% Job Assurance Seal -->
              <div class="fa-pgfap-seal-gold">
                <span class="fa-pgfap-seal-percent">100%</span>
                <span class="fa-pgfap-seal-text">JOB ASSURANCE</span>
                <span class="fa-pgfap-seal-stars">★★★</span>
              </div>
              
              <!-- Elets World Education Summit 2024 Badge -->
              <div class="fa-pgfap-summit-badge">
                <div class="fa-pgfap-summit-logo">
                  <span class="fa-pgfap-summit-ed">30<sup>th</sup> elets</span>
                  <span class="fa-pgfap-summit-ev">WORLD EDUCATION</span>
                  <span class="fa-pgfap-summit-yr">SUMMIT 2024</span>
                </div>
                <div class="fa-pgfap-summit-desc">
                  <span class="fa-pgfap-summit-t">Best Education Provider</span>
                  <span class="fa-pgfap-summit-st">in Finance</span>
                </div>
              </div>
            </div>
            
            <div class="fa-section-header" style="margin-top: 1rem;">
              <h4 class="fa-section-title">${pgfap.title}</h4>
              <p class="fa-section-subtitle">${pgfap.subtitle}</p>
            </div>
            
            <ul class="fa-pgfap-checklist">
              ${pgfapBulletsHtml}
            </ul>
            
            <div class="fa-pgfap-schedules-grid">
              ${pgfapSchedulesHtml}
            </div>
            
            <div class="fa-pgfap-award-footer">
              <i class="fa-solid fa-award"></i> ${pgfap.footerText}
            </div>
            
            <!-- CSS Financial Dashboard Graphic Mockup -->
            <div class="fa-pgfap-dashboard-mock">
              <div class="fa-dash-header">
                <div class="fa-dash-dot"></div>
                <span class="fa-dash-title">Corporate Financial Analytics Dashboard</span>
              </div>
              <div class="fa-dash-body">
                <div class="fa-dash-sidebar">
                  <div class="fa-dash-side-item active"></div>
                  <div class="fa-dash-side-item"></div>
                  <div class="fa-dash-side-item"></div>
                </div>
                <div class="fa-dash-content">
                  <div class="fa-dash-metrics">
                    <div class="fa-dash-metric-card">
                      <div class="fa-dash-metric-label">Revenue</div>
                      <div class="fa-dash-metric-val">$1.2M</div>
                      <div class="fa-dash-metric-trend positive">+14.2%</div>
                    </div>
                    <div class="fa-dash-metric-card">
                      <div class="fa-dash-metric-label">EBITDA</div>
                      <div class="fa-dash-metric-val">28.4%</div>
                      <div class="fa-dash-metric-trend positive">+3.1%</div>
                    </div>
                    <div class="fa-dash-metric-card">
                      <div class="fa-dash-metric-label">Net Debt/Equity</div>
                      <div class="fa-dash-metric-val">0.45x</div>
                      <div class="fa-dash-metric-trend negative">-2.4%</div>
                    </div>
                  </div>
                  <div class="fa-dash-charts">
                    <div class="fa-dash-chart-card">
                      <div class="fa-dash-chart-title">Valuation Analysis (DCF vs Market Multiple)</div>
                      <div class="fa-dash-bar-container">
                        <div class="fa-dash-bar-group">
                          <div class="fa-dash-bar fill-1" style="height: 60%;"></div>
                          <div class="fa-dash-bar fill-2" style="height: 75%;"></div>
                        </div>
                        <div class="fa-dash-bar-group">
                          <div class="fa-dash-bar fill-1" style="height: 72%;"></div>
                          <div class="fa-dash-bar fill-2" style="height: 80%;"></div>
                        </div>
                        <div class="fa-dash-bar-group">
                          <div class="fa-dash-bar fill-1" style="height: 85%;"></div>
                          <div class="fa-dash-bar fill-2" style="height: 95%;"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="fa-pgfap-stats-banner">
              ${pgfapStatsHtml}
            </div>
          </div>
          
        </div>
      `;
    } else if (payload.programId === 'cma_us') {
      // Custom rendering for CMA US program based on user image details
      const tagsHtml = details.tags.map(t => `<span class="cma-tag">${t}</span>`).join('');
      const badgesHtml = details.badges.map(b => {
        if (b.type === 'pass-rate') {
          return `
            <div class="cma-seal-dashed">
              <span class="cma-seal-val">${b.val}</span>
              <span class="cma-seal-lbl">${b.label}</span>
            </div>
          `;
        } else {
          return `
            <div class="cma-seal-check">
              <div class="cma-seal-check-circle">
                <i class="fa-solid fa-check"></i>
              </div>
              <div class="cma-seal-text-col">
                <span class="cma-seal-val-solid">${b.val}</span>
                <span class="cma-seal-lbl-solid">${b.label}</span>
              </div>
            </div>
          `;
        }
      }).join('');

      const highlightsHtml = details.highlights.map(h => `
        <div class="cma-stat-card">
          <div class="cma-stat-header">
            <i class="fa-solid ${h.icon}"></i>
            <span>${h.label}</span>
          </div>
          <div class="cma-stat-value">${h.value}</div>
        </div>
      `).join('');

      const roadmapHtml = details.roadmap.map(r => `
        <div class="cma-roadmap-item">
          <div class="cma-roadmap-left">
            <div class="cma-roadmap-number">${r.num}</div>
            <div class="cma-roadmap-icon-wrapper">
              <i class="fa-solid ${r.icon}"></i>
            </div>
          </div>
          <div class="cma-roadmap-right">
            <h5 class="cma-roadmap-step-title">${r.title}</h5>
            <p class="cma-roadmap-step-desc">${r.desc}</p>
          </div>
        </div>
      `).join('');

      dynamicProgramInfo.innerHTML = `
        <div class="cma-custom-layout">
          <!-- Logo & Header -->
          <div class="cma-header-container">
            <div class="cma-top-logo-row">
              <div class="cma-logo-badge">
                <span class="cma-logo-main">CMA<sup>®</sup></span>
                <div class="cma-logo-divider"></div>
                <span class="cma-logo-sub">IMA's Certification for Accountants and Financial Professionals in Business</span>
              </div>
            </div>
            
            <h4 class="cma-title">${details.title}</h4>
            <p class="cma-subtitle">${details.subtitle}</p>
            
            <div class="cma-collab-row">
              <span class="cma-collab-text">${details.collaboration}</span>
              <div class="cma-kpmg-logo-badge">KPMG</div>
            </div>
            
            <div class="cma-tags-container">
              ${tagsHtml}
            </div>
          </div>
          
          <!-- Badges for Pass Rate & Guarantee -->
          <div class="cma-badges-row">
            ${badgesHtml}
          </div>
          
          <!-- 4-Column Highlights Grid -->
          <div class="cma-stats-grid">
            ${highlightsHtml}
          </div>
          
          <!-- Roadmap Timeline -->
          <div class="cma-roadmap-sec">
            <h4 class="cma-roadmap-section-title">Your CMA Course <span class="cma-green-accent">Roadmap</span></h4>
            <div class="cma-roadmap-timeline">
              ${roadmapHtml}
            </div>
          </div>
        </div>
      `;
    } else if (payload.programId === 'need_guidance') {
      let featuresHtml = '';
      if (details.features) {
        details.features.forEach(f => {
          featuresHtml += `
            <div class="feature-box">
              <i class="fa-solid ${f.icon} feature-icon"></i>
              <div class="feature-text">
                <h4>${f.title}</h4>
                <p>${f.text}</p>
              </div>
            </div>
          `;
        });
      }

      let curriculumHtml = '';
      if (details.curriculum) {
        details.curriculum.forEach(c => {
          curriculumHtml += `<li><i class="fa-solid fa-circle-chevron-right"></i> ${c}</li>`;
        });
      }

      dynamicProgramInfo.innerHTML = `
        <h4 class="program-details-title">${details.title}</h4>
        <p class="program-details-subtitle">${details.subtitle}</p>
        
        <!-- Job Market Alert Banner (from photo details) -->
        <div class="guidance-job-market-alert">
          <div class="guidance-job-alert-title">
            3,600+ Jobs. <span class="guidance-gold-text">Zero</span> Qualified Candidates to Fill Them.
          </div>
          <p class="guidance-job-alert-desc">
            The Investment Banking sector in Mumbai & Pune alone has over <strong>3,600 active openings</strong> right now — and employers like <strong>Nomura, JPMorgan & Deutsche Bank</strong> are struggling to find job-ready talent.
          </p>
        </div>
        
        <div class="program-features">
          ${featuresHtml}
        </div>
        
        <div class="program-curriculum">
          <h4>Key Focus Areas & Modules:</h4>
          <ul class="curriculum-list">
            ${curriculumHtml}
          </ul>
        </div>
      `;
    } else {
      // Standard feature layout for other programs
      let featuresHtml = '';
      if (details.features) {
        details.features.forEach(f => {
          featuresHtml += `
            <div class="feature-box">
              <i class="fa-solid ${f.icon} feature-icon"></i>
              <div class="feature-text">
                <h4>${f.title}</h4>
                <p>${f.text}</p>
              </div>
            </div>
          `;
        });
      }

      let curriculumHtml = '';
      if (details.curriculum) {
        details.curriculum.forEach(c => {
          curriculumHtml += `<li><i class="fa-solid fa-circle-chevron-right"></i> ${c}</li>`;
        });
      }

      dynamicProgramInfo.innerHTML = `
        <h4 class="program-details-title">${details.title}</h4>
        <p class="program-details-subtitle">${details.subtitle}</p>
        
        <div class="program-features">
          ${featuresHtml}
        </div>
        
        <div class="program-curriculum">
          <h4>Key Focus Areas & Modules:</h4>
          <ul class="curriculum-list">
            ${curriculumHtml}
          </ul>
        </div>
      `;
    }
  } else {
    summaryProgram.textContent = payload.programId.toUpperCase();
    dynamicProgramInfo.innerHTML = `<p>Counseling details for ${payload.programId} will be covered in your call.</p>`;
  }

  // Handle conditional Reviews button for CIBOP
  const callBtn = document.getElementById('call-counselor-btn');
  const reviewBtnId = 'cibop-review-btn';
  let reviewBtn = document.getElementById(reviewBtnId);
  
  if (payload.programId === 'cibop') {
    if (!reviewBtn) {
      reviewBtn = document.createElement('a');
      reviewBtn.id = reviewBtnId;
      reviewBtn.href = 'https://imarticus.org/reviews/';
      reviewBtn.target = '_blank';
      reviewBtn.className = 'btn-reviews';
      reviewBtn.innerHTML = `<i class="fa-solid fa-star"></i> Review Our Placements`;
      callBtn.parentNode.insertBefore(reviewBtn, callBtn);
    }
  } else {
    if (reviewBtn) {
      reviewBtn.remove();
    }
  }

  bookingView.classList.remove('active');
  setTimeout(() => {
    bookingView.style.display = 'none';
    successView.style.display = 'block';
    setTimeout(() => successView.classList.add('active'), 50);
  }, 400);
}
