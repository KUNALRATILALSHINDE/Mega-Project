// Student Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = checkAuth();
    if (!currentUser) return;

    // Update user info in header
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userAvatar').textContent = currentUser.name.charAt(0).toUpperCase();

    // Load student papers
    loadStudentPapers();
});

function loadStudentPapers() {
    // Simulated data - in real app, fetch from API
    const papers = [
        {
            id: 1,
            subject: 'Mathematics - Final Exam',
            date: '2024-05-15',
            score: '85/100',
            status: 'completed',
            fileUrl: '#'
        },
        {
            id: 2,
            subject: 'Physics - Midterm Exam',
            date: '2024-04-10',
            score: '78/100',
            status: 'completed',
            fileUrl: '#'
        },
        {
            id: 3,
            subject: 'Chemistry - Quiz 2',
            date: '2024-03-22',
            score: '92/100',
            status: 'completed',
            fileUrl: '#'
        }
    ];

    const papersList = document.getElementById('studentPapersList');
    papersList.innerHTML = '';

    papers.forEach(paper => {
        const paperItem = document.createElement('li');
        paperItem.className = 'file-item fade-in';
        paperItem.innerHTML = `
            <div class="file-info">
                <div class="file-icon" style="background-color: var(--student);">
                    <i class="fas fa-file-pdf"></i>
                </div>
                <div class="file-details">
                    <h4>${paper.subject}</h4>
                    <p>Evaluated on: ${paper.date} | Score: ${paper.score}</p>
                </div>
            </div>
            <div class="file-actions">
                <button class="btn btn-primary btn-sm" onclick="downloadPaper(${paper.id})">
                    <i class="fas fa-download"></i> Download
                </button>
                <button class="btn btn-outline btn-sm" onclick="viewPaper(${paper.id})">
                    <i class="fas fa-eye"></i> View
                </button>
            </div>
        `;
        papersList.appendChild(paperItem);
    });
}

function downloadPaper(paperId) {
    // Simulate download
    alert(`Downloading paper ${paperId}...`);
    // In real app, this would trigger file download
}

function viewPaper(paperId) {
    // Simulate viewing
    alert(`Opening paper ${paperId} in viewer...`);
    // In real app, this would open a PDF viewer
}