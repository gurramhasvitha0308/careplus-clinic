// ================= STATE MANAGEMENT =================

let appState = {
    doctors: [
        {
            id: "doc-1",
            name: "Dr. Sarah Jenkins",
            speciality: "Pediatrics",
            qualifications: "MD, Board Certified Pediatrician (Johns Hopkins)",
            fee: 120,
            languages: "English, Spanish",
            hours: "08:00 AM - 01:00 PM",
            dutyDays: ["Mon", "Tue", "Wed", "Thu"],
            availableToday: true,
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80"
        },
        {
            id: "doc-2",
            name: "Dr. Aris Thorne",
            speciality: "Cardiology",
            qualifications: "MD, FACC, Interventional Cardiology (Mayo Clinic)",
            fee: 200,
            languages: "English, Greek",
            hours: "10:00 AM - 04:00 PM",
            dutyDays: ["Mon", "Wed", "Fri"],
            availableToday: true,
            rating: 5.0,
            image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80"
        },
        {
            id: "doc-3",
            name: "Dr. Elena Rostova",
            speciality: "Gynecology",
            qualifications: "MD, FACOG, OB/GYN Specialist (Stanford)",
            fee: 150,
            languages: "English, Russian",
            hours: "09:00 AM - 03:00 PM",
            dutyDays: ["Tue", "Thu", "Fri"],
            availableToday: false,
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&w=400&q=80"
        },
        {
            id: "doc-4",
            name: "Dr. Marcus Vance",
            speciality: "Dermatology",
            qualifications: "MD, Board Certified Dermatologist (Harvard)",
            fee: 130,
            languages: "English",
            hours: "01:00 PM - 06:00 PM",
            dutyDays: ["Mon", "Tue", "Thu", "Fri"],
            availableToday: true,
            rating: 4.7,
            image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80"
        },
        {
            id: "doc-5",
            name: "Dr. Neil Paterson",
            speciality: "Orthopedics",
            qualifications: "MS (Orthopedics), Joint Reconstruction (Oxford)",
            fee: 160,
            languages: "English, Hindi",
            hours: "02:00 PM - 07:00 PM",
            dutyDays: ["Wed", "Thu", "Sat"],
            availableToday: false,
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=400&q=80"
        }
    ],
    services: [
        { id: "serv-1", name: "General Medicine", icon: "activity", desc: "Comprehensive primary care, diagnosis, and non-surgical treatments for general illnesses.", benefits: ["Preventative health screenings", "Chronic illness management", "Family medicine care"], availability: "Mon-Sat (08 AM - 08 PM)" },
        { id: "serv-2", name: "Pediatrics", icon: "baby", desc: "Specialized healthcare for infants, toddlers, and adolescents including routine immunizations.", benefits: ["Childhood growth trackers", "Vaccination scheduling", "Pediatric emergency room"], availability: "Mon-Fri (08 AM - 04 PM)" },
        { id: "serv-3", name: "Cardiology", icon: "heart", desc: "Advanced diagnostics and therapies for hypertension, coronary heart disorders, and valve issues.", benefits: ["Real-time ECG & Echocardiogram", "Preventative cardiology assessments", "Stress test checks"], availability: "Mon, Wed, Fri (10 AM - 05 PM)" },
        { id: "serv-4", name: "Dermatology", icon: "sparkles", desc: "Medical and aesthetic treatments for acne, skin eczema, mole removals, and complex disorders.", benefits: ["Laser skin therapies", "Allergy skin screening", "Cancer screening biopsies"], availability: "Mon-Fri (01 PM - 07 PM)" },
        { id: "serv-5", name: "Orthopedics", icon: "bone", desc: "Comprehensive care for joint pain, ligament reconstruction, bone fractures, and arthritis.", benefits: ["Minimally invasive joint surgery", "Sports injury treatment", "Physical therapy support"], availability: "Wed, Thu, Sat (02 PM - 07 PM)" },
        { id: "serv-6", name: "Gynecology", icon: "user-check", desc: "Women's wellness and obstetric checks supporting mothers through safe pregnancies.", benefits: ["Prenatal checkup programs", "Hormonal disorder advice", "Fertility screening"], availability: "Tue, Thu, Fri (09 AM - 03 PM)" }
    ],
    medicines: [
        { id: "med-1", name: "Lipitor (Atorvastatin) 20mg", category: "Cardiology", stock: "In Stock", stockQty: 48, price: 18.50, rxRequired: true },
        { id: "med-2", name: "Glucophage (Metformin) 500mg", category: "Diabetes", stock: "In Stock", stockQty: 120, price: 12.00, rxRequired: true },
        { id: "med-3", name: "Amoxicillin 500mg (Antibiotic)", category: "Antibiotics", stock: "In Stock", stockQty: 85, price: 15.45, rxRequired: true },
        { id: "med-4", name: "Zyrtec (Cetirizine) 10mg", category: "Allergy", stock: "In Stock", stockQty: 250, price: 8.90, rxRequired: false },
        { id: "med-5", name: "Advil (Ibuprofen) 200mg", category: "Pain Relief", stock: "Low Stock", stockQty: 5, price: 5.50, rxRequired: false },
        { id: "med-6", name: "Ventolin HFA Albuterol Inhaler", category: "Asthma", stock: "Out of Stock", stockQty: 0, price: 35.00, rxRequired: true },
        { id: "med-7", name: "Tylenol Extra Strength 500mg", category: "Pain Relief", stock: "In Stock", stockQty: 180, price: 6.25, rxRequired: false },
        { id: "med-8", name: "Synthroid (Levothyroxine) 50mcg", category: "Thyroid", stock: "In Stock", stockQty: 90, price: 22.00, rxRequired: true }
    ],
    appointments: [
        {
            id: "APPT-8834",
            patientName: "Jane Doe",
            patientPhone: "9876543210",
            doctorId: "doc-1",
            doctorName: "Dr. Sarah Jenkins",
            department: "Pediatrics",
            date: "2026-06-18",
            slot: "09:30 AM",
            status: "approved",
            reason: "Routine child development follow-up",
            timestamp: "2026-06-14T09:15:00Z"
        },
        {
            id: "APPT-4519",
            patientName: "Jane Doe",
            patientPhone: "9876543210",
            doctorId: "doc-2",
            doctorName: "Dr. Aris Thorne",
            department: "Cardiology",
            date: "2026-04-12",
            slot: "11:00 AM",
            status: "approved", // Past visit in history
            reason: "Mild chest tightness evaluation",
            timestamp: "2026-04-10T14:30:00Z"
        },
        {
            id: "APPT-1032",
            patientName: "Jane Doe",
            patientPhone: "9876543210",
            doctorId: "doc-4",
            doctorName: "Dr. Marcus Vance",
            department: "Dermatology",
            date: "2026-06-20",
            slot: "02:00 PM",
            status: "pending",
            reason: "Allergy rashes treatment",
            timestamp: "2026-06-14T10:00:00Z"
        }
    ],
    pharmacyInquiries: [
        {
            id: "RX-9902",
            patientName: "Jane Doe",
            patientPhone: "9876543210",
            fileName: "prescription_june_2026.pdf",
            status: "pending",
            dateSubmitted: "2026-06-14"
        }
    ],
    activePatient: null, // Logged in patient state
    bookingState: {
        step: 1,
        selectedSpeciality: "",
        selectedDoctorId: "",
        selectedDate: "",
        selectedSlot: "",
        patientName: "",
        patientPhone: "",
        reason: "",
        whatsAppConsent: true
    },
    calendarState: {
        currentYear: 2026,
        currentMonth: 5, // June (0-indexed: January = 0, June = 5)
    }
};

// ================= APP INITIALIZATION =================

document.addEventListener("DOMContentLoaded", () => {
    // Check local storage for dark mode
    if (localStorage.getItem("dark-mode") === "true") {
        document.body.classList.add("dark-mode");
    }
    
    // Bind global click/hover triggers
    initNavigation();
    initThemeToggler();
    initTestimonials();
    initStatsCounters();
    
    // Render templates
    renderServices();
    renderDoctors("all");
    renderPharmacy();
    renderPackages();
    
    // Load Lucide Icons
    lucide.createIcons();
});

// Window scroll event for sticky navigation
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// ================= THEME TOGGLER =================

function initThemeToggler() {
    const themeBtn = document.getElementById("themeToggleBtn");
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        localStorage.setItem("dark-mode", isDark);
        showToast("Theme Changed", `Switched to ${isDark ? 'Dark' : 'Light'} Mode.`, "info");
    });
}

// ================= ROUTING & NAVIGATION =================

function initNavigation() {
    const hamburger = document.getElementById("hamburgerMenu");
    const navLinks = document.getElementById("navLinks");
    
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        hamburger.classList.toggle("active");
    });

    // Handle clicks outside mobile menu
    document.addEventListener("click", (e) => {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove("active");
            hamburger.classList.remove("active");
        }
    });
}

function navigateToSection(sectionId) {
    // Hide administrative panes from viewport if navigating to standard client sections
    const navLinks = document.getElementById("navLinks");
    navLinks.classList.remove("active");
    
    // Update active nav link style
    document.querySelectorAll(".nav-links a").forEach(link => {
        if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    // Scroll smoothly to target section
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
        // Special render hooks when switching to specific panels
        if (sectionId === "portal") {
            checkPortalSession();
        } else if (sectionId === "admin") {
            refreshAdminStats();
            renderAdminAppointments();
            renderAdminDoctors();
            renderAdminPharmacyInquiries();
            renderAdminPatientsTable();
        }
        
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = targetElement.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }
}

// ================= DYNAMIC CARDS RENDERERS =================

function renderServices() {
    const servicesGrid = document.getElementById("servicesGrid");
    servicesGrid.innerHTML = appState.services.map(s => `
        <div class="service-card">
            <div class="service-icon teal-theme">
                <i data-lucide="${s.icon}"></i>
            </div>
            <h3>${s.name}</h3>
            <p>${s.desc}</p>
            <div class="service-benefits">
                <span>Core Benefits</span>
                <ul>
                    ${s.benefits.map(b => `<li>${b}</li>`).join('')}
                </ul>
            </div>
            <div class="service-footer">
                <span class="service-availability">${s.availability}</span>
                <button class="btn-text" onclick="quickBookDepartment('${s.name}')">
                    Book Now <i data-lucide="chevron-right" style="width:1rem; height:1rem;"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function renderDoctors(filterDept) {
    const grid = document.getElementById("doctorsGrid");
    
    // Generate department filter pills dynamically based on active doctors list
    const depts = ["all", ...new Set(appState.doctors.map(d => d.speciality))];
    const pillsContainer = document.getElementById("deptFilterPills");
    pillsContainer.innerHTML = depts.map(dept => `
        <button class="dept-pill ${filterDept === dept ? 'active' : ''}" onclick="filterDoctors('${dept}')">
            ${dept === 'all' ? 'All Specialities' : dept}
        </button>
    `).join('');

    // Filtered doctor list
    const filteredDocs = filterDept === "all" 
        ? appState.doctors 
        : appState.doctors.filter(d => d.speciality === filterDept);

    grid.innerHTML = filteredDocs.map(d => `
        <div class="doctor-card">
            <div class="doctor-image-container">
                <img src="${d.image}" alt="${d.name}" style="width:100%; height:100%; object-fit:cover;">
                <span class="availability-badge ${d.availableToday ? 'online' : 'offline'}">
                    <span style="display:inline-block; width:6px; height:6px; border-radius:50%; background:${d.availableToday ? 'var(--success)' : 'var(--warning)'};"></span>
                    ${d.availableToday ? 'Available Today' : 'Duty Tomorrow'}
                </span>
            </div>
            <div class="doctor-info">
                <h3>${d.name}</h3>
                <div class="doc-spec">${d.speciality}</div>
                <div class="doc-qual">${d.qualifications}</div>
                
                <div class="doc-meta">
                    <div class="meta-item">
                        <span>Working Hours</span>
                        <strong>${d.hours}</strong>
                    </div>
                    <div class="meta-item">
                        <span>Languages</span>
                        <strong>${d.languages}</strong>
                    </div>
                </div>

                <div class="doctor-footer">
                    <div class="doc-fee">$${d.fee} <span>/ session</span></div>
                    <button class="btn btn-outline" style="padding:0.5rem 1rem; font-size:0.85rem;" onclick="quickBookDoctor('${d.id}')">
                        Book Session
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    lucide.createIcons();
}

function filterDoctors(dept) {
    renderDoctors(dept);
}

function renderPackages() {
    const packages = [
        { name: "Full Body Checkup", price: 149, benefits: ["Complete Blood Count (CBC)", "Kidney & Liver Function Test", "Lipid & Cholesterol Profile", "Urine Analysis", "Doctor Consultation Session"], popular: true },
        { name: "Diabetes Screening", price: 79, benefits: ["HbA1c & Fasting Glucose Test", "Post-prandial Sugar check", "Renal Screen Profile", "Diabetic Dietician consultation"], popular: false },
        { name: "Heart Health Check", price: 199, benefits: ["Electrocardiogram (ECG)", "Echocardiography (Echo)", "Cardiac Risk Profiles", "Lipid Screening", "Cardiologist Consultation Session"], popular: false }
    ];

    const packagesGrid = document.getElementById("packagesGrid");
    packagesGrid.innerHTML = packages.map(p => `
        <div class="package-card ${p.popular ? 'popular' : ''}">
            ${p.popular ? '<div class="popular-tag">Most Popular</div>' : ''}
            <h3>${p.name}</h3>
            <div class="package-price">$${p.price} <span>/ checkup</span></div>
            <ul>
                ${p.benefits.map(b => `<li>${b}</li>`).join('')}
            </ul>
            <button class="btn ${p.popular ? 'btn-primary' : 'btn-outline'}" style="width:100%; margin-top:auto;" onclick="quickBookPackage('${p.name}')">
                Book Package Online
            </button>
        </div>
    `).join('');
}

// ================= PHARMACY CATALOG & INQUIRIES =================

function renderPharmacy() {
    const grid = document.getElementById("medicineGrid");
    
    // Categories count
    const categories = ["all", ...new Set(appState.medicines.map(m => m.category))];
    const catListContainer = document.getElementById("pharmacyCatList");
    
    // Get active category filter
    const activeCat = catListContainer.querySelector(".pharmacy-cat-item.active")?.dataset?.category || "all";

    // Set categories list with totals
    catListContainer.innerHTML = categories.map(cat => {
        const count = cat === "all" 
            ? appState.medicines.length 
            : appState.medicines.filter(m => m.category === cat).length;
            
        return `
            <li class="pharmacy-cat-item ${activeCat === cat ? 'active' : ''}" data-category="${cat}" onclick="selectPharmacyCategory('${cat}')">
                <span>${cat === 'all' ? 'All Products' : cat}</span>
                <span class="count">${count}</span>
            </li>
        `;
    }).join('');

    // Medicine rendering based on category filter
    const filteredMeds = activeCat === "all"
        ? appState.medicines
        : appState.medicines.filter(m => m.category === activeCat);

    // Apply text search filter
    const searchVal = document.getElementById("medicineSearchInput").value.toLowerCase();
    const finalMeds = filteredMeds.filter(m => m.name.toLowerCase().includes(searchVal) || m.category.toLowerCase().includes(searchVal));

    if (finalMeds.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1; padding:3rem; text-align:center; color:var(--text-muted);">
            <i data-lucide="info" style="width:2rem; height:2rem; margin-bottom:1rem;"></i>
            <p>No medicines match your search criteria.</p>
        </div>`;
    } else {
        grid.innerHTML = finalMeds.map(m => `
            <div class="medicine-card">
                ${m.rxRequired ? '<span class="medicine-rx-required">Rx Required</span>' : ''}
                <span class="medicine-cat-badge">${m.category}</span>
                <div>
                    <h4>${m.name}</h4>
                    <span class="medicine-stock ${m.stock === 'In Stock' ? 'in-stock' : m.stock === 'Low Stock' ? 'low-stock' : 'out-of-stock'}">
                        ${m.stock} (${m.stockQty} left)
                    </span>
                </div>
                <div class="medicine-footer">
                    <div class="medicine-price">$${m.price.toFixed(2)}</div>
                    <button class="btn-inquire" onclick="quickInquireMedicine('${m.name}')" ${m.stock === 'Out of Stock' ? 'disabled style="background:var(--border-color); cursor:not-allowed;"' : ''}>
                        Inquire
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    // Fill the Refill selection form options
    const select = document.getElementById("refillMedicineSelect");
    if (select) {
        select.innerHTML = appState.medicines.map(m => `
            <option value="${m.name}">${m.name} [${m.category}] - $${m.price.toFixed(2)}</option>
        `).join('');
    }

    lucide.createIcons();
}

function selectPharmacyCategory(categoryName) {
    // Temporarily apply style active before render
    document.querySelectorAll(".pharmacy-cat-item").forEach(item => {
        if (item.dataset.category === categoryName) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });
    renderPharmacy();
}

function filterPharmacy() {
    renderPharmacy();
}

// Prescription upload simulators
function triggerRxFileSelect() {
    document.getElementById("rxFileInput").click();
}

function handleRxFileUploaded(event) {
    const file = event.target.files[0];
    if (file) {
        document.getElementById("rxFileName").innerText = `${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`;
        showToast("Prescription File Selected", `${file.name} loaded. Click submit prescription to complete order.`, "success");
    }
}

function submitPrescriptionInquiry() {
    const fileInput = document.getElementById("rxFileInput");
    if (!fileInput.files || fileInput.files.length === 0) {
        showToast("Prescription Missing", "Please select a digital prescription file (PDF/Image) to submit.", "danger");
        return;
    }
    
    const file = fileInput.files[0];
    const newInquiry = {
        id: `RX-${Math.floor(1000 + Math.random() * 9000)}`,
        patientName: appState.activePatient ? appState.activePatient.name : "Walk-in Patient",
        patientPhone: appState.activePatient ? appState.activePatient.phone : "9876543210",
        fileName: file.name,
        status: "pending",
        dateSubmitted: new Date().toISOString().split('T')[0]
    };

    appState.pharmacyInquiries.unshift(newInquiry);
    
    // Reset file dropzone
    fileInput.value = "";
    document.getElementById("rxFileName").innerText = "Select Prescription File";
    
    showToast("Prescription Placed", `Your prescription order request ${newInquiry.id} was submitted successfully. Clinic pharmacists will contact you.`, "success");
    refreshAdminStats();
    renderAdminPharmacyInquiries();
}

// Refill forms
function openRefillModal() {
    document.getElementById("refillModal").style.display = "flex";
    if (appState.activePatient) {
        document.getElementById("refillPatientName").value = appState.activePatient.name;
        document.getElementById("refillPatientPhone").value = appState.activePatient.phone;
    }
}

function closeRefillModal() {
    document.getElementById("refillModal").style.display = "none";
}

function handleRefillSubmit(event) {
    event.preventDefault();
    const name = document.getElementById("refillPatientName").value;
    const phone = document.getElementById("refillPatientPhone").value;
    const medicine = document.getElementById("refillMedicineSelect").value;
    const qty = document.getElementById("refillQuantity").value;
    const type = document.getElementById("refillType").value;
    
    // Create new prescription request entry
    const newInquiry = {
        id: `RX-${Math.floor(1000 + Math.random() * 9000)}`,
        patientName: name,
        patientPhone: phone,
        fileName: `Refill: ${medicine} (Qty: ${qty}, Delivery: ${type})`,
        status: "pending",
        dateSubmitted: new Date().toISOString().split('T')[0]
    };
    
    appState.pharmacyInquiries.unshift(newInquiry);
    closeRefillModal();
    
    showToast("Refill Inquiry Submitted", `Refill order registered under ${newInquiry.id}. System will dispatch SMS reminder.`, "success");
    refreshAdminStats();
    renderAdminPharmacyInquiries();
}

function quickInquireMedicine(medName) {
    openRefillModal();
    document.getElementById("refillMedicineSelect").value = medName;
}

// ================= DYNAMIC CUSTOM CALENDAR LOGIC =================

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function renderBookingCalendar() {
    const grid = document.getElementById("calendarDaysGrid");
    const monthTitle = document.getElementById("calendarMonthTitle");
    
    const year = appState.calendarState.currentYear;
    const month = appState.calendarState.currentMonth;
    
    monthTitle.innerText = `${monthNames[month]} ${year}`;
    
    // Clear grid
    grid.innerHTML = "";
    
    // Day headers
    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    daysOfWeek.forEach(day => {
        grid.innerHTML += `<div class="calendar-day-header">${day}</div>`;
    });

    // Calendar logic
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    
    // Blank padding cells for days before the 1st
    for (let i = 0; i < firstDay; i++) {
        grid.innerHTML += `<div class="calendar-day-cell disabled"></div>`;
    }
    
    const today = new Date();
    
    // Render month days
    for (let day = 1; day <= totalDays; day++) {
        const cellDate = new Date(year, month, day);
        const cellDateStr = cellDate.toISOString().split('T')[0];
        
        let isDisabled = false;
        
        // Disable past dates
        const comparisonDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        if (cellDate < comparisonDate) {
            isDisabled = true;
        }
        
        // If doctor is selected, check duty days
        const docId = appState.bookingState.selectedDoctorId;
        if (docId) {
            const doctor = appState.doctors.find(d => d.id === docId);
            if (doctor) {
                const dayNameShort = cellDate.toLocaleDateString('en-US', { weekday: 'short' }); // "Mon", "Tue" etc.
                if (!doctor.dutyDays.includes(dayNameShort)) {
                    isDisabled = true;
                }
            }
        }
        
        // Highlight active choices
        const isSelected = appState.bookingState.selectedDate === cellDateStr;
        const isToday = cellDate.toDateString() === today.toDateString();
        
        grid.innerHTML += `
            <div class="calendar-day-cell ${isDisabled ? 'disabled' : ''} ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''}" 
                 onclick="${isDisabled ? '' : `selectBookingDate('${cellDateStr}')`}">
                ${day}
            </div>
        `;
    }
}

function selectBookingDate(dateStr) {
    appState.bookingState.selectedDate = dateStr;
    renderBookingCalendar();
    
    // Highlight next step or update slots list
    renderBookingSlots();
}

function navigateCalendar(dir) {
    appState.calendarState.currentMonth += dir;
    if (appState.calendarState.currentMonth > 11) {
        appState.calendarState.currentMonth = 0;
        appState.calendarState.currentYear += 1;
    } else if (appState.calendarState.currentMonth < 0) {
        appState.calendarState.currentMonth = 11;
        appState.calendarState.currentYear -= 1;
    }
    renderBookingCalendar();
}

function renderBookingSlots() {
    const container = document.getElementById("bookingSlotsContainer");
    
    if (!appState.bookingState.selectedDate) {
        container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-size: 0.9rem;">Please select a date from the calendar first.</div>`;
        return;
    }

    const docId = appState.bookingState.selectedDoctorId;
    const doctor = appState.doctors.find(d => d.id === docId);
    
    // Generate static list of slot options based on doctor timings
    let slots = [];
    if (doctor && doctor.hours.includes("08:00 AM")) {
        slots = ["08:30 AM", "09:00 AM", "09:30 AM", "10:00 AM", "11:00 AM", "12:00 PM"];
    } else if (doctor && doctor.hours.includes("01:00 PM")) {
        slots = ["01:30 PM", "02:00 PM", "02:30 PM", "03:30 PM", "04:30 PM", "05:30 PM"];
    } else {
        slots = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"];
    }
    
    container.innerHTML = slots.map(slot => {
        // Check if slot is already booked for this doctor on this day
        const isBooked = appState.appointments.some(appt => 
            appt.doctorId === docId && 
            appt.date === appState.bookingState.selectedDate && 
            appt.slot === slot && 
            appt.status !== 'cancelled'
        );
        
        const isSelected = appState.bookingState.selectedSlot === slot;
        
        return `
            <button class="slot-btn ${isBooked ? 'disabled' : ''} ${isSelected ? 'selected' : ''}" 
                    type="button"
                    ${isBooked ? 'disabled' : ''} 
                    onclick="selectBookingSlot('${slot}')">
                ${slot}
            </button>
        `;
    }).join('');
}

function selectBookingSlot(slot) {
    appState.bookingState.selectedSlot = slot;
    renderBookingSlots();
}

// ================= INTERACTIVE BOOKING FLOW =================

function openBookingModal() {
    // Reset booking state
    appState.bookingState = {
        step: 1,
        selectedSpeciality: appState.services[0].name,
        selectedDoctorId: appState.doctors[0].id,
        selectedDate: "",
        selectedSlot: "",
        patientName: appState.activePatient ? appState.activePatient.name : "",
        patientPhone: appState.activePatient ? appState.activePatient.phone : "",
        reason: "",
        whatsAppConsent: true
    };
    
    // Fill doctor selection dropdowns
    populateBookingFormOptions();
    
    // Render first step contents
    showBookingStep(1);
    
    document.getElementById("bookingModal").style.display = "flex";
}

function closeBookingModal() {
    document.getElementById("bookingModal").style.display = "none";
}

function populateBookingFormOptions() {
    const specSelect = document.getElementById("bookSpecialitySelect");
    const docSelect = document.getElementById("bookDoctorSelect");
    
    // Fill Specialties
    const specialities = [...new Set(appState.doctors.map(d => d.speciality))];
    specSelect.innerHTML = specialities.map(spec => `
        <option value="${spec}">${spec}</option>
    `).join('');
    
    appState.bookingState.selectedSpeciality = specSelect.value;
    updateDoctorSelectOptions();
}

function updateDoctorSelectOptions() {
    const docSelect = document.getElementById("bookDoctorSelect");
    const selectedSpec = appState.bookingState.selectedSpeciality;
    
    const filteredDocs = appState.doctors.filter(d => d.speciality === selectedSpec);
    
    docSelect.innerHTML = filteredDocs.map(d => `
        <option value="${d.id}">${d.name} (${d.qualifications})</option>
    `).join('');
    
    if (filteredDocs.length > 0) {
        appState.bookingState.selectedDoctorId = docSelect.value;
    } else {
        appState.bookingState.selectedDoctorId = "";
    }
    
    renderSelectedDocPreview();
}

function renderSelectedDocPreview() {
    const container = document.getElementById("bookingSelectedDocProfileSummary");
    const docId = appState.bookingState.selectedDoctorId;
    
    if (!docId) {
        container.style.display = "none";
        return;
    }
    
    const doc = appState.doctors.find(d => d.id === docId);
    if (doc) {
        container.style.display = "block";
        container.innerHTML = `
            <div style="display:flex; gap:1rem; background:var(--bg-tertiary); padding:1rem; border-radius:var(--radius-md); border:1px solid var(--border-color);">
                <img src="${doc.image}" alt="${doc.name}" style="width:50px; height:50px; border-radius:50%; object-fit:cover;">
                <div>
                    <h5 style="color:var(--text-primary); font-size:0.95rem;">${doc.name}</h5>
                    <p style="font-size:0.8rem; color:var(--primary); font-weight:600;">${doc.speciality}</p>
                    <p style="font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem;">Working Days: ${doc.dutyDays.join(', ')} | Fee: $${doc.fee}</p>
                </div>
            </div>
        `;
    }
}

function handleBookDeptChanged() {
    appState.bookingState.selectedSpeciality = document.getElementById("bookSpecialitySelect").value;
    updateDoctorSelectOptions();
}

function handleBookDocChanged() {
    appState.bookingState.selectedDoctorId = document.getElementById("bookDoctorSelect").value;
    renderSelectedDocPreview();
}

function showBookingStep(step) {
    appState.bookingState.step = step;
    
    // Toggle active contents
    document.querySelectorAll(".booking-flow-step").forEach((el, index) => {
        if (index + 1 === step) {
            el.classList.add("active");
        } else {
            el.classList.remove("active");
        }
    });
    
    // Toggle sidebar indicators
    document.querySelectorAll(".booking-steps-list .step-card").forEach((el, index) => {
        if (index + 1 === step) {
            el.classList.add("active");
        } else {
            el.classList.remove("active");
        }
    });

    // Update buttons visibility
    const backBtn = document.getElementById("bookingBtnBack");
    const nextBtn = document.getElementById("bookingBtnNext");
    const actionsBar = document.getElementById("bookingFlowActionsBar");
    const stepTitle = document.getElementById("bookingFormStepTitle");

    actionsBar.style.display = step === 4 ? "none" : "flex";
    backBtn.style.visibility = step === 1 ? "hidden" : "visible";
    
    if (step === 1) {
        stepTitle.innerText = "Select Specialist";
        nextBtn.innerHTML = `Next Step <i data-lucide="arrow-right"></i>`;
    } else if (step === 2) {
        stepTitle.innerText = "Date & Time Slot";
        nextBtn.innerHTML = `Next Step <i data-lucide="arrow-right"></i>`;
        renderBookingCalendar();
        renderBookingSlots();
    } else if (step === 3) {
        stepTitle.innerText = "Patient Information";
        nextBtn.innerHTML = `Confirm Booking <i data-lucide="check-circle"></i>`;
    }
    
    lucide.createIcons();
}

function nextBookingStep() {
    const currentStep = appState.bookingState.step;
    
    if (currentStep === 1) {
        if (!appState.bookingState.selectedDoctorId) {
            showToast("Doctor Required", "Please select a preferred doctor to continue.", "warning");
            return;
        }
        showBookingStep(2);
    } 
    else if (currentStep === 2) {
        if (!appState.bookingState.selectedDate || !appState.bookingState.selectedSlot) {
            showToast("Schedule Required", "Please select an available date and time slot from the calendar.", "warning");
            return;
        }
        showBookingStep(3);
    } 
    else if (currentStep === 3) {
        const name = document.getElementById("bookPatientNameInput").value.trim();
        const phone = document.getElementById("bookPatientPhoneInput").value.trim();
        const reason = document.getElementById("bookPatientReasonInput").value.trim();
        const consent = document.getElementById("bookWhatsAppConsent").checked;
        
        if (!name || !phone) {
            showToast("Details Missing", "Please fill in patient name and contact number.", "warning");
            return;
        }
        
        appState.bookingState.patientName = name;
        appState.bookingState.patientPhone = phone;
        appState.bookingState.reason = reason;
        appState.bookingState.whatsAppConsent = consent;
        
        // Finalize Booking creation
        saveBookingAndConfirm();
    }
}

function prevBookingStep() {
    if (appState.bookingState.step > 1) {
        showBookingStep(appState.bookingState.step - 1);
    }
}

function saveBookingAndConfirm() {
    const doctor = appState.doctors.find(d => d.id === appState.bookingState.selectedDoctorId);
    
    const newAppointment = {
        id: `APPT-${Math.floor(1000 + Math.random() * 9000)}`,
        patientName: appState.bookingState.patientName,
        patientPhone: appState.bookingState.patientPhone,
        doctorId: appState.bookingState.selectedDoctorId,
        doctorName: doctor ? doctor.name : "CarePlus Specialist",
        department: appState.bookingState.selectedSpeciality,
        date: appState.bookingState.selectedDate,
        slot: appState.bookingState.selectedSlot,
        status: "pending",
        reason: appState.bookingState.reason,
        timestamp: new Date().toISOString()
    };
    
    // Add to state
    appState.appointments.unshift(newAppointment);
    
    // Update confirmation screen receipt
    document.getElementById("bookingSuccessMessageText").innerText = `An appointment request has been scheduled with ${newAppointment.doctorName}.`;
    
    document.getElementById("bookingReceiptBox").innerHTML = `
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:0.5rem 1.5rem; font-size:0.85rem;">
            <div><span style="color:var(--text-muted);">Booking ID:</span> <strong>${newAppointment.id}</strong></div>
            <div><span style="color:var(--text-muted);">Patient:</span> <strong>${newAppointment.patientName}</strong></div>
            <div><span style="color:var(--text-muted);">Doctor:</span> <strong>${newAppointment.doctorName}</strong></div>
            <div><span style="color:var(--text-muted);">Department:</span> <strong>${newAppointment.department}</strong></div>
            <div><span style="color:var(--text-muted);">Date:</span> <strong>${newAppointment.date}</strong></div>
            <div><span style="color:var(--text-muted);">Time Slot:</span> <strong>${newAppointment.slot}</strong></div>
        </div>
    `;

    // Trigger WhatsApp Toast reminder simulator
    if (appState.bookingState.whatsAppConsent) {
        setTimeout(() => {
            showToast("WhatsApp Notice Dispatch", `WhatsApp reminder notification successfully routed to +1 ${newAppointment.patientPhone}.`, "success");
        }, 1500);
    }
    
    // Transition to success step
    showBookingStep(4);
    
    // Update other dashboards
    refreshAdminStats();
    renderAdminAppointments();
    
    // Re-login user automatically under patient portal if they just booked
    if (!appState.activePatient || appState.activePatient.phone !== newAppointment.patientPhone) {
        appState.activePatient = {
            name: newAppointment.patientName,
            phone: newAppointment.patientPhone
        };
        checkPortalSession();
    } else {
        renderPatientPortal();
    }
}

// Quick hooks from cards
function quickBookDepartment(deptName) {
    openBookingModal();
    const specSelect = document.getElementById("bookSpecialitySelect");
    specSelect.value = deptName;
    handleBookDeptChanged();
}

function quickBookDoctor(doctorId) {
    openBookingModal();
    const doc = appState.doctors.find(d => d.id === doctorId);
    if (doc) {
        const specSelect = document.getElementById("bookSpecialitySelect");
        specSelect.value = doc.speciality;
        handleBookDeptChanged();
        
        const docSelect = document.getElementById("bookDoctorSelect");
        docSelect.value = doctorId;
        handleBookDocChanged();
    }
}

function quickBookPackage(packageName) {
    openBookingModal();
    const specSelect = document.getElementById("bookSpecialitySelect");
    // Default to general medicine
    specSelect.value = "General Medicine";
    handleBookDeptChanged();
    
    document.getElementById("bookPatientReasonInput").value = `Booking package: ${packageName}`;
}

// ================= SECURE PATIENT PORTAL (MOCKED SESSION) =================

function loginPatient() {
    const phone = document.getElementById("portalPhoneInput").value.trim();
    if (!phone) {
        showToast("Access Error", "Please input a valid phone number to login.", "warning");
        return;
    }
    
    // Set active patient session
    appState.activePatient = {
        name: "Jane Doe", // Mock name
        phone: phone
    };
    
    checkPortalSession();
    showToast("Access Granted", "Logged in to patient health record database securely.", "success");
}

function logoutPatient() {
    appState.activePatient = null;
    checkPortalSession();
    showToast("Session Ended", "Secure portal disconnected.", "info");
}

function checkPortalSession() {
    const authBody = document.getElementById("portalPortalAuthBody");
    const mainBody = document.getElementById("portalPortalMainBody");
    const userBadge = document.getElementById("portalUserBadge");
    
    if (appState.activePatient) {
        authBody.style.display = "none";
        mainBody.style.display = "grid";
        userBadge.style.display = "flex";
        
        // Update name
        document.getElementById("portalWelcomeTitle").innerText = `Welcome back, ${appState.activePatient.name}`;
        document.getElementById("portalWelcomeSubtitle").innerText = `Manage visits for account linked to +1 ${appState.activePatient.phone}`;
        document.getElementById("portalUserName").innerText = appState.activePatient.name;
        
        // Render panels
        renderPatientPortal();
    } else {
        authBody.style.display = "block";
        mainBody.style.display = "none";
        userBadge.style.display = "none";
        
        document.getElementById("portalWelcomeTitle").innerText = `Patient Health Portal`;
        document.getElementById("portalWelcomeSubtitle").innerText = `Sign in with phone number for demo evaluation`;
    }
}

function switchPortalTab(tabName, event) {
    // Tab toggles
    document.querySelectorAll(".portal-sidebar-nav .portal-nav-btn").forEach(btn => {
        btn.classList.remove("active");
    });
    if (event) {
        event.currentTarget.classList.add("active");
    }
    
    // Pane toggles
    document.querySelectorAll(".portal-content-pane .portal-pane").forEach(pane => {
        pane.classList.remove("active");
    });
    
    const targetPaneId = `portalPane${tabName.charAt(0).toUpperCase() + tabName.slice(1)}`;
    const targetPane = document.getElementById(targetPaneId);
    if (targetPane) {
        targetPane.classList.add("active");
    }
}

function renderPatientPortal() {
    if (!appState.activePatient) return;
    
    const phone = appState.activePatient.phone;
    
    // Filter active patient appointments
    const myAppts = appState.appointments.filter(appt => appptMatchesPhone(appt.patientPhone, phone));
    
    // Splits upcoming vs past
    const todayStr = new Date().toISOString().split('T')[0];
    const upcoming = myAppts.filter(appt => appt.date >= todayStr && appt.status !== 'cancelled');
    const past = myAppts.filter(appt => appt.date < todayStr || appt.status === 'cancelled');

    // 1. Upcoming Appointments Table
    const upcomingBody = document.getElementById("portalUpcomingApptsTableBody");
    if (upcoming.length === 0) {
        upcomingBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">No upcoming appointments scheduled.</td></tr>`;
    } else {
        upcomingBody.innerHTML = upcoming.map(appt => `
            <tr>
                <td><strong>${appt.doctorName}</strong></td>
                <td>${appt.department}</td>
                <td>${appt.date} @ ${appt.slot}</td>
                <td><span class="status-indicator ${appt.status}">${appt.status}</span></td>
                <td>
                    <div class="portal-action-btns">
                        <button class="btn-table-action" onclick="rescheduleAppointmentFromPortal('${appt.id}')">Reschedule</button>
                        <button class="btn-table-action danger" onclick="cancelAppointmentFromPortal('${appt.id}')">Cancel Visit</button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    // 2. History Table
    const historyBody = document.getElementById("portalHistoryApptsTableBody");
    if (past.length === 0) {
        historyBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">No historical treatment logs found.</td></tr>`;
    } else {
        historyBody.innerHTML = past.map(appt => `
            <tr>
                <td><strong>${appt.doctorName}</strong></td>
                <td>${appt.department}</td>
                <td>${appt.date}</td>
                <td>${appt.reason || 'General health consultation checkup'}</td>
                <td>
                    <button class="btn-table-action" onclick="downloadPortalReceipt('${appt.id}')">
                        <i data-lucide="download" style="width:0.8rem; height:0.8rem; vertical-align:middle; margin-right:4px;"></i> Receipt
                    </button>
                </td>
            </tr>
        `).join('');
    }

    // 3. Prescriptions Table
    const rxBody = document.getElementById("portalPrescriptionsTableBody");
    const activeRx = [
        { date: "2026-06-14", doctor: "Dr. Sarah Jenkins", meds: "Amoxicillin 500mg, Advil 200mg", instructions: "Amox: Twice daily after meals. Advil: As needed for pain.", status: "Active" },
        { date: "2026-04-12", doctor: "Dr. Aris Thorne", meds: "Lipitor 20mg", instructions: "Once daily before bedtime.", status: "Refill Due" }
    ];
    rxBody.innerHTML = activeRx.map(rx => `
        <tr>
            <td>${rx.date}</td>
            <td><strong>${rx.doctor}</strong></td>
            <td>${rx.meds}</td>
            <td>${rx.instructions}</td>
            <td>
                <span class="status-indicator ${rx.status === 'Active' ? 'approved' : 'pending'}">${rx.status}</span>
            </td>
        </tr>
    `).join('');

    // 4. Lab Reports Table
    const reportsBody = document.getElementById("portalReportsTableBody");
    const reports = [
        { date: "2026-06-14", name: "Complete Hemogram Profile", doc: "Dr. Sarah Jenkins", summary: "All markers within normal limits. Hemoglobin: 14.2 g/dL." },
        { date: "2026-04-12", name: "Lipid Profile & Glucose Test", doc: "Dr. Aris Thorne", summary: "Total Cholesterol: 195 mg/dL (Borderline). Blood Sugar: 95 mg/dL." }
    ];
    reportsBody.innerHTML = reports.map(rep => `
        <tr>
            <td>${rep.date}</td>
            <td><strong>${rep.name}</strong></td>
            <td>${rep.doc}</td>
            <td>${rep.summary}</td>
            <td>
                <button class="btn-table-action" onclick="simulateReportDownload('${rep.name}')">
                    <i data-lucide="file-text" style="width:0.8rem; height:0.8rem; vertical-align:middle; margin-right:4px;"></i> Download PDF
                </button>
            </td>
        </tr>
    `).join('');

    lucide.createIcons();
}

// Phone helper to bypass format matches
function appptMatchesPhone(ph1, ph2) {
    const clean = p => p.replace(/\D/g, '');
    return clean(ph1) === clean(ph2);
}

function cancelAppointmentFromPortal(apptId) {
    if (confirm("Are you sure you want to cancel this clinic appointment?")) {
        const appt = appState.appointments.find(a => a.id === apptId);
        if (appt) {
            appt.status = "cancelled";
            showToast("Appointment Cancelled", `Your booking ${apptId} has been cancelled successfully.`, "info");
            
            // Sync
            renderPatientPortal();
            refreshAdminStats();
            renderAdminAppointments();
        }
    }
}

function rescheduleAppointmentFromPortal(apptId) {
    openBookingModal();
    const appt = appState.appointments.find(a => a.id === apptId);
    if (appt) {
        // Preset select boxes
        const specSelect = document.getElementById("bookSpecialitySelect");
        specSelect.value = appt.department;
        handleBookDeptChanged();
        
        const docSelect = document.getElementById("bookDoctorSelect");
        docSelect.value = appt.doctorId;
        handleBookDocChanged();
        
        // Remove original appt when rescheduled
        appState.appointments = appState.appointments.filter(a => a.id !== apptId);
        
        showToast("Rescheduling Session", "Please select a new date and time slot below.", "info");
    }
}

function downloadPortalReceipt(apptId) {
    showToast("Receipt Download Started", `Billing document for ${apptId} generated. Saved to Downloads.`, "success");
}

function simulateReportDownload(reportName) {
    showToast("Report Download Started", `Downloading PDF copy for ${reportName}.`, "success");
}

// ================= CLINIC ADMIN DASHBOARD (REAL-TIME OPERATION CONTROL) =================

function switchAdminTab(tabName, event) {
    // Sidebar nav toggles
    document.querySelectorAll(".admin-sidebar .admin-nav-btn").forEach(btn => {
        btn.classList.remove("active");
    });
    if (event) {
        event.currentTarget.classList.add("active");
    }
    
    // Pane toggles
    document.querySelectorAll(".admin-content-pane .admin-pane").forEach(pane => {
        pane.classList.remove("active");
    });
    
    const targetPaneId = `adminPane${tabName.charAt(0).toUpperCase() + tabName.slice(1)}`;
    const targetPane = document.getElementById(targetPaneId);
    if (targetPane) {
        targetPane.classList.add("active");
    }
}

function refreshAdminStats() {
    document.getElementById("adminStatTotalBookings").innerText = appState.appointments.length;
    document.getElementById("adminStatActiveDoctors").innerText = appState.doctors.length;
    document.getElementById("adminStatPharmacyOrders").innerText = appState.pharmacyInquiries.length;
    document.getElementById("adminStatPendingBookings").innerText = appState.appointments.filter(a => a.status === 'pending').length;

    // Small recent pharmacy refills preview
    const tbody = document.getElementById("adminRecentRefillTableBody");
    const recentRx = appState.pharmacyInquiries.slice(0, 3);
    if (recentRx.length === 0) {
        tbody.innerHTML = `<tr><td colspan="3" style="text-align:center; color:var(--text-muted);">No inquiries active.</td></tr>`;
    } else {
        tbody.innerHTML = recentRx.map(rx => `
            <tr>
                <td><strong>${rx.patientName}</strong></td>
                <td style="font-size:0.8rem; max-width:150px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${rx.fileName}</td>
                <td><span class="status-indicator ${rx.status}">${rx.status}</span></td>
            </tr>
        `).join('');
    }
}

function renderAdminAppointments() {
    const tbody = document.getElementById("adminAppointmentsTableBody");
    if (appState.appointments.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:2rem; color:var(--text-muted);">No clinical bookings catalogued.</td></tr>`;
        return;
    }
    
    tbody.innerHTML = appState.appointments.map(appt => `
        <tr>
            <td><strong>${appt.id}</strong></td>
            <td>
                <div><strong>${appt.patientName}</strong></div>
                <span style="font-size:0.75rem; color:var(--text-muted);">${appt.patientPhone}</span>
            </td>
            <td>${appt.doctorName} (${appt.department})</td>
            <td>
                <div>${appt.date}</div>
                <span style="font-size:0.8rem; color:var(--primary); font-weight:600;">${appt.slot}</span>
            </td>
            <td><span class="status-indicator ${appt.status}">${appt.status}</span></td>
            <td>
                <div class="portal-action-btns">
                    ${appt.status === 'pending' ? `
                        <button class="btn-table-action" style="color:var(--success); border-color:var(--success);" onclick="adminApproveAppointment('${appt.id}')">Approve</button>
                        <button class="btn-table-action danger" onclick="adminRejectAppointment('${appt.id}')">Reject</button>
                    ` : ''}
                    <button class="btn-table-action" onclick="adminRescheduleAppointment('${appt.id}')">Reschedule</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function adminApproveAppointment(apptId) {
    const appt = appState.appointments.find(a => a.id === apptId);
    if (appt) {
        appt.status = "approved";
        showToast("Appointment Approved", `Booking ${apptId} has been marked approved. Reminders dispatched.`, "success");
        
        // Sync
        renderAdminAppointments();
        refreshAdminStats();
        if (appState.activePatient && appptMatchesPhone(appState.activePatient.phone, appt.patientPhone)) {
            renderPatientPortal();
        }
    }
}

function adminRejectAppointment(apptId) {
    const appt = appState.appointments.find(a => a.id === apptId);
    if (appt) {
        appt.status = "cancelled";
        showToast("Appointment Rejected", `Booking ${apptId} was declined by the administrator.`, "danger");
        
        // Sync
        renderAdminAppointments();
        refreshAdminStats();
        if (appState.activePatient && appptMatchesPhone(appState.activePatient.phone, appt.patientPhone)) {
            renderPatientPortal();
        }
    }
}

function adminRescheduleAppointment(apptId) {
    const appt = appState.appointments.find(a => a.id === apptId);
    if (appt) {
        const newDate = prompt("Enter Reschedule Date (YYYY-MM-DD):", appt.date);
        const newTime = prompt("Enter Reschedule Time Slot:", appt.slot);
        
        if (newDate && newTime) {
            appt.date = newDate;
            appt.slot = newTime;
            appt.status = "approved"; // Automatically approve on rescheduled
            
            showToast("Reschedule Confirmed", `Appointment ${apptId} rescheduled to ${newDate} @ ${newTime}.`, "success");
            
            // Sync
            renderAdminAppointments();
            refreshAdminStats();
            if (appState.activePatient && appptMatchesPhone(appState.activePatient.phone, appt.patientPhone)) {
                renderPatientPortal();
            }
        }
    }
}

function renderAdminDoctors() {
    const tbody = document.getElementById("adminDoctorsTableBody");
    tbody.innerHTML = appState.doctors.map(d => `
        <tr>
            <td>
                <div style="display:flex; align-items:center; gap:0.5rem;">
                    <img src="${d.image}" alt="${d.name}" style="width:35px; height:35px; border-radius:50%; object-fit:cover;">
                    <strong>${d.name}</strong>
                </div>
            </td>
            <td>${d.speciality}</td>
            <td style="font-size:0.8rem; max-width:200px;">${d.qualifications}</td>
            <td><strong>$${d.fee}</strong></td>
            <td>${d.hours}</td>
            <td>
                <span class="status-indicator ${d.availableToday ? 'approved' : 'pending'}">
                    ${d.availableToday ? 'Active duty' : 'Off duty'}
                </span>
            </td>
            <td>
                <button class="btn-table-action" onclick="toggleDoctorDuty('${d.id}')">Toggle Duty</button>
            </td>
        </tr>
    `).join('');
}

function toggleDoctorDuty(docId) {
    const doc = appState.doctors.find(d => d.id === docId);
    if (doc) {
        doc.availableToday = !doc.availableToday;
        showToast("Duty Status Changed", `${doc.name} status is now ${doc.availableToday ? 'On Duty' : 'Off Duty'}.`, "info");
        
        // Sync
        renderAdminDoctors();
        renderDoctors("all");
    }
}

function openAddDoctorFormModal() {
    document.getElementById("addDoctorModal").style.display = "flex";
}

function closeAddDoctorFormModal() {
    document.getElementById("addDoctorModal").style.display = "none";
}

function handleNewDoctorSubmit(event) {
    event.preventDefault();
    const name = document.getElementById("newDocName").value.trim();
    const dept = document.getElementById("newDocDept").value;
    const fee = parseFloat(document.getElementById("newDocFee").value);
    const qual = document.getElementById("newDocQual").value.trim();
    const hours = document.getElementById("newDocHours").value.trim();
    const lang = document.getElementById("newDocLanguages").value.trim();
    const daysStr = document.getElementById("newDocDays").value.trim();
    
    const daysArr = daysStr.split(',').map(d => d.trim());
    
    const newDoc = {
        id: `doc-${appState.doctors.length + 1}`,
        name: name,
        speciality: dept,
        qualifications: qual,
        fee: fee,
        languages: lang,
        hours: hours,
        dutyDays: daysArr,
        availableToday: true,
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80" // Default doc placeholder
    };
    
    appState.doctors.push(newDoc);
    closeAddDoctorFormModal();
    document.getElementById("addDoctorForm").reset();
    
    showToast("Specialist Registered", `${name} added to clinical registry catalog successfully.`, "success");
    
    // Sync
    renderAdminDoctors();
    renderDoctors("all");
    refreshAdminStats();
}

function renderAdminPharmacyInquiries() {
    const tbody = document.getElementById("adminPharmacyOrdersTableBody");
    if (appState.pharmacyInquiries.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:2rem; color:var(--text-muted);">No pharmacy inquiries recorded.</td></tr>`;
        return;
    }
    
    tbody.innerHTML = appState.pharmacyInquiries.map(rx => `
        <tr>
            <td><strong>${rx.id}</strong></td>
            <td>
                <div><strong>${rx.patientName}</strong></div>
                <span style="font-size:0.75rem; color:var(--text-muted);">${rx.patientPhone}</span>
            </td>
            <td style="font-size:0.85rem; color:var(--primary); font-weight:600;">
                <i data-lucide="file-text" style="width:0.85rem; height:0.85rem; vertical-align:middle; margin-right:4px;"></i>
                ${rx.fileName}
            </td>
            <td>${rx.dateSubmitted}</td>
            <td><span class="status-indicator ${rx.status}">${rx.status}</span></td>
            <td>
                <div class="portal-action-btns">
                    ${rx.status === 'pending' ? `
                        <button class="btn-table-action" style="color:var(--success); border-color:var(--success);" onclick="adminApprovePharmacyOrder('${rx.id}')">Approve Delivery</button>
                        <button class="btn-table-action danger" onclick="adminRejectPharmacyOrder('${rx.id}')">Decline</button>
                    ` : '<span style="color:var(--text-muted); font-size:0.8rem;">Processed</span>'}
                </div>
            </td>
        </tr>
    `).join('');
    
    lucide.createIcons();
}

function adminApprovePharmacyOrder(rxId) {
    const rx = appState.pharmacyInquiries.find(r => r.id === rxId);
    if (rx) {
        rx.status = "approved";
        showToast("Refill Dispatch Approved", `Pharmacy order ${rxId} approved for packaging & courier dispatch.`, "success");
        
        // Sync
        renderAdminPharmacyInquiries();
        refreshAdminStats();
    }
}

function adminRejectPharmacyOrder(rxId) {
    const rx = appState.pharmacyInquiries.find(r => r.id === rxId);
    if (rx) {
        rx.status = "cancelled";
        showToast("Pharmacy Order Declined", `Inquiry ${rxId} rejected due to prescription validation issues.`, "danger");
        
        // Sync
        renderAdminPharmacyInquiries();
        refreshAdminStats();
    }
}

function renderAdminPatientsTable() {
    const tbody = document.getElementById("adminPatientsTableBody");
    
    // Group appointments by patient name to render patient base
    const patients = [
        { id: "CP-8849", name: "Jane Doe", phone: "9876543210", regDate: "2026-04-10", meds: "Amoxicillin, Advil, Lipitor", historyCount: 3 },
        { id: "CP-4401", name: "Robert Miller", phone: "512-555-0812", regDate: "2026-05-18", meds: "Glucophage 500mg", historyCount: 1 },
        { id: "CP-1290", name: "Helena Carter", phone: "512-555-4921", regDate: "2026-06-01", meds: "None", historyCount: 0 }
    ];
    
    tbody.innerHTML = patients.map(p => `
        <tr>
            <td><strong>${p.id}</strong></td>
            <td><strong>${p.name}</strong></td>
            <td>${p.phone}</td>
            <td>${p.regDate}</td>
            <td><span style="font-size:0.8rem; font-weight:600;">${p.meds}</span></td>
            <td>
                <span class="status-indicator approved" style="font-size:0.8rem;">
                    ${p.historyCount} Sessions
                </span>
            </td>
        </tr>
    `).join('');
}

// ================= TESTIMONIALS SLIDER =================

let testimonialIndex = 0;
let testimonialTimer = null;

function initTestimonials() {
    jumpToTestimonial(0);
    startTestimonialAutoPlay();
}

function jumpToTestimonial(index) {
    testimonialIndex = index;
    const slider = document.getElementById("testimonialsSlider");
    const dots = document.querySelectorAll("#testimonialsNav .testimonial-dot");
    
    slider.style.transform = `translateX(-${index * 100}%)`;
    
    dots.forEach((dot, idx) => {
        if (idx === index) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }
    });
}

function startTestimonialAutoPlay() {
    if (testimonialTimer) clearInterval(testimonialTimer);
    testimonialTimer = setInterval(() => {
        testimonialIndex = (testimonialIndex + 1) % 3;
        jumpToTestimonial(testimonialIndex);
    }, 6000);
}

// ================= STATS COUNTER ANIMATION =================

function initStatsCounters() {
    // Animate stats cards on About panel load
    animateCounter("count-patients", 0, 25200, 2000);
    animateCounter("count-treatments", 0, 18450, 2500);
}

function animateCounter(elementId, start, end, duration) {
    const obj = document.getElementById(elementId);
    if (!obj) return;
    
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start).toLocaleString() + "+";
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// ================= LIGHTBOX GALLERY =================

function openLightbox(imgUrl, caption) {
    const lightbox = document.getElementById("lightboxModal");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    
    lightboxImg.src = imgUrl;
    lightboxCaption.innerText = caption;
    lightbox.style.display = "flex";
}

function closeLightboxModal() {
    document.getElementById("lightboxModal").style.display = "none";
}

// ================= FLOATING TOAST NOTIFICATIONS =================

function showToast(title, message, type = "success") {
    const container = document.getElementById("toastContainer");
    
    // Choose icon based on type
    let iconName = "check-circle";
    if (type === "warning") iconName = "alert-triangle";
    if (type === "danger") iconName = "alert-circle";
    if (type === "info") iconName = "info";
    
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    toast.innerHTML = `
        <div class="toast-icon">
            <i data-lucide="${iconName}"></i>
        </div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
    `;
    
    container.appendChild(toast);
    lucide.createIcons();
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        toast.style.animation = "fadeOut 0.5s ease forwards";
        setTimeout(() => {
            toast.remove();
        }, 500);
    }, 5000);
}

// Contact map simulator
function simulateGoogleMapsDirections() {
    window.open("https://www.google.com/maps/dir/?api=1&destination=30.2672,-97.7431", "_blank");
    showToast("Map Routing Launched", "Google Maps directions opened in a new tab.", "info");
}

function triggerNewsletterToast() {
    showToast("Subscribed", "Thank you for subscribing to CarePlus Clinic health notifications newsletter.", "success");
}
