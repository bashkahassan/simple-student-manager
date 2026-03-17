// Store a single student's information
const studentName = "Alice Wanjiku";
const studentSubject = "Mathematics";
let studentGrade = 85;
const passingMark = 50;
// const isStudentPassing = false; 

// Check if student is passing
const isStudentPassing = studentGrade >= passingMark;

// Display in console to test
console.log("Student Name:", studentName);
console.log("Subject:", studentSubject);
console.log("Grade:", studentGrade);
console.log("Is Passing?", isStudentPassing);

// Create a student object (better way to organize data)
const student1 = {
    name: "Alice Wanjiku",
    subject: "Mathematics",
    grade: 85
};

const student2 = {
    name: "Bob Omondi",
    subject: "Science",
    grade: 45
};

console.log("Student 1:", student1);
console.log("Student 2:", student2);

// Array of students
const allStudents = [student1, student2];
console.log("All Students:", allStudents);