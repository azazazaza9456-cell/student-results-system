// ==========================================
// الخطوة 2: الكبسلة وحماية البيانات (Class Student)
// ==========================================
class Student {
    #name;
    #grades;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        this.name = name;
        this.grades = [grade1, grade2, grade3];
        this.attendance = attendance;
    }

    set name(value) {
        if (!value || value.trim() === "") {
            throw new Error("خطأ: يرجى إدخال اسم الطالب.");
        }
        this.#name = value.trim();
    }

    get name() {
        return this.#name;
    }

    set grades(values) {
        const validatedGrades = values.map((g, index) => {
            if (g === "" || g === null || isNaN(g)) {
                throw new Error(`خطأ: يرجى إدخال درجة المادة رقم ${index + 1}.`);
            }
            const num = Number(g);
            if (num < 0 || num > 100) {
                throw new Error(`خطأ: درجة المادة رقم ${index + 1} يجب أن تكون بين 0 و 100.`);
            }
            return num;
        });
        this.#grades = validatedGrades;
    }

    get grades() {
        return this.#grades;
    }

    set attendance(value) {
        if (value === "" || value === null || isNaN(value)) {
            throw new Error("خطأ: يرجى إدخال نسبة الحضور.");
        }
        const num = Number(value);
        if (num < 0 || num > 100) {
            throw new Error("خطأ: نسبة الحضور يجب أن تكون بين 0 و 100.");
        }
        this.#attendance = num;
    }

    get attendance() {
        return this.#attendance;
    }

    getAverage() {
        const sum = this.#grades.reduce((acc, curr) => acc + curr, 0);
        return sum / this.#grades.length;
    }
}

// ==========================================
// الخطوة 3: التفاعل مع الشاشة (DOM & Try/Catch)
// ==========================================
const studentsList = [];

const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyCommitteeBtn = document.getElementById("mercyCommitteeBtn");

const errorBox = document.getElementById("errorBox");
const studentsListBox = document.getElementById("studentsListBox");
const reportBox = document.getElementById("reportBox");

addStudentBtn.onclick = function () {
    errorBox.classList.add("d-none");
    errorBox.textContent = "";

    try {
        const newStudent = new Student(
            nameInput.value,
            grade1Input.value,
            grade2Input.value,
            grade3Input.value,
            attendanceInput.value
        );

        studentsList.push(newStudent);
        renderStudentsList();

        nameInput.value = "";
        grade1Input.value = "";
        grade2Input.value = "";
        grade3Input.value = "";
        attendanceInput.value = "";
    } catch (error) {
        errorBox.textContent = error.message;
        errorBox.classList.remove("d-none");
    }
};

function renderStudentsList() {
    studentsListBox.innerHTML = studentsList
        .map(
            (student, index) => `
            <div class="border-bottom py-2 d-flex justify-content-between align-items-center">
                <span><strong>${index + 1}.</strong> ${student.name}</span>
                <span class="badge bg-primary rounded-pill">المتوسط: ${student.getAverage().toFixed(1)}</span>
            </div>
        `
        )
        .join("");
}

// ==========================================
// الخطوة 4: لجنة الرأفة (Filter, Map, Reduce)
// ==========================================
mercyCommitteeBtn.onclick = function () {
    const strugglingStudents = studentsList.filter((student) => {
        const avg = student.getAverage();
        return avg >= 40 && avg <= 49;
    });

    if (strugglingStudents.length === 0) {
        reportBox.innerHTML = `
            <div class="alert alert-info mb-0">
                لا يوجد طلاب متعثرون يقع متوسط درجاتهم بين 40 و 49 حالياً.
            </div>
        `;
        return;
    }

    const updatedAverages = strugglingStudents.map((student) => {
        return student.getAverage() + 5;
    });

    const totalUpdatedSum = updatedAverages.reduce((acc, curr) => acc + curr, 0);
    const generalAverageAfterMercy = totalUpdatedSum / strugglingStudents.length;
    const namesList = strugglingStudents.map((s) => s.name).join("، ");

    reportBox.innerHTML = `
        <ul class="list-group list-group-flush">
            <li class="list-group-item px-0">
                <strong>عدد الطلاب المتعثرين:</strong> ${strugglingStudents.length} طلاب
            </li>
            <li class="list-group-item px-0">
                <strong>أسماء الطلاب:</strong> ${namesList}
            </li>
            <li class="list-group-item px-0 text-success">
                <strong>المتوسط العام بعد الرأفة:</strong> ${generalAverageAfterMercy.toFixed(2)}
            </li>
        </ul>
    `;
};
