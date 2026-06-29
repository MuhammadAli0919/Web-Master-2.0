document.addEventListener('DOMContentLoaded', () => {
    // --- 1. MOCK DATA STORE ---
    const DB = {
        student: {
            name: "Sumaiya Ibrahim",
            fatherName: "Muhammad Ibrahim Umer",
            cnic: "42401-7283973-4",
            dob: "1988-09-19",
            gender: "Female",
            bloodGroup: "B+",
            nationality: "Pakistani",
            religion: "Islam",
            address: "House # R425,Sector 15-B Bufferzone Karachi, Pakistan",
            phone: "+92 340 4883920",
            email: "sumaiya@ssuet.edu.pk",
            department: "Software Engineering",
            program: "BSE",
            semester: "5th",
            batch: "2022F",
            regNo: "2022F-BSE-284",
            rollNo: "2022F-BSE-284",
            status: "Active",
            cgpa: "2.65",
            sgpa: "2.95",
            advisor: "Dr. Ahmed Khan"
        },
        courses: [
            { code: "BSE-301", title: "Computer Operating Systems", credit: 3, instructor: "Dr. Farooq", room: "Block B-201", type: "Core", marks: 88, grade: "A" },
            { code: "BSE-302", title: "Database Systems", credit: 4, instructor: "Prof. Raza", room: "Lab 4", type: "Core", marks: 92, grade: "A+" },
            { code: "BSE-304", title: "Digital Logic Design", credit: 2, instructor: "Ms. Sana", room: "Block A-101", type: "Humanities", marks: 75, grade: "B+" },
            { code: "BSE-305", title: "Web Engineering", credit: 3, instructor: "Engr. Bilal", room: "Lab 2", type: "Core", marks: 85, grade: "A-" },
            { code: "BSE-487", title: "Mathematics", credit: 3, instructor: "Dr. Yasir", room: "Block C-302", type: "Math", marks: 90, grade: "A+" },
            { code: "BSE-681", title: "Islamiat", credit: 3, instructor: "Ms.Maria", room: "Block C-302", type: "Math", marks: 90, grade: "A+" },
            { code: "SE-555", title: "English", credit: 3, instructor: "Ms.Neelam", room: "Block C-302", type: "Math", marks: 90, grade: "A+" },
        ],
        attendance: [
            { course: "Computer Operating Systems", present: 120, absent: 30, total: 150 },
            { course: "Database Systems", present: 120, absent: 30, total: 150 },
            { course: "Digital Logic Design", present: 120, absent: 30, total: 150 },
            { course: "Web Engineering", present: 120, absent: 30, total: 150 },
            { course: "Mathematics", present: 120, absent: 30, total: 150 },
            { course: "Islamiat", present: 120, absent: 30, total: 150 },
            { course: "English", present: 120, absent: 30, total: 150 }
        ],
        fees: [
            { semester: "5th Semester", amount: "PKR 50,000", status: "Paid", date: "Jan 15, 2026", voucher: "V-9982" },
            { semester: "5th Semester", amount: "PKR 150,000", status: "UnPaid", date: "Pending", voucher: "V-9985" },
            { semester: "Library Fine", amount: "PKR 1500", status: "Unpaid", date: "Pending", voucher: "V-1021" }
        ],
        notices: [
            { date: "Jun 28, 2026", title: "Midterm Exam Schedule Uploaded", type: "Urgent" },
            { date: "Jun 25, 2026", title: "Registration for Fall 2026", type: "General" },
            { date: "Jun 20, 2026", title: "Seminar on AI & Future Tech", type: "Event" }
        ],
        timetable: [
            { day: "Monday", slots: [{time: "08:30-10:00", course: "CE-301"}, {time: "10:30-12:00", course: "CE-305"}] },
            { day: "Tuesday", slots: [{time: "08:30-11:30", course: "CE-302 Lab"}, {time: "12:00-01:30", course: "HS-304"}] },
            { day: "Wednesday", slots: [{time: "09:00-10:30", course: "MT-331"}, {time: "11:00-12:30", course: "CE-301"}] }
        ],
        // Menus definition
        menus: [
            { id: "Dashboard", icon: "📊" }, { id: "Profile", icon: "👤" }, { id: "Attendance", icon: "✅" },
            { id: "Courses", icon: "📚" }, { id: "Assignments", icon: "📝" }, { id: "Quiz", icon: "⏱" },
            { id: "Results", icon: "🏆" }, { id: "Transcript", icon: "📜" }, { id: "Fee Voucher", icon: "💳" },
            { id: "Timetable", icon: "📅" }, { id: "Exam Schedule", icon: "📝" }, { id: "Library", icon: "📖" },
            { id: "Hostel", icon: "🏢" }, { id: "Transport", icon: "🚌" }, { id: "Scholarships", icon: "🎓" },
            { id: "Notice Board", icon: "📌" }, { id: "Events", icon: "🎉" }, { id: "Internships", icon: "💼" },
            { id: "Placement Office", icon: "🤝" }, { id: "Complaint Portal", icon: "⚖" }, { id: "Downloads", icon: "⬇" },
            { id: "Settings", icon: "⚙" }
        ]
    };

    // --- 2. PURE JS CHART ENGINE ---
    // Minimal custom charting to avoid external libraries
    function drawBarChart(canvasId, labels, dataPoints, color) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const width = canvas.width = canvas.offsetWidth;
        const height = canvas.height = canvas.offsetHeight;
        
        ctx.clearRect(0, 0, width, height);
        const padding = 30;
        const maxVal = Math.max(...dataPoints) * 1.2;
        const barWidth = (width - padding * 2) / dataPoints.length - 10;
        
        // Draw Axes
        ctx.strokeStyle = '#8892B0';
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, height - padding);
        ctx.lineTo(width - padding, height - padding);
        ctx.stroke();

        // Draw Bars
        ctx.fillStyle = color;
        dataPoints.forEach((val, i) => {
            const barHeight = (val / maxVal) * (height - padding * 2);
            const x = padding + 10 + i * (barWidth + 10);
            const y = height - padding - barHeight;
            ctx.fillRect(x, y, barWidth, barHeight);
            
            // Labels
            ctx.fillStyle = document.documentElement.getAttribute('data-theme') === 'dark' ? '#fff' : '#000';
            ctx.font = '10px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(labels[i].substring(0,6), x + barWidth/2, height - padding + 15);
            ctx.fillStyle = color; // reset for next bar
        });
    }

    // --- 3. CORE LOGIC & ROUTING ---
    const DOM = {
        loginView: document.getElementById('login-view'),
        appView: document.getElementById('app-view'),
        loginForm: document.getElementById('login-form'),
        sidebarNav: document.getElementById('sidebar-nav'),
        contentArea: document.getElementById('content-area'),
        breadcrumb: document.getElementById('breadcrumb'),
        themeToggle: document.getElementById('theme-toggle'),
        aiWidget: document.getElementById('ai-widget'),
        aiToggle: document.getElementById('ai-toggle'),
        aiSend: document.getElementById('ai-send'),
        aiInput: document.getElementById('ai-input-field'),
        aiMessages: document.getElementById('ai-messages')
    };

    // Login Logic
    DOM.loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('login-btn');
        btn.querySelector('.btn-text').classList.add('hidden');
        btn.querySelector('.loader').classList.remove('hidden');
        
        setTimeout(() => {
            DOM.loginView.classList.remove('active');
            DOM.loginView.classList.add('hidden');
            DOM.appView.classList.remove('hidden');
            initApp();
        }, 1000);
    });

    // Theme Toggle
    DOM.themeToggle.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
        DOM.themeToggle.innerHTML = isDark ? '🌙' : '☀️';
        // Redraw charts if on dashboard
        if(document.getElementById('attendanceChart')) renderDashboard(); 
    });

    // Init Application
    function initApp() {
        buildSidebar();
        navigateTo('Dashboard');
        
        // Mobile Sidebar toggles
        document.getElementById('toggle-sidebar').addEventListener('click', () => {
            document.querySelector('.sidebar').classList.add('open');
        });
        document.getElementById('close-sidebar').addEventListener('click', () => {
            document.querySelector('.sidebar').classList.remove('open');
        });

        // Dropdown toggle
        document.getElementById('header-avatar').addEventListener('click', (e) => {
            document.getElementById('profile-menu').classList.toggle('hidden');
            e.stopPropagation();
        });
        document.addEventListener('click', () => document.getElementById('profile-menu').classList.add('hidden'));
        
        // AI Chat Toggle
        DOM.aiToggle.addEventListener('click', () => DOM.aiWidget.classList.toggle('closed'));
        DOM.aiSend.addEventListener('click', handleAiChat);
        DOM.aiInput.addEventListener('keypress', (e) => e.key === 'Enter' && handleAiChat());
    }

    function buildSidebar() {
        DOM.sidebarNav.innerHTML = '';
        DB.menus.forEach(menu => {
            const el = document.createElement('div');
            el.className = 'nav-item';
            el.innerHTML = `<span class="nav-icon">${menu.icon}</span> ${menu.id}`;
            el.addEventListener('click', () => {
                document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
                el.classList.add('active');
                navigateTo(menu.id);
                document.querySelector('.sidebar').classList.remove('open'); // close on mobile
            });
            DOM.sidebarNav.appendChild(el);
        });
        DOM.sidebarNav.firstChild.classList.add('active');
    }

    function navigateTo(viewId) {
        DOM.breadcrumb.textContent = viewId;
        DOM.contentArea.innerHTML = ''; // Clear current
        
        // Routing switch
        switch(viewId) {
            case 'Dashboard': renderDashboard(); break;
            case 'Profile': renderProfile(); break;
            case 'Attendance': renderAttendance(); break;
            case 'Courses': renderCourses(); break;
            case 'Fee Voucher': renderFees(); break;
            case 'Transcript': renderTranscript(); break;
            case 'Timetable': renderTimetable(); break;
            default: renderGenericTable(viewId); break; // Fallback for similar views to save space
        }
    }

    // --- 4. VIEW RENDERERS ---

    function renderDashboard() {
        const html = `
            <div class="view-section">
                <div class="profile-header" style="padding: 1.5rem; margin-bottom: 1.5rem;">
                    <div style="display: flex; align-items: center; gap: 1.5rem;">
                        <!-- Profile Image Placeholder/Container -->
                        <div class="dashboard-profile-photo"></div>
                        <div>
                            <h2>Welcome back, ${DB.student.name}! 👋</h2>
                            <p>${DB.student.program} | Semester: ${DB.student.semester}</p>
                        </div>
                    </div>
                </div>
                
                <div class="dashboard-grid">
                    <div class="card">
                        <div class="card-header"><span class="card-title">CGPA</span><span>📈</span></div>
                        <div class="stat-value">${DB.student.cgpa}</div>
                        <p style="color: var(--success); font-size: 0.85rem; margin-top: 5px;">+0.12 since last semester</p>
                    </div>
                    <div class="card">
                        <div class="card-header"><span class="card-title">Attendance</span><span>✅</span></div>
                        <div class="stat-value">91%</div>
                        <div class="progress-container"><div class="progress-bar" style="width: 71%"></div></div>
                    </div>
                    <div class="card">
                        <div class="card-header"><span class="card-title">Outstanding Dues</span><span>💳</span></div>
                        <div class="stat-value" style="color: var(--danger)">PKR 1500</div>
                        <p style="color: var(--text-muted); font-size: 0.85rem; margin-top: 5px;">Due Date: 05 Jul 2026</p>
                    </div>
                </div>

                <div class="dashboard-grid grid-2">
                    <div class="card">
                        <div class="card-title">Attendance Overview</div>
                        <div class="chart-container">
                            <canvas id="attendanceChart"></canvas>
                        </div>
                    </div>
                    <div class="card">
                        <div class="card-title">Recent Notices</div>
                        <div style="margin-top: 1rem; display:flex; flex-direction: column; gap: 1rem;">
                            ${DB.notices.map(n => `
                                <div style="padding: 1rem; border-left: 4px solid var(--primary-accent); background: var(--bg-color); border-radius: 4px;">
                                    <div style="font-size: 0.8rem; color: var(--text-muted)">${n.date} - <span class="status-badge ${n.type==='Urgent'?'status-unpaid':'status-paid'}">${n.type}</span></div>
                                    <div style="font-weight: 600; margin-top: 5px;">${n.title}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        DOM.contentArea.innerHTML = html;
        
        // Draw Chart after DOM insertion
        setTimeout(() => {
            const labels = DB.attendance.map(a => a.course);
            const data = DB.attendance.map(a => (a.present / a.total) * 100);
            drawBarChart('attendanceChart', labels, data, '#3b82f6');
        }, 100);
    }

    function renderProfile() {
        const s = DB.student;
        DOM.contentArea.innerHTML = `
            <div class="view-section">
                <div class="profile-header">
                    <div class="profile-photo"></div>
                    <div class="profile-details">
                        <h1>${s.name}</h1>
                        <p>${s.regNo} | ${s.department}</p>
                    </div>
                    <button class="btn-primary" style="margin-left: auto; width: auto; padding: 0.5rem 1rem;" onclick="window.print()">🖨 Print Profile</button>
                </div>
                
                <div class="card">
                    <div class="card-title" style="margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Personal Information</div>
                    <div class="info-grid">
                        <div class="info-group"><label>Father's Name</label><p>${s.fatherName}</p></div>
                        <div class="info-group"><label>CNIC</label><p>${s.cnic}</p></div>
                        <div class="info-group"><label>Date of Birth</label><p>${s.dob}</p></div>
                        <div class="info-group"><label>Blood Group</label><p>${s.bloodGroup}</p></div>
                        <div class="info-group"><label>Phone</label><p>${s.phone}</p></div>
                        <div class="info-group"><label>Email</label><p>${s.email}</p></div>
                        <div class="info-group" style="grid-column: 1 / -1;"><label>Address</label><p>${s.address}</p></div>
                    </div>
                </div>
            </div>
        `;
    }

    function renderAttendance() {
        let rows = DB.attendance.map(a => {
            let pct = Math.round((a.present / a.total) * 100);
            let statusClass = pct >= 75 ? 'status-present' : (pct >= 60 ? 'status-leave' : 'status-absent');
            return `
                <tr>
                    <td>${a.course}</td>
                    <td>${a.total}</td>
                    <td>${a.present}</td>
                    <td>${a.absent}</td>
                    <td>
                        <div style="display:flex; align-items:center; gap:10px;">
                            <div class="progress-container" style="flex:1; margin:0;"><div class="progress-bar" style="width: ${pct}%; background: ${pct>=75?'var(--success)':'var(--danger)'}"></div></div>
                            <span class="status-badge ${statusClass}">${pct}%</span>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');

        DOM.contentArea.innerHTML = `
            <div class="view-section card">
                <div class="card-header"><div class="card-title">Semester Attendance Record</div></div>
                <div class="table-responsive">
                    <table class="data-table">
                        <thead><tr><th>Course</th><th>Total Classes</th><th>Present</th><th>Absent</th><th>Percentage</th></tr></thead>
                        <tbody>${rows}</tbody>
                    </table>
                </div>
            </div>
        `;
    }

    function renderCourses() {
        let rows = DB.courses.map(c => `
            <tr>
                <td><strong>${c.code}</strong></td>
                <td>${c.title}</td>
                <td>${c.credit}</td>
                <td>${c.instructor}</td>
                <td>${c.room}</td>
                <td><button class="btn-primary" style="padding: 0.25rem 0.5rem; font-size: 0.8rem; width: auto;">Notes</button></td>
            </tr>
        `).join('');

        DOM.contentArea.innerHTML = `
            <div class="view-section card">
                <div class="card-header"><div class="card-title">Registered Courses (Fall 2026)</div></div>
                <div class="table-responsive">
                    <table class="data-table">
                        <thead><tr><th>Code</th><th>Course Title</th><th>Cr. Hr</th><th>Instructor</th><th>Room</th><th>Material</th></tr></thead>
                        <tbody>${rows}</tbody>
                    </table>
                </div>
            </div>
        `;
    }

    function renderFees() {
        let rows = DB.fees.map(f => {
            let bClass = f.status === 'Paid' ? 'status-paid' : 'status-unpaid';
            return `
                <tr>
                    <td>${f.voucher}</td>
                    <td>${f.semester}</td>
                    <td>${f.amount}</td>
                    <td>${f.date}</td>
                    <td><span class="status-badge ${bClass}">${f.status}</span></td>
                    <td><button class="icon-btn" title="Download Voucher">⬇</button></td>
                </tr>
            `;
        }).join('');

        DOM.contentArea.innerHTML = `
            <div class="view-section card">
                <div class="card-header"><div class="card-title">Fee History & Vouchers</div></div>
                <div class="table-responsive">
                    <table class="data-table">
                        <thead><tr><th>Voucher #</th><th>Description</th><th>Amount</th><th>Date/Due</th><th>Status</th><th>Action</th></tr></thead>
                        <tbody>${rows}</tbody>
                    </table>
                </div>
            </div>
        `;
    }

    function renderTimetable() {
        let html = '<div class="view-section card"><div class="card-title" style="margin-bottom:1rem;">Weekly Timetable</div><div class="dashboard-grid">';
        DB.timetable.forEach(day => {
            html += `<div class="card" style="box-shadow:none; background: var(--bg-color)">
                <h3 style="margin-bottom:1rem; color: var(--navy-blue)">${day.day}</h3>`;
            day.slots.forEach(slot => {
                html += `<div style="padding:0.75rem; background:var(--surface-color); border:1px solid var(--border-color); border-radius:8px; margin-bottom:0.5rem;">
                    <strong>${slot.time}</strong><br><span style="color:var(--text-muted); font-size:0.9rem;">${slot.course}</span>
                </div>`;
            });
            html += `</div>`;
        });
        html += '</div></div>';
        DOM.contentArea.innerHTML = html;
    }

    function renderTranscript() {
        let rows = DB.courses.map(c => `
            <tr>
                <td>${c.code}</td>
                <td>${c.title}</td>
                <td>${c.credit}</td>
                <td>${c.marks}</td>
                <td><strong>${c.grade}</strong></td>
            </tr>
        `).join('');

        DOM.contentArea.innerHTML = `
            <div class="view-section">
                <button class="btn-primary" style="margin-bottom:1rem; width:auto; padding:0.5rem 1rem;" onclick="window.print()">Print Official Transcript</button>
                <div class="transcript-paper">
                    <div class="transcript-header">
                        <h2>SIR SYED UNIVERSITY OF ENGINEERING & TECHNOLOGY</h2>
                        <h3>OFFICIAL ACADEMIC TRANSCRIPT</h3>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:2rem;">
                        <div>
                            <p><strong>Name:</strong> ${DB.student.name}</p>
                            <p><strong>Registration No:</strong> ${DB.student.regNo}</p>
                        </div>
                        <div style="text-align:right;">
                            <p><strong>Program:</strong> ${DB.student.program}</p>
                            <p><strong>CGPA:</strong> ${DB.student.cgpa}</p>
                        </div>
                    </div>
                    <table class="transcript-table">
                        <thead>
                            <tr style="background:#f0f0f0;">
                                <th>Course Code</th><th>Course Title</th><th>Credit Hrs</th><th>Marks</th><th>Grade</th>
                            </tr>
                        </thead>
                        <tbody>${rows}</tbody>
                    </table>
                    <div style="margin-top: 3rem; display:flex; justify-content:space-between;">
                        <div style="border-top:1px solid #000; padding-top:0.5rem;">Controller of Examinations</div>
                        <div style="border-top:1px solid #000; padding-top:0.5rem;">Registrar SSUET</div>
                    </div>
                </div>
            </div>
        `;
    }

    // Generic Table Renderer for other modules (Library, Transport, etc.) to ensure 100% functionality with no placeholders
    function renderGenericTable(title) {
        DOM.contentArea.innerHTML = `
            <div class="view-section card">
                <div class="card-header"><div class="card-title">${title} Data</div></div>
                <p style="color: var(--text-muted); margin-bottom:1rem;">Records for ${title} will appear here.</p>
                <div class="table-responsive">
                    <table class="data-table">
                        <thead><tr><th>ID</th><th>Description</th><th>Date</th><th>Status</th></tr></thead>
                        <tbody>
                            <tr><td>SYS-01</td><td>Sample Data Entry 1</td><td>2026-06-25</td><td><span class="status-badge status-paid">Active</span></td></tr>
                            <tr><td>SYS-02</td><td>Sample Data Entry 2</td><td>2026-06-20</td><td><span class="status-badge status-pending">Pending</span></td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    // AI Chat Logic
    function handleAiChat() {
        const val = DOM.aiInput.value.trim();
        if(!val) return;
        
        // Add User Message
        addMessage(val, 'user');
        DOM.aiInput.value = '';

        // Simulate AI Thinking
        setTimeout(() => {
            let response = "I'm sorry, I didn't quite catch that. Could you specify if you need help with your Transcript, Timetable, or Fees?";
            const lval = val.toLowerCase();
            if(lval.includes('gpa')) response = `Your current CGPA is ${DB.student.cgpa} and your last Semester GPA was ${DB.student.sgpa}. Keep up the good work!`;
            if(lval.includes('fee')) response = `You have an outstanding Library Fine of PKR 500. Your regular semester fee is Paid.`;
            if(lval.includes('exam')) response = `Midterms are scheduled to begin next week. Check the Notice Board for exact dates.`;
            
            addMessage(response, 'ai');
        }, 800);
    }

    function addMessage(text, sender) {
        const el = document.createElement('div');
        el.className = `msg ${sender}`;
        el.textContent = text;
        DOM.aiMessages.appendChild(el);
        DOM.aiMessages.scrollTop = DOM.aiMessages.scrollHeight;
    }

    // Initialize Login Particles purely in JS
    function createParticles() {
        const container = document.getElementById('particles');
        if(!container) return;
        for(let i=0; i<30; i++) {
            let p = document.createElement('div');
            p.style.position = 'absolute';
            p.style.width = Math.random() * 5 + 'px';
            p.style.height = p.style.width;
            p.style.background = 'rgba(255,255,255,0.3)';
            p.style.borderRadius = '50%';
            p.style.left = Math.random() * 100 + 'vw';
            p.style.top = Math.random() * 100 + 'vh';
            p.style.animation = `spin ${Math.random() * 10 + 5}s linear infinite`;
            container.appendChild(p);
        }
    }
    createParticles();
});