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
            throw new Error("يرجى إدخال اسم الطالب بشكل صحيح.");
        }
        this.#name = value.trim();
    }

    get name() {
        return this.#name;
    }

    set grades(values) {
        for (let g of values) {
            if (g === "" || g === null || isNaN(g) || Number(g) < 0 || Number(g) > 100) {
                throw new Error("يجب إدخال جميع الدرجات وأن تكون أرقاماً بين 0 و 100.");
            }
        }
        this.#grades = values.map(Number);
    }

    get grades() {
        return this.#grades;
    }

    set attendance(value) {
        if (value === "" || value === null || isNaN(value) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("نسبة الحضور مطلوبة ويجب أن تكون بين 0 و 100.");
        }
        this.#attendance = Number(value);
    }

    get attendance() {
        return this.#attendance;
    }

    getAverage() {
        const sum = this.#grades.reduce((acc, curr) => acc + curr, 0);
        return sum / this.#grades.length;
    }
}

const studentsList = [];

const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");

const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsListBox = document.getElementById("studentsListBox");
const reportBox = document.getElementById("reportBox");

if (addBtn) {
    addBtn.onclick = function () {
        if (errorBox) {
            errorBox.classList.add("d-none");
            errorBox.textContent = "";
        }

        try {
            const newStudent = new Student(
                nameInput ? nameInput.value : "",
                grade1Input ? grade1Input.value : "",
                grade2Input ? grade2Input.value : "",
                grade3Input ? grade3Input.value : "",
                attendanceInput ? attendanceInput.value : ""
            );

            studentsList.push(newStudent);
            renderStudentsList();

            if (nameInput) nameInput.value = "";
            if (grade1Input) grade1Input.value = "";
            if (grade2Input) grade2Input.value = "";
            if (grade3Input) grade3Input.value = "";
            if (attendanceInput) attendanceInput.value = "";

        } catch (error) {
            if (errorBox) {
                errorBox.textContent = error.message;
                errorBox.classList.remove("d-none");
            }
        }
    };
}

function renderStudentsList() {
    if (!studentsListBox) return;
    
    if (studentsList.length === 0) {
        studentsListBox.innerHTML = `<p class="text-muted small mb-0">لا يوجد طلاب مسجلون حتى الآن.</p>`;
        return;
    }

    studentsListBox.innerHTML = studentsList.map(student => `
        <div class="list-group-item d-flex justify-content-between align-items-center">
            <span><strong>${student.name}</strong> (حضور: ${student.attendance}%)</span>
            <span class="badge bg-primary rounded-pill">المتوسط: ${student.getAverage().toFixed(1)}</span>
        </div>
    `).join("");
}

if (mercyBtn) {
    mercyBtn.onclick = function () {
        const strugglingStudents = studentsList.filter(student => {
            const avg = student.getAverage();
            return avg >= 40 && avg <= 49;
        });

        if (!reportBox) return;

        if (strugglingStudents.length === 0) {
            reportBox.innerHTML = `
                <div class="alert alert-info mb-0">
                    لا يوجد طلاب متعثرون (متوسط درجاتهم بين 40 و 49) يستحقون درجات الرأفة حالياً.
                </div>
            `;
            return;
        }

        const updatedStudents = strugglingStudents.map(student => ({
            name: student.name,
            newAverage: student.getAverage() + 5
        }));

        const totalNewAverages = updatedStudents.reduce((acc, item) => acc + item.newAverage, 0);
        const generalAverageAfterMercy = (totalNewAverages / updatedStudents.length).toFixed(2);

        const namesList = updatedStudents.map(s => `${s.name} (${s.newAverage.toFixed(1)})`).join(" ، ");

        reportBox.innerHTML = `
            <ul class="list-group">
                <li class="list-group-item"><strong>عدد الطلاب المتعثرين:</strong> ${updatedStudents.length}</li>
                <li class="list-group-item"><strong>أسماء الطلاب بعد الرأفة:</strong> ${namesList}</li>
                <li class="list-group-item list-group-item-success"><strong>المتوسط العام بعد الرأفة:</strong> ${generalAverageAfterMercy}</li>
            </ul>
        `;
    };
}
