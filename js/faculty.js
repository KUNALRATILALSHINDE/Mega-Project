// Enhanced Faculty Dashboard JavaScript
let currentEvaluation = null;
let crossCheckPapers = [];
let currentPaperIndex = 0;

// Toggle evaluation mode
function toggleEvaluationMode() {
    const aiEvaluation = document.getElementById('aiEvaluation').checked;
    const aiOptions = document.getElementById('aiOptions');
    const evaluationButton = document.getElementById('evaluationButton');
    
    if (aiEvaluation) {
        aiOptions.style.display = 'block';
        evaluationButton.innerHTML = '<i class="fas fa-robot"></i> Start AI Evaluation';
    } else {
        aiOptions.style.display = 'none';
        evaluationButton.innerHTML = '<i class="fas fa-user-edit"></i> Start Manual Evaluation';
    }
}

// Handle form submission
document.getElementById('uploadForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const studentFiles = document.getElementById('studentPapers').files;
    const modelAnswer = document.getElementById('modelAnswer').files[0];
    const evaluationMode = formData.get('evaluationMode');
    
    if (studentFiles.length === 0) {
        alert('Please upload student answer sheets');
        return;
    }
    
    if (!modelAnswer && evaluationMode === 'ai') {
        alert('Please upload model answer key for AI evaluation');
        return;
    }
    
    if (evaluationMode === 'ai') {
        startAIEvaluation(formData, studentFiles, modelAnswer);
    } else {
        startManualEvaluation(formData, studentFiles);
    }
});

function startAIEvaluation(formData, studentFiles, modelAnswer) {
    const enableCrossCheck = document.getElementById('enableCrossCheck').checked;
    
    // Show progress modal
    showProgressModal(studentFiles.length);
    
    // Simulate AI evaluation process
    simulateAIEvaluation(studentFiles, enableCrossCheck);
}

function startManualEvaluation(formData, studentFiles) {
    alert('Manual evaluation interface would open here. Students would be listed for manual marking.');
    // In real implementation, this would show manual evaluation interface
}

function showProgressModal(totalPapers) {
    const modal = document.getElementById('evaluationProgress');
    const totalCount = document.getElementById('totalCount');
    
    totalCount.textContent = totalPapers;
    modal.style.display = 'block';
    
    currentEvaluation = {
        total: totalPapers,
        processed: 0,
        successful: 0,
        failed: 0
    };
}

function closeProgressModal() {
    const modal = document.getElementById('evaluationProgress');
    modal.style.display = 'none';
    
    if (currentEvaluation) {
        if (confirm('Are you sure you want to cancel the evaluation?')) {
            currentEvaluation = null;
        }
    }
}

function simulateAIEvaluation(studentFiles, enableCrossCheck) {
    let processed = 0;
    const total = studentFiles.length;
    
    const interval = setInterval(() => {
        if (processed >= total) {
            clearInterval(interval);
            
            // Update progress bar to 100%
            updateProgress(100, total, total);
            
            // Show completion message
            setTimeout(() => {
                if (enableCrossCheck) {
                    closeProgressModal();
                    showCrossCheckInterface(generateSampleEvaluations(total));
                } else {
                    closeProgressModal();
                    alert('Evaluation completed! All papers have been evaluated by AI.');
                    loadUploadHistory();
                }
            }, 1000);
            return;
        }
        
        processed++;
        currentEvaluation.processed = processed;
        currentEvaluation.successful = processed; // Simulating all successful for demo
        
        updateProgress((processed / total) * 100, processed, processed);
        
    }, 500); // Process one paper every 500ms for demo
}

function updateProgress(percentage, processed, successful) {
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const processedCount = document.getElementById('processedCount');
    const successCount = document.getElementById('successCount');
    
    progressFill.style.width = `${percentage}%`;
    processedCount.textContent = processed;
    successCount.textContent = successful;
    progressText.textContent = `Evaluating... ${Math.round(percentage)}% complete`;
}

function generateSampleEvaluations(total) {
    const evaluations = [];
    const maxMarks = parseInt(document.getElementById('maxMarks').value) || 100;
    
    for (let i = 1; i <= total; i++) {
        const aiScore = Math.floor(Math.random() * (maxMarks * 0.8)) + (maxMarks * 0.2);
        evaluations.push({
            id: i,
            studentName: `Student ${i}`,
            fileName: `answer_sheet_${i}.pdf`,
            aiScore: Math.min(aiScore, maxMarks),
            maxMarks: maxMarks,
            questionMarks: generateQuestionMarks(maxMarks)
        });
    }
    
    return evaluations;
}

function generateQuestionMarks(maxMarks) {
    const questions = [];
    const questionCount = 5; // Fixed 5 questions for demo
    const marksPerQuestion = maxMarks / questionCount;
    
    for (let i = 1; i <= questionCount; i++) {
        questions.push({
            question: i,
            maxMarks: marksPerQuestion,
            aiMarks: Math.floor(Math.random() * marksPerQuestion)
        });
    }
    
    return questions;
}

function showCrossCheckInterface(evaluations) {
    crossCheckPapers = evaluations;
    currentPaperIndex = 0;
    
    const modal = document.getElementById('crossCheckModal');
    const totalPapers = document.getElementById('totalPapers');
    
    totalPapers.textContent = evaluations.length;
    modal.style.display = 'block';
    
    loadCurrentPaper();
}

function closeCrossCheckModal() {
    const modal = document.getElementById('crossCheckModal');
    modal.style.display = 'none';
    crossCheckPapers = [];
    currentPaperIndex = 0;
}

function loadCurrentPaper() {
    if (currentPaperIndex >= crossCheckPapers.length) {
        closeCrossCheckModal();
        alert('Cross-checking completed! All papers have been reviewed.');
        loadUploadHistory();
        return;
    }
    
    const paper = crossCheckPapers[currentPaperIndex];
    const currentPaper = document.getElementById('currentPaper');
    const aiScore = document.getElementById('aiScore');
    const aiMaxMarks = document.getElementById('aiMaxMarks');
    const manualScore = document.getElementById('manualScore');
    const manualMaxMarks = document.getElementById('manualMaxMarks');
    const aiQuestionMarks = document.getElementById('aiQuestionMarks');
    const manualQuestionMarks = document.getElementById('manualQuestionMarks');
    
    currentPaper.textContent = currentPaperIndex + 1;
    aiScore.textContent = paper.aiScore;
    aiMaxMarks.textContent = paper.maxMarks;
    manualScore.value = paper.aiScore;
    manualMaxMarks.textContent = paper.maxMarks;
    
    // Populate question marks
    aiQuestionMarks.innerHTML = '';
    manualQuestionMarks.innerHTML = '';
    
    paper.questionMarks.forEach(q => {
        const aiMarkElement = document.createElement('div');
        aiMarkElement.className = 'question-mark';
        aiMarkElement.innerHTML = `
            <div>Q${q.question}</div>
            <div class="mark">${q.aiMarks}/${q.maxMarks}</div>
        `;
        aiQuestionMarks.appendChild(aiMarkElement);
        
        const manualMarkElement = document.createElement('div');
        manualMarkElement.className = 'question-mark';
        manualMarkElement.innerHTML = `
            <div>Q${q.question}</div>
            <input type="number" class="question-mark-input" value="${q.aiMarks}" 
                   min="0" max="${q.maxMarks}" onchange="updateQuestionMark(${q.question}, this.value)">
            <div>/ ${q.maxMarks}</div>
        `;
        manualQuestionMarks.appendChild(manualMarkElement);
    });
}

function updateQuestionMark(questionNumber, marks) {
    // Update the manual score based on question mark changes
    updateManualScore();
}

function updateManualScore() {
    const manualScoreInput = document.getElementById('manualScore');
    const questionInputs = document.querySelectorAll('.question-mark-input');
    let totalMarks = 0;
    
    questionInputs.forEach(input => {
        totalMarks += parseInt(input.value) || 0;
    });
    
    manualScoreInput.value = totalMarks;
}

function previousPaper() {
    if (currentPaperIndex > 0) {
        currentPaperIndex--;
        loadCurrentPaper();
    }
}

function nextPaper() {
    if (currentPaperIndex < crossCheckPapers.length - 1) {
        currentPaperIndex++;
        loadCurrentPaper();
    }
}

function skipPaper() {
    // Move to next paper without saving changes
    currentPaperIndex++;
    loadCurrentPaper();
}

function approveEvaluation() {
    // Approve AI evaluation as-is and move to next
    currentPaperIndex++;
    loadCurrentPaper();
}

function saveAndContinue() {
    // Save manual adjustments and move to next
    alert('Manual adjustments saved for this paper.');
    currentPaperIndex++;
    loadCurrentPaper();
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = checkAuth();
    if (!currentUser) return;

    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userAvatar').textContent = currentUser.name.charAt(0).toUpperCase();
    loadUploadHistory();
});