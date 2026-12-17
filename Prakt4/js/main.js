const PersonPrototype = {
    
    hasCourse: function(courseTitle) {
        for (let i = 0; i < this.courses.length; i++) {
            if (this.courses[i].title === courseTitle) {
                return true;
            }
        }
        return false;
    },

    viewCourses: function() {
        console.log("--- Список курсів (" + this.role + ": " + this.name + ") ---");

        if (this.courses.length === 0) {
            console.log("  Курсів поки немає.");
        } else {
            for (let i = 0; i < this.courses.length; i++) {
                let currentCourse = this.courses[i];
                console.log(
                    "  " + (i + 1) + ". " + currentCourse.title +
                    " (Викладач: " + currentCourse.teacher + ")"
                );
            }
        }
    },

    getInfo: function() {
        console.log(
            this.role + ": " + this.name +
            " | Кількість курсів: " + this.courses.length
        );
    }
};

function Course(title) {
    this.title = title;
    this.teacher = "Не призначено";
    this.students = [];
}

Course.prototype.addStudent = function(student) {
    for (let i = 0; i < this.students.length; i++) {
        if (this.students[i].name === student.name) {
            console.log(
                "Увага: студент " + student.name +
                " вже записаний на курс \"" + this.title + "\"."
            );
            return false;
        }
    }

    this.students.push(student);

    if (!student.hasCourse(this.title)) {
        student.courses.push(this);
    }

    console.log("Студента " + student.name + " додано на курс \"" + this.title + "\".");
    return true;
};

Course.prototype.addStudentsGroup = function(studentsArray) {
    for (let i = 0; i < studentsArray.length; i++) {
        this.addStudent(studentsArray[i]);
    }
};

Course.prototype.showStudents = function() {
    console.log("=== Курс: \"" + this.title + "\" (Викладач: " + this.teacher + ") ===");

    if (this.students.length === 0) {
        console.log("  На курсі ще немає студентів.");
    } else {
        for (let i = 0; i < this.students.length; i++) {
            console.log("  " + (i + 1) + ". " + this.students[i].name);
        }
    }
};

function Teacher(name) {
    this.name = name;
    this.role = "Викладач";
    this.courses = [];
}

Teacher.prototype = Object.create(PersonPrototype);
Teacher.prototype.constructor = Teacher;

Teacher.prototype.addCourse = function(course) {
    if (this.hasCourse(course.title)) {
        console.log(
            "Увага: викладач " + this.name +
            " вже веде курс \"" + course.title + "\"."
        );
        return;
    }

    this.courses.push(course);
    course.teacher = this.name;
    console.log("Викладачу " + this.name + " додано курс \"" + course.title + "\".");
};

Teacher.prototype.addCoursesList = function(coursesArray) {
    for (let i = 0; i < coursesArray.length; i++) {
        this.addCourse(coursesArray[i]);
    }
};

function Student(name) {
    this.name = name;
    this.role = "Студент";
    this.courses = [];
}

Student.prototype = Object.create(PersonPrototype);
Student.prototype.constructor = Student;

Student.prototype.enroll = function(course) {
    course.addStudent(this);
};

console.log("========== ЗАПУСК СИСТЕМИ УПРАВЛІННЯ КУРСАМИ ==========");

const jsCourse = new Course("Програмування в Internet (JS)");
const netCourse = new Course("Мережні технології");
const iotCourse = new Course("Інтернет речей (IoT)");
const allCourses = [jsCourse, netCourse, iotCourse];

const teacher1 = new Teacher("Ігор Тупичак");
teacher1.addCoursesList([jsCourse, netCourse]);
teacher1.addCourse(jsCourse);

const student1 = new Student("Олександр");
const student2 = new Student("Марія");

jsCourse.addStudentsGroup([student1, student2]);
student1.enroll(netCourse);
student1.enroll(jsCourse);

console.log("\n--- Перевірка успадкованих методів ---");
teacher1.getInfo();
teacher1.viewCourses();

student1.getInfo();
student1.viewCourses();

student2.getInfo();
student2.viewCourses();

console.log("\n--- Списки студентів на курсах ---");
for (let i = 0; i < allCourses.length; i++) {
    allCourses[i].showStudents();
}

console.log("\n--- Перевірка прототипного наслідування ---");
console.log(
    "Прототип Teacher наслідує PersonPrototype:",
    Object.getPrototypeOf(Teacher.prototype) === PersonPrototype
);
console.log(
    "Прототип Student наслідує PersonPrototype:",
    Object.getPrototypeOf(Student.prototype) === PersonPrototype
);

function addStudentFromKeyboard() {
    let studentName = prompt("Введіть ім'я нового студента:");

    if (studentName === null || studentName === "") {
        alert("Введення скасовано або ім'я порожнє.");
        return;
    }

    let newStudent = new Student(studentName);

    let menuText = "Оберіть номер курсу для запису студента " + newStudent.name + ":\n";
    for (let i = 0; i < allCourses.length; i++) {
        menuText = menuText + (i + 1) + " — " + allCourses[i].title + "\n";
    }
    menuText = menuText + "0 — Завершити вибір";

    let isChoosing = true;
    while (isChoosing) {
        let choice = prompt(menuText);

        if (choice === "0" || choice === null) {
            isChoosing = false;
        } else {
            let selectedCourse = null;
            for (let i = 0; i < allCourses.length; i++) {
                if (choice === String(i + 1)) {
                    selectedCourse = allCourses[i];
                }
            }

            if (selectedCourse !== null) {
                let added = selectedCourse.addStudent(newStudent);
                if (added) {
                    alert("Записано на курс: " + selectedCourse.title);
                } else {
                    alert("Ви вже записані на курс: " + selectedCourse.title);
                }
            } else {
                alert("Невірний номер. Введіть число від 1 до " + allCourses.length + " або 0.");
            }
        }
    }

    console.log("\n========== ОНОВЛЕНІ ДАНІ ПІСЛЯ ВВОДУ ==========");
    newStudent.getInfo();
    newStudent.viewCourses();

    for (let i = 0; i < allCourses.length; i++) {
        allCourses[i].showStudents();
    }
}