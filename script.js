// ==================== STATE & CONFIGURATION ====================

const TOTAL_STEPS = 7;
let currentStep = 0;
const steps = ['personal', 'education', 'work', 'skills', 'projects', 'achievements', 'declaration'];

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', () => {
    restoreData();
    setTodayDate();
});

// ==================== LANDING & WIZARD NAVIGATION ====================

function startWizard() {
    const landing = document.getElementById('landing');
    const wizard = document.getElementById('wizard');
    landing.classList.remove('active');
    wizard.classList.add('active');
    currentStep = 1;
    showStep(currentStep);
}

function resetWizard() {
    if (confirm('Are you sure you want to go back to the landing page? Your data will be saved.')) {
        const landing = document.getElementById('landing');
        const wizard = document.getElementById('wizard');
        const preview = document.getElementById('preview');
        landing.classList.add('active');
        wizard.classList.remove('active');
        preview.classList.remove('active');
    }
}

// ==================== STEP NAVIGATION ====================

function showStep(step) {
    if (step < 1 || step > TOTAL_STEPS) return;

    currentStep = step;
    const steps = document.querySelectorAll('.wizard-step');
    steps.forEach(s => s.classList.remove('active'));
    document.querySelector(`.wizard-step[data-step="${step}"]`).classList.add('active');

    // Update UI
    updateProgressBar();
    updateStepCounter();
    updateButtons();

    // Auto-render repeatable sections
    if (step === 2) renderEducation();
    if (step === 3) renderWork();
    if (step === 4) renderSkillsBadges();
    if (step === 5) renderProjects();
}

function nextStep() {
    if (currentStep < TOTAL_STEPS) {
        autoSave();
        showStep(currentStep + 1);
    } else {
        autoSave();
        showPreview();
    }
}

function previousStep() {
    if (currentStep > 1) {
        autoSave();
        showStep(currentStep - 1);
    }
}

function updateProgressBar() {
    const percentage = (currentStep / TOTAL_STEPS) * 100;
    document.getElementById('progressFill').style.width = percentage + '%';
}

function updateStepCounter() {
    document.getElementById('stepCounter').textContent = `Step ${currentStep} of ${TOTAL_STEPS}`;
}

function updateButtons() {
    const backBtn = document.getElementById('backBtn');
    const nextBtn = document.getElementById('nextBtn');
    const previewBtn = document.getElementById('previewBtn');

    if (currentStep === 1) {
        backBtn.style.display = 'none';
    } else {
        backBtn.style.display = 'block';
    }

    if (currentStep === TOTAL_STEPS) {
        nextBtn.style.display = 'none';
        previewBtn.style.display = 'block';
    } else {
        nextBtn.style.display = 'block';
        previewBtn.style.display = 'none';
    }
}

// ==================== AUTO-SAVE & DATA PERSISTENCE ====================

function autoSave() {
    const resumeData = {
        personal: {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            linkedin: document.getElementById('linkedin').value,
            photoUrl: document.getElementById('photoUrl').value,
        },
        education: window.educationData || [],
        work: window.workData || [],
        skills: document.getElementById('skills').value,
        projects: window.projectsData || [],
        achievements: document.getElementById('achievements').value,
        declaration: {
            text: document.getElementById('declaration').value,
            date: document.getElementById('declarationDate').value,
        },
    };

    localStorage.setItem('resumeData', JSON.stringify(resumeData));
}

function restoreData() {
    const stored = localStorage.getItem('resumeData');
    if (!stored) return;

    const data = JSON.parse(stored);

    // Restore personal info
    if (data.personal) {
        document.getElementById('name').value = data.personal.name || '';
        document.getElementById('email').value = data.personal.email || '';
        document.getElementById('phone').value = data.personal.phone || '';
        document.getElementById('address').value = data.personal.address || '';
        document.getElementById('linkedin').value = data.personal.linkedin || '';
        document.getElementById('photoUrl').value = data.personal.photoUrl || '';
    }

    // Restore education
    window.educationData = data.education || [];
    renderEducation();

    // Restore work
    window.workData = data.work || [];
    renderWork();

    // Restore skills
    document.getElementById('skills').value = data.skills || '';

    // Restore projects
    window.projectsData = data.projects || [];
    renderProjects();

    // Restore achievements
    document.getElementById('achievements').value = data.achievements || '';

    // Restore declaration
    if (data.declaration) {
        document.getElementById('declaration').value = data.declaration.text || '';
        document.getElementById('declarationDate').value = data.declaration.date || '';
    }
}

function clearAllData() {
    if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
        localStorage.clear();
        location.reload();
    }
}

// ==================== EDUCATION SECTION ====================

let educationData = [];

function addEducation() {
    const id = Date.now();
    window.educationData.push({ id, degree: '', institution: '', year: '' });
    renderEducation();
    autoSave();
}

function removeEducation(id) {
    window.educationData = window.educationData.filter(e => e.id !== id);
    renderEducation();
    autoSave();
}

function updateEducation(id, field, value) {
    const entry = window.educationData.find(e => e.id === id);
    if (entry) {
        entry[field] = value;
        autoSave();
    }
}

function renderEducation() {
    const container = document.getElementById('educationContainer');
    container.innerHTML = '';

    (window.educationData || []).forEach(entry => {
        const div = document.createElement('div');
        div.className = 'entry-group';
        div.innerHTML = `
            <div class="form-group">
                <label>Degree</label>
                <input type="text" placeholder="B.Sc. Computer Science" class="form-control" 
                    value="${escapeHtml(entry.degree)}" oninput="updateEducation(${entry.id}, 'degree', this.value)">
            </div>
            <div class="form-group">
                <label>Institution</label>
                <input type="text" placeholder="University Name" class="form-control" 
                    value="${escapeHtml(entry.institution)}" oninput="updateEducation(${entry.id}, 'institution', this.value)">
            </div>
            <div class="form-group">
                <label>Year</label>
                <input type="text" placeholder="2020 - 2022" class="form-control" 
                    value="${escapeHtml(entry.year)}" oninput="updateEducation(${entry.id}, 'year', this.value)">
            </div>
            <button class="btn-remove" onclick="removeEducation(${entry.id})">Remove</button>
        `;
        container.appendChild(div);
    });
}

// ==================== WORK EXPERIENCE SECTION ====================

let workData = [];

function addWork() {
    const id = Date.now();
    window.workData.push({ id, company: '', role: '', duration: '', description: '' });
    renderWork();
    autoSave();
}

function removeWork(id) {
    window.workData = window.workData.filter(e => e.id !== id);
    renderWork();
    autoSave();
}

function updateWork(id, field, value) {
    const entry = window.workData.find(e => e.id === id);
    if (entry) {
        entry[field] = value;
        autoSave();
    }
}

function renderWork() {
    const container = document.getElementById('workContainer');
    container.innerHTML = '';

    (window.workData || []).forEach(entry => {
        const div = document.createElement('div');
        div.className = 'entry-group';
        div.innerHTML = `
            <div class="form-group">
                <label>Company</label>
                <input type="text" placeholder="Company Name" class="form-control" 
                    value="${escapeHtml(entry.company)}" oninput="updateWork(${entry.id}, 'company', this.value)">
            </div>
            <div class="form-group">
                <label>Role</label>
                <input type="text" placeholder="Job Title" class="form-control" 
                    value="${escapeHtml(entry.role)}" oninput="updateWork(${entry.id}, 'role', this.value)">
            </div>
            <div class="form-group">
                <label>Duration</label>
                <input type="text" placeholder="2020 - 2023" class="form-control" 
                    value="${escapeHtml(entry.duration)}" oninput="updateWork(${entry.id}, 'duration', this.value)">
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea class="form-control" rows="3" placeholder="Describe your responsibilities..." 
                    oninput="updateWork(${entry.id}, 'description', this.value)">${escapeHtml(entry.description)}</textarea>
            </div>
            <button class="btn-remove" onclick="removeWork(${entry.id})">Remove</button>
        `;
        container.appendChild(div);
    });
}

// ==================== SKILLS SECTION ====================

function renderSkillsBadges() {
    const skillsText = document.getElementById('skills').value;
    const skillsArray = skillsText
        .split(',')
        .map(s => s.trim())
        .filter(s => s.length > 0);

    const badgesContainer = document.getElementById('skillsBadges');
    badgesContainer.innerHTML = '';

    skillsArray.forEach(skill => {
        const badge = document.createElement('span');
        badge.className = 'skill-badge';
        badge.textContent = skill;
        badgesContainer.appendChild(badge);
    });
}

// ==================== PROJECTS SECTION ====================

let projectsData = [];

function addProject() {
    const id = Date.now();
    window.projectsData.push({ id, title: '', description: '', tools: '' });
    renderProjects();
    autoSave();
}

function removeProject(id) {
    window.projectsData = window.projectsData.filter(p => p.id !== id);
    renderProjects();
    autoSave();
}

function updateProject(id, field, value) {
    const entry = window.projectsData.find(p => p.id === id);
    if (entry) {
        entry[field] = value;
        autoSave();
    }
}

function renderProjects() {
    const container = document.getElementById('projectsContainer');
    container.innerHTML = '';

    (window.projectsData || []).forEach(entry => {
        const div = document.createElement('div');
        div.className = 'entry-group';
        div.innerHTML = `
            <div class="form-group">
                <label>Project Title</label>
                <input type="text" placeholder="Project Name" class="form-control" 
                    value="${escapeHtml(entry.title)}" oninput="updateProject(${entry.id}, 'title', this.value)">
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea class="form-control" rows="3" placeholder="What does this project do?" 
                    oninput="updateProject(${entry.id}, 'description', this.value)">${escapeHtml(entry.description)}</textarea>
            </div>
            <div class="form-group">
                <label>Tools & Technologies</label>
                <input type="text" placeholder="React, Node.js, MongoDB" class="form-control" 
                    value="${escapeHtml(entry.tools)}" oninput="updateProject(${entry.id}, 'tools', this.value)">
            </div>
            <button class="btn-remove" onclick="removeProject(${entry.id})">Remove</button>
        `;
        container.appendChild(div);
    });
}

// ==================== PREVIEW & RENDERING ====================

function showPreview() {
    autoSave();
    document.getElementById('wizard').classList.remove('active');
    document.getElementById('preview').classList.add('active');
    renderPreview();
}

function hidePreview() {
    document.getElementById('preview').classList.remove('active');
    document.getElementById('wizard').classList.add('active');
    showStep(TOTAL_STEPS);
}

function renderPreview() {
    try {
        const data = JSON.parse(localStorage.getItem('resumeData') || '{}');

        // Personal Info
        document.getElementById('resumeName').textContent = data.personal?.name || 'Your Name';
        document.getElementById('resumeEmail').textContent = data.personal?.email || '-';
        document.getElementById('resumePhone').textContent = data.personal?.phone || '-';
        document.getElementById('resumeAddress').textContent = data.personal?.address || '-';
        document.getElementById('resumeLinkedin').textContent = data.personal?.linkedin || '-';

        // Photo
        if (data.personal?.photoUrl) {
            const photoSection = document.getElementById('photoSection');
            const photoDisplay = document.getElementById('photoDisplay');
            photoDisplay.onerror = () => {
                photoSection.style.display = 'none';
            };
            photoDisplay.src = data.personal.photoUrl;
            photoSection.style.display = 'block';
        } else {
            document.getElementById('photoSection').style.display = 'none';
        }

        // Skills
        if (data.skills) {
            const skillsArray = data.skills
                .split(',')
                .map(s => s.trim())
                .filter(s => s.length > 0);
            const skillsList = document.getElementById('resumeSkills');
            skillsList.innerHTML = skillsArray.map(skill => `<span class="skill-badge">${escapeHtml(skill)}</span>`).join('');
        }

        // Education
        if (data.education && data.education.length > 0) {
            const eduSection = document.getElementById('educationSection');
            eduSection.style.display = 'block';
            const eduDiv = document.getElementById('resumeEducation');
            eduDiv.innerHTML = data.education
                .map(edu => `
                    <div class="entry">
                        <h4>${escapeHtml(edu.degree)}</h4>
                        <div class="meta">${escapeHtml(edu.institution)} | ${escapeHtml(edu.year)}</div>
                    </div>
                `)
                .join('');
        } else {
            document.getElementById('educationSection').style.display = 'none';
        }

        // Work Experience
        if (data.work && data.work.length > 0) {
            const workSection = document.getElementById('workSection');
            workSection.style.display = 'block';
            const workDiv = document.getElementById('resumeWork');
            workDiv.innerHTML = data.work
                .map(work => `
                    <div class="entry">
                        <h4>${escapeHtml(work.role)}</h4>
                        <div class="meta">${escapeHtml(work.company)} | ${escapeHtml(work.duration)}</div>
                        <p>${escapeHtml(work.description).replace(/\n/g, '<br>')}</p>
                    </div>
                `)
                .join('');
        } else {
            document.getElementById('workSection').style.display = 'none';
        }

        // Projects
        if (data.projects && data.projects.length > 0) {
            const projectsSection = document.getElementById('projectsSection');
            projectsSection.style.display = 'block';
            const projectsDiv = document.getElementById('resumeProjects');
            projectsDiv.innerHTML = data.projects
                .map(proj => `
                    <div class="entry">
                        <h4>${escapeHtml(proj.title)}</h4>
                        <div class="meta">${escapeHtml(proj.tools)}</div>
                        <p>${escapeHtml(proj.description)}</p>
                    </div>
                `)
                .join('');
        } else {
            document.getElementById('projectsSection').style.display = 'none';
        }

        // Achievements
        if (data.achievements) {
            const achievementsSection = document.getElementById('achievementsSection');
            achievementsSection.style.display = 'block';
            document.getElementById('resumeAchievements').innerHTML = escapeHtml(data.achievements).replace(/\n/g, '<br>');
        } else {
            document.getElementById('achievementsSection').style.display = 'none';
        }

        // Declaration
        if (data.declaration?.text) {
            const declarationSection = document.getElementById('declarationSection');
            declarationSection.style.display = 'block';
            document.getElementById('resumeDeclaration').innerHTML = escapeHtml(data.declaration.text).replace(/\n/g, '<br>');
            document.getElementById('resumeDeclarationDate').innerHTML = `<strong>Date:</strong> ${escapeHtml(data.declaration.date || '')}`;
        } else {
            document.getElementById('declarationSection').style.display = 'none';
        }
    } catch (error) {
        console.error('Error rendering preview:', error);
    }
}

// ==================== UTILITY FUNCTIONS ====================

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function setTodayDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('declarationDate').value = today;
}
