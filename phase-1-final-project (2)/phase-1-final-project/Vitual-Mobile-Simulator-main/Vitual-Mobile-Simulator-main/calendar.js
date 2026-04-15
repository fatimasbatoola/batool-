const calendarGrid = document.getElementById("calendar-grid");
        const monthYear = document.getElementById("month-year");
        const prevMonthButton = document.getElementById("prev-month");
        const nextMonthButton = document.getElementById("next-month");

        let currentDate = new Date();

        function renderCalendar(date) {
            const year = date.getFullYear();
            const month = date.getMonth();
            const firstDay = new Date(year, month, 1).getDay();
            const daysInMonth = new Date(year, month + 1, 0).getDate();

            calendarGrid.innerHTML = "";

            const monthNames = ["January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December"];
            monthYear.textContent = `${monthNames[month]} ${year}`;

         
            const sharedTasks = JSON.parse(localStorage.getItem("sharedTasks")) || [];

            for (let i = 0; i < firstDay; i++) {
                const emptyCell = document.createElement("div");
                calendarGrid.appendChild(emptyCell);
            }

            const today = new Date();
            for (let day = 1; day <= daysInMonth; day++) {
                const dayCell = document.createElement("div");
                dayCell.textContent = day;

               
                const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

                
                const tasksForToday = sharedTasks.filter(t => t.date === dateString);

                if (tasksForToday.length > 0) {
                   
                    const marker = document.createElement("div");
                    marker.classList.add("task-marker");
                    dayCell.appendChild(marker);

                    
                    dayCell.onclick = () => {
                        const taskList = tasksForToday.map(t => "• " + t.text).join("\n");
                        alert(`Tasks for ${dateString}:\n${taskList}`);
                    };
                }

                if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
                    dayCell.classList.add("current-day");
                }

                calendarGrid.appendChild(dayCell);
            }
        }

        prevMonthButton.addEventListener("click", () => {
            currentDate.setMonth(currentDate.getMonth() - 1);
            renderCalendar(currentDate);
        });

        nextMonthButton.addEventListener("click", () => {
            currentDate.setMonth(currentDate.getMonth() + 1);
            renderCalendar(currentDate);
        });

        renderCalendar(currentDate);