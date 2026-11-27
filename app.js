/**
 * B.Voc Study Hub - 26 Exam & Official Classroom Reference PDFs
 * Always Dark, Fast & Mobile-First Logic
 */

const resourcesData = [
  // ==========================================
  // 1. WEBCRAFT (ESMAT-111)
  // ==========================================
  {
    id: "webcraft-imp",
    title: "WebCraft: Top 25 Most IMP Questions & Answers",
    subject: "webcraft",
    subjectName: "WebCraft (HTML)",
    type: "imp",
    typeName: "🔥 25 MIMP Q&A",
    badgeClass: "vmvimp",
    desc: "Clean white specification format: 25 high-yield exam questions covering all 5 units from official Question Bank.",
    pdfPath: "pdfs/webcraft/Html_WebCraft_IMP_Questions_Ans.pdf",
    filename: "Html_WebCraft_IMP_Questions_Ans.pdf",
    size: "342 KB",
    pages: "13 Pages",
    tags: ["html", "html5", "css", "imp", "box model", "flexbox", "tables", "forms", "svg", "esmat-111"]
  },
  {
    id: "webcraft-sticky",
    title: "WebCraft: Fast Sticky Notes Revision (All 7 Ch)",
    subject: "webcraft",
    subjectName: "WebCraft (HTML)",
    type: "sticky",
    typeName: "📌 Sticky Notes",
    badgeClass: "sticky",
    desc: "Complete 7-chapter quick revision notes: networks, internet, HTML5 tags, tables, SVG, CSS, Flexbox & animations.",
    pdfPath: "pdfs/webcraft/Html_WebCraft_StickyNotes.pdf",
    filename: "Html_WebCraft_StickyNotes.pdf",
    size: "216 KB",
    pages: "4 Pages",
    tags: ["html", "sticky notes", "quick revision", "css", "selectors", "box model"]
  },
  {
    id: "webcraft-cr-notes",
    title: "WebCraft: Official Teacher Lecture Notes (Classroom)",
    subject: "webcraft",
    subjectName: "WebCraft (HTML)",
    type: "classroom",
    typeName: "📂 Classroom Notes",
    badgeClass: "classroom",
    desc: "Original comprehensive lecture notes posted by teacher Sunny Jadhav in Google Classroom.",
    pdfPath: "pdfs/webcraft/WebCraft_Classroom_Full_Notes.pdf",
    filename: "WebCraft_Classroom_Full_Notes.pdf",
    size: "132 KB",
    pages: "8 Pages",
    tags: ["classroom", "official notes", "sunny jadhav", "lecture notes", "webcraft"]
  },
  {
    id: "webcraft-cr-qb",
    title: "ESMAT-111: Official Question Bank (Classroom)",
    subject: "webcraft",
    subjectName: "WebCraft (HTML)",
    type: "classroom",
    typeName: "📂 Question Bank",
    badgeClass: "classroom",
    desc: "Official comprehensive college question bank from teacher Sunny Jadhav covering Unit 1 to Unit 5.",
    pdfPath: "pdfs/webcraft/ESMAT111_Classroom_Official_Question_Bank.pdf",
    filename: "ESMAT111_Classroom_Official_Question_Bank.pdf",
    size: "87 KB",
    pages: "4 Pages",
    tags: ["classroom", "question bank", "esmat-111", "exam bank", "webcraft"]
  },
  {
    id: "webcraft-cr-assign",
    title: "WebCraft: Official Classroom Assignment PDF",
    subject: "webcraft",
    subjectName: "WebCraft (HTML)",
    type: "classroom",
    typeName: "📂 Assignment",
    badgeClass: "classroom",
    desc: "Official assignment document and problem statements distributed via Google Classroom.",
    pdfPath: "pdfs/webcraft/WebCraft_Classroom_Assignment.pdf",
    filename: "WebCraft_Classroom_Assignment.pdf",
    size: "2.4 MB",
    pages: "10 Pages",
    tags: ["classroom", "assignment", "practical", "webcraft"]
  },
  {
    id: "webcraft-cr-project-guide",
    title: "Static Web Design: Project Submission Guidelines",
    subject: "webcraft",
    subjectName: "WebCraft (HTML)",
    type: "classroom",
    typeName: "📂 Project Guide",
    badgeClass: "classroom",
    desc: "Official departmental guidelines for submitting the SDSEP-111 Static Web Design term project.",
    pdfPath: "pdfs/webcraft/Static_Web_Project_Submission_Guidelines.pdf",
    filename: "Static_Web_Project_Submission_Guidelines.pdf",
    size: "313 KB",
    pages: "4 Pages",
    tags: ["classroom", "project guidelines", "static web", "sdsep-111", "submission"]
  },
  {
    id: "webcraft-cr-project-template",
    title: "Static Web Design: Official Report Template (Header, Cert, Index)",
    subject: "webcraft",
    subjectName: "WebCraft (HTML)",
    type: "classroom",
    typeName: "📂 Project Template",
    badgeClass: "classroom",
    desc: "Official format template including Header Page, Certificate, Acknowledgement, Index sequence, and Synopsis.",
    pdfPath: "pdfs/webcraft/Static_Web_Design_Project_Report_Template.pdf",
    filename: "Static_Web_Design_Project_Report_Template.pdf",
    size: "109 KB",
    pages: "5 Pages",
    tags: ["classroom", "project template", "certificate", "acknowledgement", "index", "synopsis"]
  },
  {
    id: "webcraft-cr-syl",
    title: "ESMAT-111: Official WebCraft Syllabus & COs",
    subject: "webcraft",
    subjectName: "WebCraft (HTML)",
    type: "classroom",
    typeName: "📂 Syllabus",
    badgeClass: "classroom",
    desc: "Official curriculum specification detailing 30 lecture breakdowns, modules, and course outcomes.",
    pdfPath: "pdfs/webcraft/ESMAT111_Classroom_Syllabus.pdf",
    filename: "ESMAT111_Classroom_Syllabus.pdf",
    size: "73 KB",
    pages: "2 Pages",
    tags: ["classroom", "syllabus", "course outcome", "webcraft"]
  },

  // ==========================================
  // 2. CIRCUIT-C (ESMAT-112)
  // ==========================================
  {
    id: "circuit-c-imp",
    title: "Circuit-C: Top 25 Most IMP Questions & Answers",
    subject: "circuit_c",
    subjectName: "Circuit-C",
    type: "imp",
    typeName: "🔥 25 MIMP Q&A",
    badgeClass: "vmvimp",
    desc: "Clean white specification format: 25 high-yield C programming questions on tokens, pointers, DMA, structs & files.",
    pdfPath: "pdfs/circuit_c/CircuitC_IMP_Questions_Ans.pdf",
    filename: "CircuitC_IMP_Questions_Ans.pdf",
    size: "327 KB",
    pages: "10 Pages",
    tags: ["c", "circuit c", "pointers", "malloc", "strings", "recursion", "arrays", "structures", "files", "esmat-112"]
  },
  {
    id: "circuit-c-sticky",
    title: "Circuit-C: Complete Sticky Notes (All 10 Ch)",
    subject: "circuit_c",
    subjectName: "Circuit-C",
    type: "sticky",
    typeName: "📌 Sticky Notes",
    badgeClass: "sticky",
    desc: "High-yield revision notes: algorithms, flowcharts, C tokens, control structures, functions, pointers, DMA, and file handling.",
    pdfPath: "pdfs/circuit_c/CircuitC_StickyNotes.pdf",
    filename: "CircuitC_StickyNotes.pdf",
    size: "193 KB",
    pages: "3 Pages",
    tags: ["c", "circuit c", "sticky notes", "syntax", "loops", "dma"]
  },
  {
    id: "circuit-c-cr-notes1",
    title: "Circuit-C: College Lecture Notes (Part-1)",
    subject: "circuit_c",
    subjectName: "Circuit-C",
    type: "classroom",
    typeName: "📂 Classroom Notes",
    badgeClass: "classroom",
    desc: "Official college classroom handout notes covering C fundamentals and control statements.",
    pdfPath: "pdfs/circuit_c/CircuitC_Classroom_Notes_Part1.pdf",
    filename: "CircuitC_Classroom_Notes_Part1.pdf",
    size: "140 KB",
    pages: "3 Pages",
    tags: ["c", "circuit c", "classroom notes", "part 1"]
  },
  {
    id: "circuit-c-cr-notes2",
    title: "Circuit-C: College Lecture Notes (Part-2)",
    subject: "circuit_c",
    subjectName: "Circuit-C",
    type: "classroom",
    typeName: "📂 Classroom Notes",
    badgeClass: "classroom",
    desc: "Official college classroom handout notes covering functions, pointers, and structures.",
    pdfPath: "pdfs/circuit_c/CircuitC_Classroom_Notes_Part2.pdf",
    filename: "CircuitC_Classroom_Notes_Part2.pdf",
    size: "82 KB",
    pages: "1 Page",
    tags: ["c", "circuit c", "classroom notes", "part 2"]
  },

  // ==========================================
  // 3. PHP PROGRAMMING (SDMAT-111)
  // ==========================================
  {
    id: "php-imp",
    title: "PHP Programming: Top 25 Most IMP Questions & Answers",
    subject: "php",
    subjectName: "PHP",
    type: "imp",
    typeName: "🔥 25 MIMP Q&A",
    badgeClass: "vmvimp",
    desc: "Clean white specification format: 25 core theory questions covering client-server lifecycle, superglobals, sessions & MySQL.",
    pdfPath: "pdfs/php/PHP_IMP_Questions_Ans.pdf",
    filename: "PHP_IMP_Questions_Ans.pdf",
    size: "270 KB",
    pages: "10 Pages",
    tags: ["php", "server", "mysql", "sessions", "cookies", "superglobals", "forms", "sdmat-111"]
  },
  {
    id: "php-sticky",
    title: "PHP Programming: Fast Sticky Notes Revision",
    subject: "php",
    subjectName: "PHP",
    type: "sticky",
    typeName: "📌 Sticky Notes",
    badgeClass: "sticky",
    desc: "Quick revision summary: variables, arrays, foreach, GET/POST processing, state cookies/sessions & MySQL connectivity.",
    pdfPath: "pdfs/php/PHP_StickyNotes.pdf",
    filename: "PHP_StickyNotes.pdf",
    size: "164 KB",
    pages: "3 Pages",
    tags: ["php", "sticky notes", "cheat sheet", "web development"]
  },
  {
    id: "php-cr-notes",
    title: "PHP: 35-Page Comprehensive College Notes",
    subject: "php",
    subjectName: "PHP",
    type: "classroom",
    typeName: "📂 Classroom Notes",
    badgeClass: "classroom",
    desc: "Complete 35-page official college lecture book covering full PHP programming syllabus in detail.",
    pdfPath: "pdfs/php/PHP_Classroom_Full_Text_Notes.pdf",
    filename: "PHP_Classroom_Full_Text_Notes.pdf",
    size: "224 KB",
    pages: "35 Pages",
    tags: ["php", "college notes", "full book", "classroom", "comprehensive"]
  },

  // ==========================================
  // 4. DATABASE MANAGEMENT SYSTEM (SDMAT-112)
  // ==========================================
  {
    id: "dbms-imp",
    title: "DBMS: Top 25 Most IMP Questions & Answers",
    subject: "dbms",
    subjectName: "DBMS",
    type: "imp",
    typeName: "🔥 25 MIMP Q&A",
    badgeClass: "vmvimp",
    desc: "Clean white specification format: 25 high-yield questions on 3-tier architecture, ER modeling, keys, normal forms, SQL & ACID.",
    pdfPath: "pdfs/dbms/DBMS_IMP_Questions_Ans.pdf",
    filename: "DBMS_IMP_Questions_Ans.pdf",
    size: "295 KB",
    pages: "10 Pages",
    tags: ["dbms", "sql", "normalization", "1nf", "2nf", "3nf", "bcnf", "acid", "er diagram", "keys", "sdmat-112"]
  },
  {
    id: "dbms-sticky",
    title: "DBMS: Complete Sticky Notes (All Units)",
    subject: "dbms",
    subjectName: "DBMS",
    type: "sticky",
    typeName: "📌 Sticky Notes",
    badgeClass: "sticky",
    desc: "Core summary: File vs DBMS, Super/Candidate/Foreign keys, 1NF to BCNF rules, Joins, and transaction states.",
    pdfPath: "pdfs/dbms/DBMS_StickyNotes.pdf",
    filename: "DBMS_StickyNotes.pdf",
    size: "143 KB",
    pages: "3 Pages",
    tags: ["dbms", "sticky notes", "sql", "revision"]
  },
  {
    id: "dbms-cr-syl",
    title: "DBMS: Official College Syllabus & Outcomes",
    subject: "dbms",
    subjectName: "DBMS",
    type: "classroom",
    typeName: "📂 Syllabus",
    badgeClass: "classroom",
    desc: "Official curriculum document defining Relational design, ER models, SQL queries, and course objectives.",
    pdfPath: "pdfs/dbms/DBMS_Official_Classroom_Syllabus.pdf",
    filename: "DBMS_Official_Classroom_Syllabus.pdf",
    size: "394 KB",
    pages: "1 Page",
    tags: ["dbms", "syllabus", "classroom", "curriculum"]
  },

  // ==========================================
  // 5. GIKST-111 (भारतीय ज्ञान प्रणाली)
  // ==========================================
  {
    id: "gikst-imp",
    title: "GIKST-111: भारतीय ज्ञान प्रणाली Top 25 Most IMP Q&A",
    subject: "gikst",
    subjectName: "GIKST (मराठी)",
    type: "imp",
    typeName: "🔥 25 MIMP Q&A",
    badgeClass: "vmvimp",
    desc: "स्वच्छ A4 फॉरमॅट: ४ वेद, उपवेद, षड्दर्शने, गुरुकुल पद्धती, तक्षशिला-नालंदा, आर्यभट, चरक, सुश्रुत व आदि शंकराचार्य.",
    pdfPath: "pdfs/gikst/GIKST_IMP_Questions_Ans_Marathi.pdf",
    filename: "GIKST_IMP_Questions_Ans_Marathi.pdf",
    size: "326 KB",
    pages: "7 Pages",
    tags: ["gikst", "iks", "marathi", "vedas", "darshanas", "nalanda", "aryabhata", "charaka", "gikst-111"]
  },
  {
    id: "gikst-sticky",
    title: "GIKST-111: जलद उजळणी टिपणे (Sticky Notes)",
    subject: "gikst",
    subjectName: "GIKST (मराठी)",
    type: "sticky",
    typeName: "📌 Sticky Notes",
    badgeClass: "sticky",
    desc: "परीक्षेसाठी महत्त्वाचे सर्व मुद्दे: वेद, वेदांगे, षड्दर्शने, प्राचीन विद्यापीठे आणि भारतीय विज्ञान.",
    pdfPath: "pdfs/gikst/GIKST_StickyNotes_Marathi.pdf",
    filename: "GIKST_StickyNotes_Marathi.pdf",
    size: "181 KB",
    pages: "2 Pages",
    tags: ["gikst", "sticky notes", "marathi", "quick revision"]
  },
  {
    id: "gikst-cr-ch1",
    title: "GIKST-111: Official Marathi Notes (Chapter-1)",
    subject: "gikst",
    subjectName: "GIKST (मराठी)",
    type: "classroom",
    typeName: "📂 Classroom Notes",
    badgeClass: "classroom",
    desc: "अधिकृत १८ पानांची कॉलेज संदर्भ पुस्तिका: भारतीय संस्कृती व वेद परंपरा.",
    pdfPath: "pdfs/gikst/GIKST_Classroom_Chapter1_Marathi.pdf",
    filename: "GIKST_Classroom_Chapter1_Marathi.pdf",
    size: "1.9 MB",
    pages: "18 Pages",
    tags: ["gikst", "classroom", "chapter 1", "marathi notes"]
  },
  {
    id: "gikst-cr-ch2",
    title: "GIKST-111: Official Marathi Notes (Chapter-2)",
    subject: "gikst",
    subjectName: "GIKST (मराठी)",
    type: "classroom",
    typeName: "📂 Classroom Notes",
    badgeClass: "classroom",
    desc: "अधिकृत ४० पानांची कॉलेज संदर्भ पुस्तिका: भारतीय विज्ञान, कला व तत्त्वज्ञान.",
    pdfPath: "pdfs/gikst/GIKST_Classroom_Chapter2_Marathi.pdf",
    filename: "GIKST_Classroom_Chapter2_Marathi.pdf",
    size: "953 KB",
    pages: "40 Pages",
    tags: ["gikst", "classroom", "chapter 2", "marathi notes", "comprehensive"]
  },

  // ==========================================
  // 6. ENVIRONMENTAL AWARENESS (VEAET-111)
  // ==========================================
  {
    id: "environment-imp",
    title: "Environment: Top 25 Most IMP Questions & Answers",
    subject: "environment",
    subjectName: "Environment",
    type: "imp",
    typeName: "🔥 25 MIMP Q&A",
    badgeClass: "vmvimp",
    desc: "Clean white specification format: 25 high-yield questions on ecosystems, biodiversity hotspots, 5R waste hierarchy & Acts.",
    pdfPath: "pdfs/environment/Environment_IMP_Questions_Ans.pdf",
    filename: "Environment_IMP_Questions_Ans.pdf",
    size: "233 KB",
    pages: "9 Pages",
    tags: ["environment", "ecosystem", "biodiversity", "pollution", "waste", "hotspots", "epa 1986", "veaet-111"]
  },
  {
    id: "environment-sticky",
    title: "Environment: Complete Sticky Notes (Modules 1 & 2)",
    subject: "environment",
    subjectName: "Environment",
    type: "sticky",
    typeName: "📌 Sticky Notes",
    badgeClass: "sticky",
    desc: "Fast revision summary: Lindeman 10% law, In-situ/Ex-situ conservation, greenhouse physics, ozone depletion, and statutory acts.",
    pdfPath: "pdfs/environment/Environment_StickyNotes.pdf",
    filename: "Environment_StickyNotes.pdf",
    size: "107 KB",
    pages: "2 Pages",
    tags: ["environment", "sticky notes", "quick revision", "acts"]
  },

  // ==========================================
  // 7. MARATHI-I (MAAET-111)
  // ==========================================
  {
    id: "marathi-imp",
    title: "व्यावहारिक मराठी: Top 25 Most IMP Questions & Answers",
    subject: "marathi",
    subjectName: "Marathi (MAAET)",
    type: "imp",
    typeName: "🔥 25 MIMP Q&A",
    badgeClass: "vmvimp",
    desc: "कॉलेज प्रश्नपत्रिकेनुसार: भाषिक कौशल्ये, कार्यालयीन पत्र, माहिती अधिकार २००५, संगणकीय मराठी व 'कांचनमृग' (जी. ए. कुलकर्णी).",
    pdfPath: "pdfs/marathi/Marathi_MAAET111_IMP_Questions_Ans.pdf",
    filename: "Marathi_MAAET111_IMP_Questions_Ans.pdf",
    size: "440 KB",
    pages: "7 Pages",
    tags: ["marathi", "maaet-111", "kanchanmrug", "g a kulkarni", "rti 2005", "patralekhan", "paribhashik"]
  },
  {
    id: "marathi-sticky",
    title: "व्यावहारिक मराठी: जलद उजळणी टिपणे (Sticky Notes)",
    subject: "marathi",
    subjectName: "Marathi (MAAET)",
    type: "sticky",
    typeName: "📌 Sticky Notes",
    badgeClass: "sticky",
    desc: "चार भाषिक कौशल्ये, पत्रलेखन नियम, RTI २००५ (१२ ऑक्टोबर २००५), पारिभाषिक संगणक शब्द व कांचनमृग आशय.",
    pdfPath: "pdfs/marathi/Marathi_MAAET111_StickyNotes.pdf",
    filename: "Marathi_MAAET111_StickyNotes.pdf",
    size: "155 KB",
    pages: "2 Pages",
    tags: ["marathi", "sticky notes", "quick revision", "maaet-111"]
  }
];

let activeSubject = "all";
let activeType = "all";
let searchQuery = "";

const cardsGrid = document.getElementById("cardsGrid");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const subjectTabs = document.getElementById("subjectTabs");
const typePills = document.getElementById("typePills");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const whatsappShare = document.getElementById("whatsappShare");

const pdfModal = document.getElementById("pdfModal");
const pdfFrame = document.getElementById("pdfFrame");
const modalPdfTitle = document.getElementById("modalPdfTitle");
const modalDownloadBtn = document.getElementById("modalDownloadBtn");
const modalOpenTabBtn = document.getElementById("modalOpenTabBtn");
const modalCloseBtn = document.getElementById("modalCloseBtn");

const timetableBtn = document.getElementById("timetableBtn");
const timetableModal = document.getElementById("timetableModal");
const closeTimetableBtn = document.getElementById("closeTimetableBtn");

function renderCards() {
  const filtered = resourcesData.filter(item => {
    const matchesSubject = (activeSubject === "all" || item.subject === activeSubject);
    const matchesType = (activeType === "all" || item.type === activeType);
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q ||
      item.title.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.subjectName.toLowerCase().includes(q) ||
      item.tags.some(t => t.toLowerCase().includes(q));

    return matchesSubject && matchesType && matchesSearch;
  });

  resultsCount.innerHTML = `Showing <b>${filtered.length}</b> of ${resourcesData.length} PDFs`;

  if (filtered.length === 0) {
    cardsGrid.style.display = "none";
    emptyState.style.display = "block";
    return;
  }

  cardsGrid.style.display = "grid";
  emptyState.style.display = "none";

  cardsGrid.innerHTML = filtered.map(item => `
    <div class="card" data-id="${item.id}">
      <div class="card-top">
        <span class="subject-badge">${item.subjectName}</span>
        <span class="type-badge ${item.badgeClass}">${item.typeName}</span>
      </div>
      <h3 class="card-title">${item.title}</h3>
      <p class="card-desc">${item.desc}</p>
      <div class="card-meta">
        <span>📄 ${item.pages}</span>
        <span>💾 ${item.size}</span>
      </div>
      <div class="card-actions">
        <button class="btn btn-read" onclick="handleReadPdf('${item.pdfPath}', '${item.title.replace(/'/g, "\\'")}')">
          📖 Read
        </button>
        <a href="${item.pdfPath}" download="${item.filename}" class="btn btn-download">
          ⬇️ Download
        </a>
      </div>
    </div>
  `).join("");
}

window.handleReadPdf = function(pdfUrl, title) {
  if (window.innerWidth <= 768) {
    window.open(pdfUrl, "_blank");
    return;
  }
  modalPdfTitle.textContent = title;
  modalDownloadBtn.href = pdfUrl;
  modalDownloadBtn.download = pdfUrl.split("/").pop();
  modalOpenTabBtn.href = pdfUrl;
  pdfFrame.src = pdfUrl;
  pdfModal.classList.add("active");
};

function closePdfModal() {
  pdfModal.classList.remove("active");
  pdfFrame.src = "";
}

if (modalCloseBtn) modalCloseBtn.addEventListener("click", closePdfModal);
if (pdfModal) {
  pdfModal.addEventListener("click", (e) => {
    if (e.target === pdfModal) closePdfModal();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePdfModal();
    if (timetableModal) timetableModal.classList.remove("active");
  }
});

if (timetableBtn && timetableModal) {
  timetableBtn.addEventListener("click", () => timetableModal.classList.add("active"));
  closeTimetableBtn.addEventListener("click", () => timetableModal.classList.remove("active"));
  timetableModal.addEventListener("click", (e) => {
    if (e.target === timetableModal) timetableModal.classList.remove("active");
  });
}

if (subjectTabs) {
  subjectTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".subj-btn");
    if (!btn) return;
    subjectTabs.querySelectorAll(".subj-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeSubject = btn.dataset.subject;
    renderCards();
  });
}

if (typePills) {
  typePills.addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    typePills.querySelectorAll(".seg-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeType = btn.dataset.type;
    renderCards();
  });
}

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    clearSearch.style.display = searchQuery ? "block" : "none";
    renderCards();
  });
}

if (clearSearch) {
  clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearSearch.style.display = "none";
    searchInput.focus();
    renderCards();
  });
}

if (resetFiltersBtn) {
  resetFiltersBtn.addEventListener("click", () => {
    activeSubject = "all";
    activeType = "all";
    searchQuery = "";
    searchInput.value = "";
    clearSearch.style.display = "none";
    
    subjectTabs.querySelectorAll(".subj-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.subject === "all");
    });
    typePills.querySelectorAll(".seg-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.type === "all");
    });
    renderCards();
  });
}

if (whatsappShare) {
  whatsappShare.addEventListener("click", () => {
    const message = `🔥 B.Voc Sem-1 All 7 Subjects Sticky Notes, 25 MIMP Q&A & Official Classroom PDFs are LIVE! Read or download directly on your phone:\n${window.location.href}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`, "_blank");
  });
}

document.addEventListener("DOMContentLoaded", renderCards);
