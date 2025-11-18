// Calculate days since start of learning (example: January 1, 2025)
const startDate = new Date('2025-01-01');
const today = new Date();
const daysSince = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));

// Simulate total hours and completed tasks
const totalHours = daysSince * 6; // Assuming 6 hours/day average
const completedTasks = Math.floor(daysSince * 1.5); // Average 1.5 tasks per day

// Animate counting up
function animateCounter(element, target, duration = 1500) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = Math.floor(target);
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Update stats on page load
document.addEventListener('DOMContentLoaded', function() {
    animateCounter(document.getElementById('totalDays'), daysSince);
    animateCounter(document.getElementById('totalHours'), totalHours);
    animateCounter(document.getElementById('completedTasks'), completedTasks);
    
    // Animate progress bars
    setTimeout(() => {
        const progressBars = document.querySelectorAll('.progress-fill');
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        });
    }, 500);
    
    // Add hover effect to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            const status = this.querySelector('.project-status');
            if (status.classList.contains('planned')) {
                alert('このプロジェクトは計画中です');
            } else if (status.classList.contains('in-progress')) {
                alert('このプロジェクトは現在開発中です');
            } else {
                alert('このプロジェクトは完成しました！GitHubで確認できます。');
            }
        });
    });
});
