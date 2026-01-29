/**
 * DMV Digital Spark - Client Portal Application
 */

document.addEventListener('DOMContentLoaded', function() {
    initializePortal();
});

function initializePortal() {
    // Set client information
    setClientInfo();

    // Set progress circle
    setProgressCircle();

    // Set statistics
    setStatistics();

    // Set results visibility
    setResultsVisibility();

    // Initialize timeline toggles
    initializeTimeline();

    // Render action cards
    renderActionCards();
}

function setClientInfo() {
    const { client, currentPhase } = clientData;

    document.getElementById('clientName').textContent = client.name;
    document.getElementById('projectName').textContent = `Projeto: ${client.projectName}`;
    document.getElementById('currentPhase').textContent = `Mês ${currentPhase.month}`;
}

function setProgressCircle() {
    const progress = clientData.progress.overall;
    const circumference = 2 * Math.PI * 45; // r=45
    const offset = circumference - (progress / 100) * circumference;

    document.getElementById('progressFill').style.strokeDashoffset = offset;
    document.getElementById('progressNumber').textContent = progress;
}

function setStatistics() {
    const { client, currentPhase } = clientData;

    document.getElementById('startDate').textContent = client.startDate;
    document.getElementById('currentPhaseName').textContent = currentPhase.name;
    document.getElementById('nextDeliverable').textContent = currentPhase.nextDeliverable;
    document.getElementById('nextMeeting').textContent = client.nextMeeting;
}

function setResultsVisibility() {
    const resultsSection = document.getElementById('resultsSection');

    if (clientData.showResults) {
        resultsSection.style.display = 'block';
        const { results } = clientData;
        document.getElementById('totalRevenue').textContent = results.totalRevenue;
        document.getElementById('totalSales').textContent = results.totalSales;
        document.getElementById('roas').textContent = results.roas;
        document.getElementById('adSpend').textContent = results.adSpend;
    }
}

function initializeTimeline() {
    // Expand current month by default
    const currentMonth = clientData.currentPhase.month;
    const monthTasksId = `month${currentMonth}-tasks`;
    const tasksElement = document.getElementById(monthTasksId);

    if (tasksElement) {
        tasksElement.classList.add('expanded');
    }
}

function toggleMonth(monthId) {
    const tasksElement = document.getElementById(monthId);
    const button = tasksElement.previousElementSibling.querySelector('.toggle-btn');

    tasksElement.classList.toggle('expanded');

    // Rotate arrow icon
    const icon = button.querySelector('.toggle-icon');
    if (tasksElement.classList.contains('expanded')) {
        icon.style.transform = 'rotate(0deg)';
    } else {
        icon.style.transform = 'rotate(-90deg)';
    }
}

function renderActionCards() {
    const container = document.getElementById('actionCards');
    if (!container || !clientData.actions) return;

    container.innerHTML = clientData.actions.map(action => `
        <div class="action-card">
            <div class="action-priority ${action.priority}">${getPriorityLabel(action.priority)}</div>
            <h3>${action.title}</h3>
            <p>${action.description}</p>
            <div class="action-meta">
                <span class="action-deadline">Prazo: ${action.deadline}</span>
            </div>
            <div class="action-links">
                ${action.links.map(link => `
                    <a href="${link.url}" class="btn ${link.primary ? 'btn-primary' : 'btn-secondary'}">${link.label}</a>
                `).join('')}
            </div>
        </div>
    `).join('');
}

function getPriorityLabel(priority) {
    const labels = {
        high: 'Urgente',
        medium: 'Em breve',
        low: 'Quando puder'
    };
    return labels[priority] || 'Normal';
}

// Utility function to update task status dynamically
function updateTaskStatus(month, task, status) {
    clientData.tasks[month][task] = status;
    // Re-render would go here if needed
}

// Utility function to update overall progress
function updateProgress(percentage) {
    clientData.progress.overall = percentage;
    setProgressCircle();
}
