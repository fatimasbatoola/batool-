
        function updateClock() {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            document.getElementById('live-clock').textContent = `${hours}:${minutes}`;
        }
        setInterval(updateClock, 1000);
        updateClock();

    
        window.onload = function() {
         
            const today = new Date().toISOString().split('T')[0];
       
            const tasks = JSON.parse(localStorage.getItem("sharedTasks")) || [];
            
       
            const todayTasks = tasks.filter(t => t.date === today);

            if (todayTasks.length > 0) {
            
                setTimeout(() => {
                    alert(`📱 Mobile Notification:\nYou have ${todayTasks.length} task(s) scheduled for today! Check your Calendar.`);
                }, 500);
            }
        };