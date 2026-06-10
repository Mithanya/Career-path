// THEME TOGGLE - Unified Slate theme
const themeBtn = document.getElementById('globalThemeToggle');
if (localStorage.getItem('careerTheme') === 'dark') {
    document.body.classList.add('dark');
    themeBtn.innerHTML = '<i class="fas fa-sun"></i> <span>Light Mode</span>';
} else {
    document.body.classList.remove('dark');
    themeBtn.innerHTML = '<i class="fas fa-moon"></i> <span>Dark Mode</span>';
}
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('careerTheme', isDark ? 'dark' : 'light');
    themeBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i> <span>Light Mode</span>' : '<i class="fas fa-moon"></i> <span>Dark Mode</span>';
});

// TAB SWITCHING
const loginTab = document.getElementById('loginTabBtn');
const registerTab = document.getElementById('registerTabBtn');
const loginArea = document.getElementById('loginFormArea');
const registerArea = document.getElementById('registerFormArea');
loginTab.addEventListener('click', () => {
    loginTab.classList.add('active');
    registerTab.classList.remove('active');
    loginArea.classList.add('active-form');
    registerArea.classList.remove('active-form');
    resetMultiStep();
    refreshLoginCaptcha();
});
registerTab.addEventListener('click', () => {
    registerTab.classList.add('active');
    loginTab.classList.remove('active');
    registerArea.classList.add('active-form');
    loginArea.classList.remove('active-form');
    resetMultiStep();
    refreshRegisterCaptcha();
});

// MULTI-STEP STATE
let currentStep = 1;
const step1El = document.getElementById('step1Block');
const step2El = document.getElementById('step2Block');
const step3El = document.getElementById('step3Block');
const nextBtn = document.getElementById('nextStepBtn');
const prevBtn = document.getElementById('prevStepBtn');
const submitBtn = document.getElementById('submitRegistrationBtn');
const progressFill = document.getElementById('regProgressFill');

function updateStepUI() {
    let percent = (currentStep / 3) * 100;
    progressFill.style.width = percent + '%';
    prevBtn.disabled = (currentStep === 1);
    if (currentStep === 3) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'block';
    } else {
        nextBtn.style.display = 'block';
        submitBtn.style.display = 'none';
    }
}

function resetMultiStep() {
    currentStep = 1;
    step1El.style.display = 'block';
    step2El.style.display = 'none';
    step3El.style.display = 'none';
    updateStepUI();
}

// STEP 1 VALIDATIONS
const regNameInp = document.getElementById('regName');
const regEmailInp = document.getElementById('regEmail');
const regPassInp = document.getElementById('regPassword');
const regConfirmInp = document.getElementById('regConfirmPassword');
const nameErr = document.getElementById('regNameError');
const emailErr = document.getElementById('regEmailError');
const confirmErr = document.getElementById('regConfirmError');
const strengthFillDiv = document.getElementById('strengthIndicator');
const strengthMsgSpan = document.getElementById('strengthMessage');

function validName() {
    let v = regNameInp.value.trim();
    if (v.length < 2) {
        nameErr.innerText = 'Full name required';
        return false;
    } else {
        nameErr.innerText = '';
        return true;
    }
}

function validEmailFormat(mail) {
    return /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/.test(mail);
}

function validRegEmail() {
    let e = regEmailInp.value.trim();
    if (!validEmailFormat(e)) {
        emailErr.innerText = 'Valid work email required';
        return false;
    } else {
        emailErr.innerText = '';
        return true;
    }
}

function getPassStrength(pw) {
    let s = 0;
    if (pw.length >= 6) s++;
    if (/[A-Z]/.test(pw)) s++;
    if (/[0-9]/.test(pw)) s++;
    if (/[\W_]/.test(pw)) s++;
    if (s <= 1) return 'weak';
    if (s === 2) return 'medium';
    return 'strong';
}

function updateStrength() {
    let pw = regPassInp.value;
    let str = getPassStrength(pw);
    if (pw.length === 0) {
        strengthFillDiv.style.width = '0%';
        strengthMsgSpan.innerText = '';
        return;
    }
    if (str === 'weak') {
        strengthFillDiv.style.background = '#ef4444';
        strengthFillDiv.style.width = '33%';
        strengthMsgSpan.innerText = 'Weak password';
    } else if (str === 'medium') {
        strengthFillDiv.style.background = '#f59e0b';
        strengthFillDiv.style.width = '66%';
        strengthMsgSpan.innerText = 'Medium strength';
    } else {
        strengthFillDiv.style.background = '#10b981';
        strengthFillDiv.style.width = '100%';
        strengthMsgSpan.innerText = 'Strong password';
    }
    validatePasswordMatch();
}

function validatePasswordMatch() {
    if (regPassInp.value !== regConfirmInp.value) {
        confirmErr.innerText = 'Passwords do not match';
        return false;
    } else {
        confirmErr.innerText = '';
        return true;
    }
}

regNameInp.addEventListener('input', validName);
regEmailInp.addEventListener('input', validRegEmail);
regPassInp.addEventListener('input', updateStrength);
regConfirmInp.addEventListener('input', validatePasswordMatch);

function isStep1Complete() {
    return validName() && validRegEmail() && regPassInp.value.length >= 6 && getPassStrength(regPassInp.value) !== 'weak' && validatePasswordMatch();
}

// STEP 2
const photoUpload = document.getElementById('regPhotoUpload');
const previewGrid = document.getElementById('photoPreviewGrid');
photoUpload.addEventListener('change', (e) => {
    previewGrid.innerHTML = '';
    if (e.target.files[0] && e.target.files[0].type.startsWith('image/')) {
        let img = document.createElement('img');
        img.classList.add('preview-thumb');
        img.src = URL.createObjectURL(e.target.files[0]);
        previewGrid.appendChild(img);
    }
});

const bioArea = document.getElementById('regBioArea');
const bioLengthSpan = document.getElementById('bioLength');
bioArea.addEventListener('input', () => {
    bioLengthSpan.innerText = bioArea.value.length;
});

let currentRegCaptcha = "F9K2M";

function refreshRegisterCaptcha() {
    currentRegCaptcha = Math.random().toString(36).substring(2, 7).toUpperCase();
    document.getElementById('regCaptchaCode').innerText = currentRegCaptcha;
}
refreshRegisterCaptcha();

function isStep2Complete() {
    let captchaVal = document.getElementById('regCaptchaInput').value.trim();
    if (captchaVal !== currentRegCaptcha) {
        document.getElementById('regCaptchaError').innerText = 'Invalid security code';
        return false;
    } else {
        document.getElementById('regCaptchaError').innerText = '';
        return true;
    }
}

// STEP 3
const careerSelect = document.getElementById('regCareerInterest');
const careerErrorSpan = document.getElementById('regCareerError');

function isStep3Complete() {
    if (!careerSelect.value) {
        careerErrorSpan.innerText = 'Select career interest';
        return false;
    } else {
        careerErrorSpan.innerText = '';
        return true;
    }
}

// NAVIGATION
nextBtn.addEventListener('click', () => {
    if (currentStep === 1 && !isStep1Complete()) {
        alert('Please complete identity section correctly');
        return;
    }
    if (currentStep === 1) {
        step1El.style.display = 'none';
        step2El.style.display = 'block';
        currentStep = 2;
        updateStepUI();
        refreshRegisterCaptcha();
    } else if (currentStep === 2 && isStep2Complete()) {
        step2El.style.display = 'none';
        step3El.style.display = 'block';
        currentStep = 3;
        updateStepUI();
    } else if (currentStep === 2 && !isStep2Complete()) {
        alert('Verification code mismatch');
    }
});

prevBtn.addEventListener('click', () => {
    if (currentStep === 2) {
        step2El.style.display = 'none';
        step1El.style.display = 'block';
        currentStep = 1;
        updateStepUI();
    } else if (currentStep === 3) {
        step3El.style.display = 'none';
        step2El.style.display = 'block';
        currentStep = 2;
        updateStepUI();
    }
});

// RECOMMENDATION
function buildRecommendation(interest, workPref) {
    const map = {
        engineering: 'Lead Software Engineer, Cloud Architect, Technical Director. Build scalable and robust systems.',
        finance: 'Financial Controller, Investment Analyst, Data Strategist. Drive business value with metrics.',
        creative: 'Product Design Lead, UX Researcher, Creative Director. Shape human-centered experiences.',
        operations: 'Operations Manager, Project Lead, People Strategist. Optimize workflows and team performance.'
    };
    let base = map[interest] || 'Cross-functional leader, innovation catalyst.';
    let prefMsg = workPref === 'remote' ? ' Remote structure empowers deep focus.' : (workPref === 'hybrid' ? ' Hybrid model balances collaboration and independence.' : ' Onsite environment builds strong leadership presence.');
    return base + ' ' + prefMsg;
}

// SUBMIT
submitBtn.addEventListener('click', () => {
    if (!isStep3Complete()) return;
    let name = regNameInp.value.trim();
    let email = regEmailInp.value.trim();
    let bio = bioArea.value;
    let interest = careerSelect.value;
    let workPref = document.getElementById('regWorkPreference').value;
    let recommendation = buildRecommendation(interest, workPref);
    let profile = { name, email, bio, interest, workPref, timestamp: new Date().toISOString() };
    localStorage.setItem('employeeCareerData', JSON.stringify(profile));
    document.getElementById('resultMessageContent').innerHTML = `<strong>${name}</strong><br/><br/>${recommendation}`;
    document.getElementById('resultContainer').classList.add('active');
    document.querySelector('.insight-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    alert('Registration completed successfully. Career roadmap generated.');
});

// LOGIN
let currentLoginCaptcha = "T8H3K";

function refreshLoginCaptcha() {
    currentLoginCaptcha = Math.random().toString(36).substring(2, 7).toUpperCase();
    document.getElementById('loginCaptchaCode').innerText = currentLoginCaptcha;
}
refreshLoginCaptcha();

setInterval(() => {
    if (loginArea.classList.contains('active-form')) refreshLoginCaptcha();
    if (registerArea.classList.contains('active-form')) refreshRegisterCaptcha();
}, 45000);

document.getElementById('loginActionBtn').addEventListener('click', () => {
    let email = document.getElementById('loginEmail').value.trim();
    let pass = document.getElementById('loginPassword').value;
    let captchaVal = document.getElementById('loginCaptchaInput').value.trim();
    let ok = true;
    if (!validEmailFormat(email)) {
        document.getElementById('loginEmailError').innerText = 'Invalid email';
        ok = false;
    } else document.getElementById('loginEmailError').innerText = '';
    if (pass.length === 0) {
        document.getElementById('loginPassError').innerText = 'Password required';
        ok = false;
    } else document.getElementById('loginPassError').innerText = '';
    if (captchaVal !== currentLoginCaptcha) {
        document.getElementById('loginCaptchaError').innerText = 'Incorrect captcha';
        ok = false;
    } else document.getElementById('loginCaptchaError').innerText = '';
    if (ok) {
        let storedData = localStorage.getItem('employeeCareerData');
        if (storedData && JSON.parse(storedData).email === email) {
            let data = JSON.parse(storedData);
            let rec = buildRecommendation(data.interest, data.workPref);
            document.getElementById('resultMessageContent').innerHTML = `Welcome back ${data.name}<br/><br/>${rec}`;
            document.getElementById('resultContainer').classList.add('active');
        } else {
            alert('Access verified. No profile found — please complete registration.');
        }
    }
});

// PDF EXPORT
document.getElementById('exportPdfButton').addEventListener('click', () => {
    const card = document.getElementById('resultContainer');
    if (!card.classList.contains('active')) {
        alert('No career report available. Please complete registration first.');
        return;
    }
    html2pdf().set({
        margin: 0.5,
        filename: 'Career_Development_Plan.pdf',
        image: { type: 'jpeg', quality: 0.92 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    }).from(card).save();
});

resetMultiStep();