console.log("JavaScript is running!!");

const students = [
    {
        id: "s001",
        name: "Alice",
        courses: ["CS101", "CS102", "MATH101", "MATH201"],
        grades: [95, 85, 90, 80]
    },
    {
        id: "s002",
        name: "Bob",
        courses: ["CS101", "MATH101", "CS102"],
        grades: [75, 65, 55]
    },
    {
        id: "s003",
        name: "Charlie",
        courses: ["CS101", "CS102", "CS201", "MATH101", "MATH201"],
        grades: [88, 92, 85, 78, 90]
    },
    {
        id: "s004",
        name: "Diana",
        courses: ["CS101", "MATH101"],
        grades: [50, 70]
    }
];

const prerequisites = {
    CS101: [],
    CS102: ["CS101"],
    CS201: ["CS101"],
    CS202: ["CS102"],
    CS301: ["CS102", "CS201"],
    CS302: ["CS102", "MATH201"],
    CS303: ["CS302", "MATH201"],
    MATH101: [],
    MATH201: ["MATH101"],
    WEB101: []
};


function getStudent(id) {
    return students.find(student => student.id === id);
}


function calculateAVerage(grades) {
    const average = grades.reduce((sum, grade) => sum + grade, 0) / grades.length;
    return average;
}


function gradePoints(grade) {
    if (grade >= 90) {
        return 4.0;
    }
    else if (grade >= 80) {
        return 3.0;
    }
    else if (grade >= 70) {
        return 2.0;
    }
    else if (grade >= 60) {
        return 1.0;
    }
    else {
        return 0.0;
    }
}


function calculateGPA(grades) {
    const GPA = grades.reduce((sum, grade) => {
        return sum + gradePoints(grade);
    }, 0) / grades.length;

    return GPA;
}


const DropdownS = document.querySelector("#students");
const button_1 = document.querySelector("#button_1");
const studentInformationList = document.querySelector("#student-info-list");


function showInformation(student) {
    studentInformationList.innerHTML = "";

    const name = document.createElement("li");
    name.textContent = "Name: " + student.name;
    studentInformationList.appendChild(name);

    const id = document.createElement("li");
    id.textContent = "Student ID: " + student.id;
    studentInformationList.appendChild(id);

    const average = calculateAVerage(student.grades);
    const averageItem = document.createElement("li");
    averageItem.textContent = "Average: " + average.toFixed(2);
    studentInformationList.appendChild(averageItem);

    const GPA = calculateGPA(student.grades);
    const GPAItem = document.createElement("li");
    GPAItem.textContent = "GPA: " + GPA.toFixed(2);
    studentInformationList.appendChild(GPAItem);

    const courses = document.createElement("li");
    courses.textContent = "Courses and Grades:";

    const courseList = document.createElement("ul");

    student.courses.forEach((course, index) => {
        const item = document.createElement("li");
        item.textContent = course + ": " + student.grades[index];
        courseList.appendChild(item);
    });

    courses.appendChild(courseList);
    studentInformationList.appendChild(courses);
}


button_1.addEventListener("click", () => {
    const selectedID = DropdownS.value;
    const student = getStudent(selectedID);

    showInformation(student);
});


const DropDownC = document.querySelector("#courses");
const eligibilityRes = document.querySelector("#eligibility-result");
const button_2 = document.querySelector("#button_2");


button_2.addEventListener("click", () => {
    const selectedID = DropdownS.value;
    const selectedC = DropDownC.value;

    const student = getStudent(selectedID);
    const result = checkEligibility(student, selectedC);

    eligibilityRes.textContent = student.name + " - " + selectedC + ": " + result;

    if (result.startsWith("Eligible:")) {
        eligibilityRes.className = "success";
    }
    else {
        eligibilityRes.className = "error";
    }
});


function hasPassed(student, course) {
    const index = student.courses.indexOf(course);

    return index !== -1 && student.grades[index] >= 60;
}


function checkEligibility(student, course) {
    if (hasPassed(student, course)) {
        return "You have already passed this course";
    }

    const requiredC = prerequisites[course];

    const completedPre = requiredC.every(requiredCourse => {
        const index = student.courses.indexOf(requiredCourse);

        return index !== -1 && student.grades[index] >= 60;
    });

    if (!completedPre) {
        return "Not eligible: You have to complete all prerequisites.";
    }

    return "Eligible: You have completed all prerequisites.";
}
