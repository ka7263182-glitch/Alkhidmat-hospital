
        // Current date display in Urdu
        function updateDate() {
            const days = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];
            const months = ['جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون', 'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر'];
            
            const now = new Date();
            const dayName = days[now.getDay()];
            const date = now.getDate();
            const month = months[now.getMonth()];
            const year = now.getFullYear();
            
            const dateString = `آج ${dayName}، ${date} ${month} ${year} ہے`;
            document.getElementById('currentDate').innerHTML = dateString;
        }

        // Doctors data - In real scenario, this would come from a database
        const doctorsData = [
            {
                name: "ڈاکٹر محمد احمد",
                specialty: "کارڈیولوجسٹ (دل کے سپیشلسٹ)",
                available: true,
                timing: "صبح 9:00 بجے سے دوپہر 2:00 بجے تک",
                days: ["پیر", "بدھ", "جمعہ"]
            },
            {
                name: "ڈاکٹر فاطمہ بیگم",
                specialty: "گائنی کالوجسٹ (ماں بچے کی دیکھ بھال)",
                available: true,
                timing: "دوپہر 2:00 بجے سے شام 6:00 بجے تک",
                days: ["پیر", "منگل", "جمعرات"]
            },
            {
                name: "ڈاکٹر عبدالرحمان",
                specialty: "آرتھوپیڈک سرجن (ہڈیوں کا ڈاکٹر)",
                available: false,
                timing: "صبح 10:00 بجے سے دوپہر 1:00 بجے تک",
                days: ["منگل", "جمعہ"]
            },
            {
                name: "ڈاکٹر عائشہ Siddiqui",
                specialty: "پیڈیٹرکین (بچوں کے امراض)",
                available: true,
                timing: "صبح 9:00 بجے سے دوپہر 3:00 بجے تک",
                days: ["روزانہ"]
            },
            {
                name: "ڈاکٹر کامران خان",
                specialty: "جنرل سرجن",
                available: true,
                timing: "شام 6:00 بجے سے رات 9:00 بجے تک",
                days: ["پیر", "منگل", "بدھ", "جمعرات"]
            },
            {
                name: "ڈاکثر نائلہ پروین",
                specialty: "آنکھوں کے سپیشلسٹ",
                available: false,
                timing: "صبح 10:00 بجے سے دوپہر 2:00 بجے تک",
                days: ["منگل", "جمعہ"]
            },
            {
                name: "ڈاکٹر زبیر حسین",
                specialty: "میڈیسن سپیشلسٹ",
                available: true,
                timing: "دوپہر 12:00 بجے سے شام 5:00 بجے تک",
                days: ["روزانہ"]
            },
            {
                name: "ڈاکٹر حنا طارق",
                specialty: "ڈرمیٹولوجسٹ (جلد کے امراض)",
                available: true,
                timing: "صبح 11:00 بجے سے دوپہر 3:00 بجے تک",
                days: ["پیر", "جمعرات"]
            }
        ];

        // Check if doctor is available today
        function isDoctorAvailableToday(doctor) {
            const days = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];
            const today = days[new Date().getDay()];
            
            if (doctor.days.includes("روزانہ")) return true;
            return doctor.days.includes(today);
        }

        // Render doctors
        function renderDoctors() {
            const container = document.getElementById('doctorsList');
            const today = new Date().getDay();
            const days = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];
            const todayName = days[today];
            
            let html = '';
            
            doctorsData.forEach(doctor => {
                const isAvailable = isDoctorAvailableToday(doctor);
                const statusClass = isAvailable ? 'available' : 'not-available';
                const statusText = isAvailable ? 'دستیاب' : 'آج دستیاب نہیں';
                
                html += `
                    <div class="doctor-card">
                        <div class="doctor-name">${doctor.name}</div>
                        <div class="doctor-specialty">${doctor.specialty}</div>
                        <div class="availability-status ${statusClass}">
                            <span class="status-dot"></span>
                            <span>${statusText}</span>
                        </div>
                        <div class="timing">
                            <strong>وقت:</strong> ${doctor.timing}<br>
                            <strong>دن:</strong> ${doctor.days.join('، ')}
                        </div>
                    </div>
                `;
            });
            
            container.innerHTML = html;
        }

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            updateDate();
            renderDoctors();
            
            // Update every minute to keep availability current
            setInterval(() => {
                updateDate();
                renderDoctors();
            }, 60000);
        });

        // Add smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scroll.scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
