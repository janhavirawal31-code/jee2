const chaptersData = [
    {
        id: "phy-rot",
        subject: "Physics",
        title: "Rotational Motion",
        weightage: "High Yield (2-3 Qs)",
        highYield: true,
        summary: "Crucial mechanics chapter connecting linear kinematics with angular dynamics and conservation laws.",
        formulas: [
            { label: "Moment of Inertia (Parallel Axis)", eq: "I = I_cm + M·d²" },
            { label: "Torque & Angular Momentum", eq: "τ = r × F = dL/dt = I·α" },
            { label: "Rolling Kinetic Energy", eq: "K = ½·m·v² · (1 + k²/R²)" },
            { label: "Acceleration on Inclined Plane", eq: "a = g·sin(θ) / (1 + I_cm / mR²)" }
        ],
        tips: [
            "Always check if friction is sufficient for pure rolling: f_req ≤ μ_s · N.",
            "Angular momentum is conserved about the point of contact during pure rolling on a fixed surface."
        ]
    },
    {
        id: "phy-elec",
        subject: "Physics",
        title: "Electrostatics & Gauss Law",
        weightage: "High Yield (2-3 Qs)",
        highYield: true,
        summary: "Foundation of Electromagnetism. Heavy focus on symmetry, dipole interactions, and conductor properties.",
        formulas: [
            { label: "Gauss's Law", eq: "∮ E · dA = q_in / ε₀" },
            { label: "Electric Field on Axis of Ring", eq: "E = k·Q·x / (R² + x²)^(3/2)" },
            { label: "Potential Energy of Dipole", eq: "U = -p · E = -pE·cos(θ)" },
            { label: "Electrostatic Pressure", eq: "P = σ² / (2ε₀)" }
        ],
        tips: [
            "Inside a solid conducting sphere, E = 0 and electric potential V is constant throughout.",
            "Earthing a conductor makes its net electric potential zero, not its charge."
        ]
    },
    {
        id: "phy-mod",
        subject: "Physics",
        title: "Modern Physics (Dual Nature & Atoms)",
        weightage: "Super High Yield (3-4 Qs)",
        highYield: true,
        summary: "Highest ROI chapter in JEE Physics. Direct formula-based numericals with minimal calculus.",
        formulas: [
            { label: "Einstein's Photoelectric Eq", eq: "K_max = hν - φ₀ = e·V_s" },
            { label: "de Broglie Wavelength", eq: "λ = h / p = h / √(2mK)" },
            { label: "Bohr Radius & Energy", eq: "r_n = 0.529·(n²/Z) Å  |  E_n = -13.6·(Z²/n²) eV" },
            { label: "Radioactive Decay Law", eq: "N = N₀·e^(-λt)  |  T_1/2 = 0.693 / λ" }
        ],
        tips: [
            "Use hc ≈ 12400 eV·Å to save massive calculation time in JEE Main.",
            "Stopping potential depends only on frequency, never on light intensity."
        ]
    },
    {
        id: "chem-thermo",
        subject: "Chemistry",
        title: "Chemical Thermodynamics",
        weightage: "High Yield (2 Qs)",
        highYield: true,
        summary: "Governs energy changes, spontaneity, and equilibrium feasibility across physical and chemical processes.",
        formulas: [
            { label: "First Law (IUPAC Convention)", eq: "ΔU = q + w" },
            { label: "Isothermal Reversible Work", eq: "w = -2.303·nRT·log(V₂ / V₁)" },
            { label: "Gibbs Helmholtz Equation", eq: "ΔG = ΔH - T·ΔS" },
            { label: "Equilibrium Constant Relation", eq: "ΔG° = -2.303·RT·log(K_eq)" }
        ],
        tips: [
            "Watch sign conventions! In Chemistry, work done BY the system is negative (w < 0).",
            "For an adiabatic free expansion of an ideal gas: q = 0, w = 0, ΔU = 0, ΔT = 0."
        ]
    },
    {
        id: "chem-coord",
        subject: "Chemistry",
        title: "Coordination Compounds",
        weightage: "Super High Yield (2-3 Qs)",
        highYield: true,
        summary: "Most important Inorganic Chemistry chapter. Focus on CFT, hybridization, isomerism, and magnetic moment.",
        formulas: [
            { label: "Spin-Only Magnetic Moment", eq: "μ = √[n(n + 2)] BM" },
            { label: "CFSE in Octahedral Field", eq: "CFSE = [-0.4·t₂g + 0.6·eg]·Δ₀ + xP" },
            { label: "Octahedral vs Tetrahedral Splitting", eq: "Δ_t ≈ (4/9)·Δ₀" }
        ],
        tips: [
            "Spectrochemical Series: I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O < NH₃ < en < CN⁻ < CO.",
            "In 3d series, Co³⁺ acts as a strong-field pairing partner with H₂O and C₂O₄²⁻."
        ]
    },
    {
        id: "chem-goc",
        subject: "Chemistry",
        title: "GOC & Reaction Intermediates",
        weightage: "Core Foundation (2 Qs)",
        highYield: true,
        summary: "Backbone of Organic Chemistry. Determines acidic/basic strength, carbocation stability, and aromaticity.",
        formulas: [
            { label: "Hückel's Aromaticity Rule", eq: "π electrons = 4n + 2  (n = 0, 1, 2...)" },
            { label: "Electronic Stability Order", eq: "Aromatic > Resonance > Hyperconjugation > Inductive" }
        ],
        tips: [
            "Ortho-effect makes ortho-substituted benzoic acids stronger than benzoic acid regardless of EDG/EWG.",
            "Always check for carbocation rearrangement (hydride/methyl/ring expansion) before final product."
        ]
    },
    {
        id: "math-calc",
        subject: "Maths",
        title: "Definite Integration",
        weightage: "Super High Yield (2-3 Qs)",
        highYield: true,
        summary: "King of JEE Calculus. Properties of definite integrals solve 80% of JEE problems in under 4 lines.",
        formulas: [
            { label: "King's Property", eq: "∫[a→b] f(x) dx = ∫[a→b] f(a + b - x) dx" },
            { label: "Queen's Property", eq: "∫[0→2a] f(x) dx = ∫[0→a] [f(x) + f(2a - x)] dx" },
            { label: "Leibniz Rule", eq: "d/dx ∫[g(x)→h(x)] f(t) dt = f(h(x))·h'(x) - f(g(x))·g'(x)" }
        ],
        tips: [
            "Whenever limits are -a to +a, immediately test if f(x) is odd or even.",
            "Limit as a sum: replace r/n → x, 1/n → dx, and Σ → ∫."
        ]
    },
    {
        id: "math-vec",
        subject: "Maths",
        title: "Vectors & 3D Geometry",
        weightage: "Super High Yield (3-4 Qs)",
        highYield: true,
        summary: "Guaranteed scoring unit in JEE Main & Advanced. Visualize lines and planes using dot & cross products.",
        formulas: [
            { label: "Shortest Distance (Skew Lines)", eq: "d = |(a₂ - a₁) · (b₁ × b₂)| / |b₁ × b₂|" },
            { label: "Vector Triple Product", eq: "a × (b × c) = (a·c)b - (a·b)c" },
            { label: "Image of Point in Plane", eq: "(x-x₁)/a = (y-y₁)/b = (z-z₁)/c = -2(ax₁+by₁+cz₁+d)/(a²+b²+c²)" }
        ],
        tips: [
            "If 3 vectors are coplanar, their Scalar Triple Product [a b c] = 0.",
            "Always assume a general point on a line using parameter λ to find foot of perpendicular."
        ]
    },
    {
        id: "math-mat",
        subject: "Maths",
        title: "Matrices & Determinants",
        weightage: "High Yield (2 Qs)",
        highYield: true,
        summary: "Algebra powerhouse. Focus on adjoint properties, Cayley-Hamilton theorem, and Cramer's rule.",
        formulas: [
            { label: "Adjoint Determinant", eq: "|adj(A)| = |A|^(n - 1)" },
            { label: "Adjoint of Adjoint", eq: "adj(adj(A)) = |A|^(n - 2) · A" },
            { label: "Inverse Formula", eq: "A⁻¹ = adj(A) / |A|   (|A| ≠ 0)" }
        ],
        tips: [
            "For a 3×3 skew-symmetric matrix, determinant is always 0.",
            "Check consistency of linear equations using Δ, Δ₁, Δ₂, Δ₃ carefully."
        ]
    }
];

let currentSubject = 'all';
let completedChapters = JSON.parse(localStorage.getItem('jeeZenCompleted') || '[]');

function filterSubject(sub) {
    currentSubject = sub;
    document.querySelectorAll('.sub-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById('btn-' + sub).classList.add('active');
    renderChapters();
}

function renderChapters() {
    const grid = document.getElementById('chapters-grid');
    const query = document.getElementById('search-input').value.toLowerCase();
    const highYieldOnly = document.getElementById('high-yield-toggle').checked;

    grid.textContent = '';

    const filtered = chaptersData.filter(ch => {
        const matchSub = currentSubject === 'all' || ch.subject === currentSubject;
        const matchYield = !highYieldOnly || ch.highYield;
        const matchQuery = ch.title.toLowerCase().includes(query) ||
                           ch.summary.toLowerCase().includes(query) ||
                           ch.formulas.some(f => f.label.toLowerCase().includes(query));
        return matchSub && matchYield && matchQuery;
    });

    filtered.forEach(ch => {
        const isDone = completedChapters.includes(ch.id);

        const card = document.createElement('div');
        card.className = 'bento-card chapter-card';
        card.onclick = () => openModal(ch.id);

        const topWrap = document.createElement('div');
        const headerRow = document.createElement('div');
        headerRow.style.cssText = 'display:flex; justify-content:space-between; align-items:center; gap:8px;';

        const badge = document.createElement('span');
        badge.className = 'badge badge-' + ch.subject;
        badge.textContent = ch.subject;

        const status = document.createElement('span');
        if (isDone) {
            status.style.cssText = 'font-size:12px; font-weight:700; color:#34d399;';
            status.textContent = '✓ Revised';
        } else {
            status.className = 'mono';
            status.style.cssText = 'font-size:11px; color:#71717a;';
            status.textContent = ch.weightage;
        }

        headerRow.appendChild(badge);
        headerRow.appendChild(status);

        const title = document.createElement('div');
        title.className = 'chapter-title';
        title.textContent = ch.title;

        const summary = document.createElement('div');
        summary.className = 'chapter-summary';
summary.textContent = ch.summary;
topWrap.appendChild(headerRow);
topWrap.appendChild(title);
topWrap.appendChild(summary);
const footer = document.createElement('div');
footer.className = 'chapter-footer';
const countSpan = document.createElement('span');
countSpan.className = 'mono';
countSpan.textContent = ch.formulas.length + ' Key Formulas';
const openSpan = document.createElement('span');
openSpan.style.cssText = 'color:#e4e4e7; font-weight:600;';
openSpan.textContent = 'Open Sheet ↗';
footer.appendChild(countSpan);
footer.appendChild(openSpan);
card.appendChild(topWrap);
card.appendChild(footer);
grid.appendChild(card);
});
updateProgressUI();
}
function updateProgressUI() {
const total = chaptersData.length;
const done = completedChapters.length;
const pct = Math.round((done / total) * 100);
document.getElementById('progress-percent').textContent = pct + '%';
document.getElementById('progress-bar').style.width = pct + '%';
document.getElementById('completed-count').textContent = done + ' / ' + total + ' Chapters Revised';
}
function toggleChapterDone(id) {
if (completedChapters.includes(id)) {
completedChapters = completedChapters.filter(item => item !== id);
} else {
completedChapters.push(id);
}
localStorage.setItem('jeeZenCompleted', JSON.stringify(completedChapters));
renderChapters();
openModal(id);
}
function resetProgress() {
completedChapters.length = 0;
localStorage.removeItem('jeeZenCompleted');
renderChapters();
}
function openModal(id) {
const ch = chaptersData.find(c => c.id === id);
if (!ch) return;
const isDone = completedChapters.includes(ch.id);
const subBadge = document.getElementById('modal-subject');
subBadge.className = 'badge badge-' + ch.subject;
subBadge.textContent = ch.subject;
document.getElementById('modal-weightage').textContent = ch.weightage;
document.getElementById('modal-title').textContent = ch.title;
const body = document.getElementById('modal-body');
body.textContent = '';
const summaryBox = document.createElement('div');
summaryBox.style.cssText = 'background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); padding:14px; border-radius:14px; font-size:13.5px; color:#d4d4d8;';
summaryBox.textContent = ch.summary;
body.appendChild(summaryBox);
const fSection = document.createElement('div');
const fHeading = document.createElement('div');
fHeading.className = 'card-label';
fHeading.style.cssText = 'color:#a78bfa; margin-bottom:10px;';
fHeading.textContent = '∑ High-Yield Formula Sheet';
fSection.appendChild(fHeading);
const fList = document.createElement('div');
fList.style.cssText = 'display:flex; flex-direction:column; gap:10px;';
ch.formulas.forEach(f => {
const row = document.createElement('div');
row.className = 'formula-box';
const lbl = document.createElement('span');
lbl.style.cssText = 'font-size:12px; font-weight:600; color:#a1a1aa;';
lbl.textContent = f.label;
const eq = document.createElement('div');
eq.className = 'formula-math';
eq.textContent = f.eq;
row.appendChild(lbl);
row.appendChild(eq);
fList.appendChild(row);
});
fSection.appendChild(fList);
body.appendChild(fSection);
const tSection = document.createElement('div');
const tHeading = document.createElement('div');
tHeading.className = 'card-label';
tHeading.style.cssText = 'color:#fbbf24; margin-bottom:10px;';
tHeading.textContent = '⚡ JEE Examiner Traps & Shortcuts';
tSection.appendChild(tHeading);
const tList = document.createElement('div');
tList.style.cssText = 'display:flex; flex-direction:column; gap:8px;';
ch.tips.forEach(t => {
const tip = document.createElement('div');
tip.className = 'tip-box';
tip.textContent = '• ' + t;
tList.appendChild(tip);
});
tSection.appendChild(tList);
body.appendChild(tSection);
const completeBtn = document.getElementById('modal-complete-btn');
if (isDone) {
completeBtn.style.background = 'rgba(16, 185, 129, 0.2)';
completeBtn.style.color = '#6ee7b7';
completeBtn.style.border = '1px solid rgba(16, 185, 129, 0.4)';
completeBtn.textContent = '✓ Marked as Revised';
} else {
completeBtn.style.background = '#ffffff';
completeBtn.style.color = '#09090b';
completeBtn.style.border = 'none';
completeBtn.textContent = 'Mark Chapter Revised';
}
completeBtn.onclick = () => toggleChapterDone(ch.id);
document.getElementById('chapter-modal').classList.add('open');
}
function closeModal() {
document.getElementById('chapter-modal').classList.remove('open');
}
document.addEventListener('keydown', (e) => {
if (e.key === 'Escape') closeModal();
});
let timerSeconds = 25 * 60;
let timerInterval = null;
function updateTimerDisplay() {
const mins = Math.floor(timerSeconds / 60).toString().padStart(2, '0');
const secs = (timerSeconds % 60).toString().padStart(2, '0');
document.getElementById('timer-display').textContent = mins + ':' + secs;
}
function setTimerMode(mins) {
clearInterval(timerInterval);
timerInterval = null;
timerSeconds = mins * 60;
updateTimerDisplay();
document.getElementById('timer-toggle-btn').textContent = '▶ Start Session';
}
function toggleTimer() {
const btn = document.getElementById('timer-toggle-btn');
if (timerInterval) {
clearInterval(timerInterval);
timerInterval = null;
btn.textContent = '▶ Resume';
} else {
timerInterval = setInterval(() => {
if (timerSeconds > 0) {
timerSeconds--;
updateTimerDisplay();
} else {
clearInterval(timerInterval);
alert("Session complete! Take a 5-minute break.");
}
}, 1000);
btn.textContent = '⏸ Pause';
}
}
function resetTimer() {
setTimerMode(25);
}
renderChapters();
