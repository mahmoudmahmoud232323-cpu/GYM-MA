// --- DATA STORE & STATE ---
let workoutData = {};

// Static data - no Firebase needed
const defaultWorkoutData = {
  day1: [
    {
      name: "Barbell Back Squat",
      sets: 3,
      reps: "5",
      notes: "راحة 90 ثانية",
      type: "compound",
    },
    {
      name: "Bulgarian Split Squat",
      sets: 2,
      reps: "6/leg",
      notes: "",
      type: "isolation",
    },
    {
      name: "Leg Extension",
      sets: 2,
      reps: "10",
      notes: "",
      type: "isolation",
    },
    {
      name: "Incline Dumbbell Press",
      sets: 3,
      reps: "6",
      notes: "",
      type: "compound",
    },
    {
      name: "Weighted Chest Dip",
      sets: 2,
      reps: "5",
      notes: "لو تقدر",
      type: "compound",
    },
    { name: "Cable Fly", sets: 2, reps: "10", notes: "", type: "isolation" },
    { name: "Plank", sets: 2, reps: "40 sec", notes: "Core", type: "core" },
  ],
  day2: [
    {
      name: "Deadlift (Heavy)",
      sets: 3,
      reps: "4",
      notes: "تقيل",
      type: "compound",
    },
    { name: "RDL Dumbbell", sets: 2, reps: "6", notes: "", type: "compound" },
    {
      name: "Hamstring Curl",
      sets: 2,
      reps: "10",
      notes: "",
      type: "isolation",
    },
    {
      name: "Weighted Pull Ups",
      sets: 3,
      reps: "5",
      notes: "",
      type: "compound",
    },
    { name: "Barbell Row", sets: 2, reps: "6", notes: "", type: "compound" },
    {
      name: "Face Pull",
      sets: 2,
      reps: "12",
      notes: "أكتاف خلفية",
      type: "isolation",
    },
    {
      name: "Hanging Knee Raises",
      sets: 2,
      reps: "8",
      notes: "Core",
      type: "core",
    },
  ],
  day3: [
    {
      name: "Barbell Front Squat",
      sets: 3,
      reps: "5",
      notes: "",
      type: "compound",
    },
    {
      name: "Walking Lunges",
      sets: 2,
      reps: "8/leg",
      notes: "",
      type: "compound",
    },
    { name: "Leg Press", sets: 2, reps: "10", notes: "", type: "isolation" },
    {
      name: "Flat Barbell Bench",
      sets: 3,
      reps: "5",
      notes: "",
      type: "compound",
    },
    { name: "Dips", sets: 2, reps: "6", notes: "", type: "compound" },
    { name: "Triceps Rope", sets: 2, reps: "12", notes: "", type: "isolation" },
  ],
  day4: [
    {
      name: "Trap Bar Deadlift",
      sets: 3,
      reps: "5",
      notes: "خفيف نسبياً",
      type: "compound",
    },
    {
      name: "Back Extension",
      sets: 2,
      reps: "10",
      notes: "",
      type: "isolation",
    },
    { name: "Seated Row", sets: 3, reps: "6", notes: "", type: "compound" },
    { name: "Lat Pulldown", sets: 2, reps: "8", notes: "", type: "compound" },
    { name: "Reverse Fly", sets: 2, reps: "12", notes: "", type: "isolation" },
    { name: "Biceps Curls", sets: 2, reps: "8", notes: "", type: "isolation" },
  ],
};

// Initialize with static data
function initData() {
  workoutData = JSON.parse(JSON.stringify(defaultWorkoutData)); // Deep copy
  console.log("Workout data initialized with static data");
}

// Save data locally (using localStorage for persistence)
function saveData() {
  try {
    localStorage.setItem("workoutSchedule", JSON.stringify(workoutData));
    console.log("Workout schedule saved to localStorage.");
  } catch (error) {
    console.error("Error saving workout schedule:", error);
  }
}

// Load data from localStorage if available
function loadData() {
  try {
    const savedData = localStorage.getItem("workoutSchedule");
    if (savedData) {
      workoutData = JSON.parse(savedData);
      console.log("Workout schedule loaded from localStorage.");
    } else {
      initData();
      saveData(); // Save initial data
    }
  } catch (error) {
    console.error("Error loading workout schedule:", error);
    initData();
  }
}

// --- RENDER FUNCTIONS ---

// دالة مساعدة لإنشاء مربعات تحديد المجموعة
function createSetCheckboxes(sets) {
  let html = '<div class="checkbox-container">';
  const numSets = parseInt(sets) || 0;
  for (let i = 0; i < numSets; i++) {
    html += `
            <label class="checkbox-label">
                <input type="checkbox" class="custom-checkbox">
                <div>${i + 1}</div>
            </label>
        `;
  }
  html += "</div>";
  return html;
}

// دالة لعرض البطاقات ليوم معين
function renderDay(dayId, containerId) {
  if (!workoutData[dayId]) return;

  const container = document.getElementById(containerId);
  const data = workoutData[dayId];

  let htmlContent = "";

  data.forEach((exercise, index) => {
    const isCompound = exercise.type === "compound";
    const isCore = exercise.type === "core";

    let cardClass = "";
    let typeText = "";

    if (isCompound) {
      cardClass = "compound";
      typeText = "أساسي (Compound)";
    } else if (isCore) {
      cardClass = "core";
      typeText = "كور (Core)";
    } else {
      cardClass = "isolation";
      typeText = "عزلي (Isolation)";
    }

    const restTime = isCompound ? 90 : 60;
    const isFirst = index === 0;
    const isLast = data.length > 0 && index === data.length - 1;

    htmlContent += `
        <div id="${dayId}-ex-${index}" class="exercise-card ${cardClass}">
            <!-- Reorder Buttons -->
            <div class="reorder-controls">
                <button onclick="moveExercise('${dayId}', ${index}, -1)" 
                        class="reorder-btn" 
                        ${isFirst ? "disabled" : ""} title="نقل للأعلى">
                    <span>🔼</span>
                </button>
                <button onclick="moveExercise('${dayId}', ${index}, 1)" 
                        class="reorder-btn" 
                        ${isLast ? "disabled" : ""} title="نقل للأسفل">
                    <span>🔽</span>
                </button>
            </div>

            <!-- Exercise Details (Editable) -->
            <div style="flex-grow: 1;">
                <div class="exercise-details-header">
                    <div style="flex-grow: 1;">
                        <h4 class="flex-center">
                            <span contenteditable="true" 
                                  class="editable-field" 
                                  onblur="updateExercise(this, '${dayId}', ${index}, 'name')" 
                                  title="انقر لتعديل اسم التمرين">${
                                    exercise.name
                                  }</span>
                            
                            <!-- Type Toggle -->
                            <button onclick="toggleType('${dayId}', ${index})" 
                                    class="type-toggle-btn ${cardClass}"
                                    title="انقر لتغيير نوع التمرين">
                                ${typeText}
                            </button>
                        </h4>
                        
                        <div class="stats-row">
                            <span class="stat-item">
                                🔢 
                                <input type="number" 
                                       value="${exercise.sets}" 
                                       min="1" 
                                       max="99" 
                                       onchange="updateExercise(this, '${dayId}', ${index}, 'sets')" 
                                       class="editable-input">
                                مجموعات
                            </span>
                            <span class="stat-item">
                                🔁 
                                <input type="text" 
                                       value="${exercise.reps}" 
                                       onblur="updateExercise(this, '${dayId}', ${index}, 'reps')" 
                                       class="editable-input" style="width: 4rem;">
                                تكرار
                            </span>
                        </div>

                        <!-- Editable Notes -->
                        ${
                          exercise.notes
                            ? `<p class="exercise-notes accent">
                                ⚠ 
                                <span contenteditable="true" 
                                      class="editable-field" 
                                      onblur="updateExercise(this, '${dayId}', ${index}, 'notes')" 
                                      title="انقر لتعديل الملاحظات">${exercise.notes}</span>
                            </p>`
                            : `<p class="exercise-notes placeholder">
                                <span contenteditable="true" 
                                      class="editable-field" 
                                      onblur="updateExercise(this, '${dayId}', ${index}, 'notes')" 
                                      title="انقر لإضافة ملاحظات">انقر لإضافة ملاحظة...</span>
                            </p>`
                        }
                    </div>
                    
                    <div style="flex-shrink: 0; align-self: flex-end;">
                        <button onclick="startTimer(${restTime}); toggleTimer(true);" class="rest-button">
                            ⏱ راحة (${restTime} ث)
                        </button>
                    </div>
                </div>

                <!-- Checkboxes for tracking -->
                <div class="mt-3">
                    <span style="font-size: 0.75rem; color: #94a3b8;">تتبع المجموعات:</span>
                    ${createSetCheckboxes(exercise.sets)}
                </div>
            </div>
        </div>
        `;
  });

  container.innerHTML = htmlContent;
}

// --- INTERACTION LOGIC ---

// دالة تبديل نوع التمرين (Compound, Isolation, Core)
function toggleType(dayId, index) {
  const currentType = workoutData[dayId][index].type;
  let newType;

  switch (currentType) {
    case "compound":
      newType = "isolation";
      break;
    case "isolation":
      newType = "core";
      break;
    case "core":
    default:
      newType = "compound";
      break;
  }

  workoutData[dayId][index].type = newType;
  saveData();
  renderDay(dayId, `${dayId}-container`);
}

// دالة تحديث قيمة مفردة للتمرين (Name, Sets, Reps, Notes)
function updateExercise(element, dayId, index, field) {
  let newValue;

  if (element.tagName === "INPUT") {
    newValue = element.value;
    if (field === "sets") {
      newValue = Math.max(1, parseInt(newValue) || 1);
    }
    element.value = newValue;
  } else {
    newValue = element.textContent.trim();
  }

  workoutData[dayId][index][field] = newValue;
  saveData();

  if (field === "sets") {
    renderDay(dayId, `${dayId}-container`);
  }
}

// دالة تغيير ترتيب التمرين
function moveExercise(dayId, currentIndex, direction) {
  const data = workoutData[dayId];
  const newIndex = currentIndex + direction;

  if (newIndex >= 0 && newIndex < data.length) {
    [data[currentIndex], data[newIndex]] = [data[newIndex], data[currentIndex]];
    saveData();
    const containerId = `${dayId}-container`;
    renderDay(dayId, containerId);
    document
      .getElementById(`${dayId}-ex-${newIndex}`)
      .scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

// دالة إعادة تعيين البيانات إلى الافتراضية
function resetToDefault() {
  if (
    confirm(
      "هل تريد إعادة تعيين جميع التمارين إلى القيم الافتراضية؟ ستفقد جميع التعديلات."
    )
  ) {
    initData();
    saveData();

    // إعادة عرض جميع الأيام
    ["day1", "day2", "day3", "day4"].forEach((dayId) => {
      const container = document.getElementById(`${dayId}-container`);
      if (container) {
        renderDay(dayId, `${dayId}-container`);
      }
    });

    alert("تم إعادة تعيين البيانات إلى القيم الافتراضية.");
  }
}

// --- NAVIGATION LOGIC ---
let currentTabId = "dashboard";

window.switchTab = function (tabId) {
  currentTabId = tabId;

  document.querySelectorAll(".view-section").forEach((el) => {
    el.classList.remove("active-view");
    el.classList.add("hidden");
  });

  const activeSection = document.getElementById(tabId);
  if (activeSection) {
    activeSection.classList.remove("hidden");
    activeSection.classList.add("active-view");
  }

  document.querySelectorAll(".nav-tab").forEach((el) => {
    el.classList.remove("active");
  });

  const activeTab = document.getElementById(`tab-${tabId}`);
  if (activeTab) {
    activeTab.classList.add("active");
  }

  if (tabId !== "dashboard") {
    renderDay(tabId, `${tabId}-container`);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
};

// --- TIMER LOGIC ---
let timerInterval;
let timeLeft = 0;

window.toggleTimer = function (forceShow = false) {
  const modal = document.getElementById("timer-modal");
  if (
    forceShow ||
    modal.style.display === "none" ||
    modal.style.display === ""
  ) {
    modal.style.display = "block";
  } else {
    modal.style.display = "none";
  }
};

window.startTimer = function (seconds) {
  clearInterval(timerInterval);
  timeLeft = seconds;
  updateTimerDisplay();

  document.getElementById("timer-modal").style.display = "block";

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      playBeep();
    }
  }, 1000);
};

window.resetTimer = function () {
  clearInterval(timerInterval);
  timeLeft = 0;
  updateTimerDisplay();
};

function updateTimerDisplay() {
  const display = document.getElementById("timer-display");
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  display.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
}

function playBeep() {
  const display = document.getElementById("timer-display");
  display.style.backgroundColor = "#f97316";
  display.style.color = "#ffffff";
  setTimeout(() => {
    display.style.backgroundColor = "transparent";
    display.style.color = "#1e293b";
  }, 500);
}

// --- CHART GENERATION ---
let volumeChartInstance;
let intensityChartInstance;

function initCharts() {
  if (volumeChartInstance) volumeChartInstance.destroy();
  if (intensityChartInstance) intensityChartInstance.destroy();

  const volumeCtx = document.getElementById("volumeChart").getContext("2d");
  volumeChartInstance = new Chart(volumeCtx, {
    type: "doughnut",
    data: {
      labels: ["أمامي (دفع/فخذ أمامي)", "خلفي (سحب/فخذ خلفي)", "كور"],
      datasets: [
        {
          data: [28, 28, 4],
          backgroundColor: ["#0ea5e9", "#f97316", "#334155"],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            font: {
              family: "Tajawal",
            },
          },
        },
      },
    },
  });

  const intensityCtx = document
    .getElementById("intensityChart")
    .getContext("2d");
  intensityChartInstance = new Chart(intensityCtx, {
    type: "bar",
    data: {
      labels: ["اليوم 1", "اليوم 2", "اليوم 3", "اليوم 4"],
      datasets: [
        {
          label: "عدد المجموعات الكلي (Total Sets)",
          data: [16, 16, 14, 14],
          backgroundColor: "#0ea5e9",
          borderRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          max: 20,
          ticks: {
            font: {
              family: "Tajawal",
            },
          },
        },
        x: {
          ticks: {
            font: {
              family: "Tajawal",
            },
          },
        },
      },
      plugins: {
        legend: {
          labels: {
            font: {
              family: "Tajawal",
            },
          },
        },
      },
    },
  });
}

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  // Load data
  loadData();

  // Initialize UI
  initCharts();
  switchTab("dashboard");

  // Add buttons to header with new styles
  const headerButtons = document.querySelector(".header-buttons");

  // Reset Button
  const resetButton = document.createElement("button");
  resetButton.className = "button-base button-accent button-md";
  resetButton.innerHTML = `
        <span class="btn-icon">🔄</span>
        <span class="btn-text">إعادة تعيين</span>
    `;
  resetButton.onclick = resetToDefault;

  // Stats Button
  const statsButton = document.createElement("button");
  statsButton.className = "button-base button-success button-md";
  statsButton.innerHTML = `
        <span class="btn-icon">📈</span>
        <span class="btn-text">الإحصائيات</span>
    `;
  statsButton.onclick = showStats;

  // Timer Button
  const timerButton = document.createElement("button");
  timerButton.className = "button-base button-primary button-md timer-btn-icon";
  timerButton.innerHTML = `
        <span class="btn-icon">⏱</span>
        <span class="btn-text">مؤقت الراحة</span>
    `;
  timerButton.onclick = toggleTimer;

  // Add buttons in order
  if (headerButtons) {
    headerButtons.innerHTML = "";
    headerButtons.appendChild(resetButton);
    headerButtons.appendChild(statsButton);
    headerButtons.appendChild(timerButton);
  }

  console.log("Application initialized with new button styles");
});

// Function to show stats
function showStats() {
  alert("ميزة الإحصائيات قيد التطوير. سيتم إضافتها قريباً!");
}

// Function to reset to default with loading state
function resetToDefault() {
  if (
    confirm(
      "هل تريد إعادة تعيين جميع التمارين إلى القيم الافتراضية؟ ستفقد جميع التعديلات."
    )
  ) {
    const resetBtn = document.querySelector(".button-accent");
    const originalHTML = resetBtn.innerHTML;
    resetBtn.innerHTML =
      '<span class="btn-icon">⏳</span><span class="btn-text">جاري التعيين...</span>';
    resetBtn.classList.add("button-loading");

    setTimeout(() => {
      initData();
      saveData();

      // إعادة عرض جميع الأيام
      ["day1", "day2", "day3", "day4"].forEach((dayId) => {
        const container = document.getElementById(`${dayId}-container`);
        if (container) {
          renderDay(dayId, `${dayId}-container`);
        }
      });

      // Reset button state
      resetBtn.innerHTML = originalHTML;
      resetBtn.classList.remove("button-loading");

      // Show success badge temporarily
      resetBtn.classList.add("button-badge");
      resetBtn.setAttribute("data-badge", "✓");

      setTimeout(() => {
        resetBtn.classList.remove("button-badge");
        resetBtn.removeAttribute("data-badge");
      }, 2000);
    }, 1000);
  }
}
