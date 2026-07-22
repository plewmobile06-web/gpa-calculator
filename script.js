const subjectInput = document.getElementById("subject");
const creditInput = document.getElementById("credit");
const scoreInput = document.getElementById("score");

const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const calculateBtn = document.getElementById("calculateBtn");

const tableBody = document.getElementById("tableBody");

const totalSubjects = document.getElementById("totalSubjects");
const totalCredits = document.getElementById("totalCredits");
const gpaResult = document.getElementById("gpaResult");

const subjectList = [];

addBtn.addEventListener("click", addSubject);
clearBtn.addEventListener("click", clearSubjects);
calculateBtn.addEventListener("click", calculateGPA);

function addSubject() {

    const subject = subjectInput.value.trim();
    const credit = Number(creditInput.value);
    const score = Number(scoreInput.value);

    if (subject === "") {
        alert("กรุณากรอกรายวิชา");
        subjectInput.focus();
        return;
    }

    if (isNaN(score) || score < 0 || score > 100) {
        alert("กรุณากรอกคะแนนระหว่าง 0 - 100");
        scoreInput.focus();
        return;
    }

    const grade = scoreToGrade(score);

    subjectList.push({
        subject,
        credit,
        score,
        grade
    });

    renderTable();

    subjectInput.value = "";
    creditInput.value = "3";
    scoreInput.value = "";

    subjectInput.focus();
}

function renderTable() {

    tableBody.innerHTML = "";

    subjectList.forEach((item, index) => {

        tableBody.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${item.subject}</td>
            <td>${item.credit}</td>
            <td>${item.score}</td>
            <td>${getGradeText(item.grade)}</td>
            <td>
                <button class="delete-btn" data-index="${index}">
                    ลบ
                </button>
            </td>
        </tr>
        `;
    });

    const deleteButtons = document.querySelectorAll(".delete-btn");

    deleteButtons.forEach(button => {

        button.addEventListener("click", function () {

            const index = Number(this.dataset.index);

            subjectList.splice(index, 1);

            renderTable();
            calculateGPA();

        });

    });

}

function calculateGPA() {

    if (subjectList.length === 0) {

        totalSubjects.textContent = "0";
        totalCredits.textContent = "0";
        gpaResult.textContent = "0.00";

        alert("ยังไม่มีข้อมูลรายวิชา");

        return;
    }

    let creditSum = 0;
    let gradeSum = 0;

    subjectList.forEach(item => {

        creditSum += item.credit;
        gradeSum += item.credit * item.grade;

    });

    const gpa = gradeSum / creditSum;

    totalSubjects.textContent = subjectList.length;
    totalCredits.textContent = creditSum;
    gpaResult.textContent = gpa.toFixed(2);

}

function clearSubjects() {

    if (subjectList.length === 0) {
        return;
    }

    const confirmClear = confirm("ต้องการล้างข้อมูลทั้งหมดหรือไม่?");

    if (!confirmClear) {
        return;
    }

    subjectList.length = 0;

    renderTable();

    totalSubjects.textContent = "0";
    totalCredits.textContent = "0";
    gpaResult.textContent = "0.00";

}

function scoreToGrade(score) {

    if (score >= 80) return 4;
    if (score >= 75) return 3.5;
    if (score >= 70) return 3;
    if (score >= 65) return 2.5;
    if (score >= 60) return 2;
    if (score >= 55) return 1.5;
    if (score >= 50) return 1;

    return 0;

}

function getGradeText(grade) {

    switch (grade) {

        case 4:
            return "A";
        case 3.5:
            return "B+";
        case 3:
            return "B";
        case 2.5:
            return "C+";
        case 2:
            return "C";
        case 1.5:
            return "D+";
        case 1:
            return "D";
        default:
            return "F";

    }

}