const gradeForm = document.getElementById("grade-form");
const resetBtn = document.getElementById("reset-btn");
const clearHistoryBtn = document.getElementById("clear-history");

const nameInput = document.getElementById("student-name");
const nimInput = document.getElementById("student-nim");
const score1Input = document.getElementById("score-1");
const score2Input = document.getElementById("score-2");
const score3Input = document.getElementById("score-3");

const alertBox = document.getElementById("alert-box");
const emptyReport = document.getElementById("empty-report");
const resultReport = document.getElementById("result-report");

const resName = document.getElementById("res-name");
const resNim = document.getElementById("res-nim");
const resAvg = document.getElementById("res-avg");
const resLetter = document.getElementById("res-letter");
const resPoint = document.getElementById("res-point");

const historyContainer = document.getElementById("history-container");
const emptyHistory = document.getElementById("empty-history");

// Konversi nilai bulat ke standar UNAI
function convertGradeUNAI(nilaiBulat) {
  if (nilaiBulat >= 96 && nilaiBulat <= 100) {
    return { letter: "A", point: "4.00" };
  } else if (nilaiBulat >= 90 && nilaiBulat <= 95) {
    return { letter: "A-", point: "3.67" };
  } else if (nilaiBulat >= 86 && nilaiBulat <= 89) {
    return { letter: "B+", point: "3.33" };
  } else if (nilaiBulat >= 80 && nilaiBulat <= 85) {
    return { letter: "B", point: "3.00" };
  } else if (nilaiBulat >= 76 && nilaiBulat <= 79) {
    return { letter: "B-", point: "2.67" };
  } else if (nilaiBulat >= 70 && nilaiBulat <= 75) {
    return { letter: "C+", point: "2.33" };
  } else if (nilaiBulat >= 65 && nilaiBulat <= 69) {
    return { letter: "C", point: "2.00" };
  } else if (nilaiBulat >= 60 && nilaiBulat <= 64) {
    return { letter: "C-", point: "1.67" };
  } else if (nilaiBulat >= 55 && nilaiBulat <= 59) {
    return { letter: "D+", point: "1.33" };
  } else if (nilaiBulat >= 50 && nilaiBulat <= 54) {
    return { letter: "D", point: "1.00" };
  } else {
    return { letter: "F", point: "0.00" };
  }
}

function showMessage(text, isError) {
  alertBox.textContent = text;
  alertBox.classList.remove("hidden", "bg-red-100", "text-red-700", "border-red-300", "bg-green-100", "text-green-700", "border-green-300");

  if (isError) {
    alertBox.classList.add("bg-red-100", "text-red-700", "border-red-300");
  } else {
    alertBox.classList.add("bg-green-100", "text-green-700", "border-green-300");
  }
}

function isValidScore(val) {
  if (val.trim() === "") return false;
  const num = Number(val);
  if (isNaN(num) || num < 0 || num > 100) return false;
  return true;
}

function addHistory(nama, nim, avg, letter, point) {
  if (emptyHistory) {
    emptyHistory.classList.add("hidden");
  }

  const row = document.createElement("div");
  row.className = "flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-gray-200 rounded-lg bg-gray-50 gap-2";

  const info = document.createElement("div");
  info.innerHTML = "<p class='font-semibold text-gray-800'>" + nama + " <span class='text-sm font-normal text-gray-500'>(" + nim + ")</span></p>";

  const scoreInfo = document.createElement("div");
  scoreInfo.className = "text-sm font-medium text-gray-700";
  scoreInfo.textContent = "Average: " + avg + " | Grade: " + letter + " (" + point + ")";

  row.appendChild(info);
  row.appendChild(scoreInfo);
  historyContainer.prepend(row);
}

gradeForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nama = nameInput.value.trim();
  const nim = nimInput.value.trim();
  const s1 = score1Input.value;
  const s2 = score2Input.value;
  const s3 = score3Input.value;

  if (nama === "") {
    showMessage("Student Name wajib diisi.", true);
    nameInput.focus();
    return;
  }

  if (nim === "" || !/^\d+$/.test(nim)) {
    showMessage("NIM wajib diisi dan hanya boleh berupa angka.", true);
    nimInput.focus();
    return;
  }

  if (!isValidScore(s1) || !isValidScore(s2) || !isValidScore(s3)) {
    showMessage("Semua nilai tugas (Assignment 1, 2, 3) harus angka antara 0 sampai 100.", true);
    return;
  }

  const average = (Number(s1) + Number(s2) + Number(s3)) / 3;
  const averageTwoDecimals = average.toFixed(2);
  const roundedAverage = Math.round(average);
  const hasil = convertGradeUNAI(roundedAverage);

  resName.textContent = nama;
  resNim.textContent = nim;
  resAvg.textContent = averageTwoDecimals;
  resLetter.textContent = hasil.letter;
  resPoint.textContent = hasil.point;

  emptyReport.classList.add("hidden");
  resultReport.classList.remove("hidden");

  showMessage("Perhitungan nilai untuk " + nama + " berhasil.", false);
  addHistory(nama, nim, averageTwoDecimals, hasil.letter, hasil.point);
});

resetBtn.addEventListener("click", function () {
  gradeForm.reset();
  alertBox.classList.add("hidden");
  resultReport.classList.add("hidden");
  emptyReport.classList.remove("hidden");
});

clearHistoryBtn.addEventListener("click", function () {
  historyContainer.innerHTML = "";
  if (emptyHistory) {
    emptyHistory.classList.remove("hidden");
    historyContainer.appendChild(emptyHistory);
  }
});