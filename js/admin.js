// Admin Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = checkAuth();
    if (!currentUser) return;

    // Update user info in header
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userAvatar').textContent = currentUser.name.charAt(0).toUpperCase();

    // Load evaluations
    loadEvaluations();
});

function loadEvaluations() {
    // Simulated data
    const evaluations = [
        {
            id: 1,
            subject: 'Mathematics Final Exam',
            date: '2024-05-15',
            papers: 45,
            status: 'completed'
        },
        {
            id: 2,
            subject: 'Physics Midterm',
            date: '2024-05-10',
            papers: 38,
            status: 'processing'
        },
        {
            id: 3,
            subject: 'Chemistry Quiz',
            date: '2024-05-08',
            papers: 40,
            status: 'pending'
        }
    ];

    const evaluationsList = document.getElementById('adminEvaluationsList');
    evaluationsList.innerHTML = '';

    evaluations.forEach(evalItem => {
        const evalElement = document.createElement('li');
        evalElement.className = 'file-item fade-in';
        
        let statusBadge = '';
        switch(evalItem.status) {
            case 'completed':
                statusBadge = '<span class="status-badge status-completed">Completed</span>';
                break;
            case 'processing':
                statusBadge = '<span class="status-badge status-processing">Processing</span>';
                break;
            case 'pending':
                statusBadge = '<span class="status-badge status-pending">Pending</span>';
                break;
        }

        evalElement.innerHTML = `
            <div class="file-info">
                <div class="file-icon" style="background-color: var(--admin);">
                    <i class="fas fa-file-pdf"></i>
                </div>
                <div class="file-details">
                    <h4>${evalItem.subject}</h4>
                    <p>Started: ${evalItem.date} | ${evalItem.papers} papers</p>
                </div>
            </div>
            <div class="evaluation-status">
                ${statusBadge}
                <button class="btn btn-outline btn-sm" onclick="viewEvaluation(${evalItem.id})">
                    <i class="fas fa-cog"></i> Manage
                </button>
            </div>
        `;
        evaluationsList.appendChild(evalElement);
    });
}

function viewEvaluation(evalId) {
    alert(`Managing evaluation ${evalId}`);
    // In real app, this would open evaluation management interface
}