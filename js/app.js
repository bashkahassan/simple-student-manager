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


//FUNCTIONS

// Function Declaration
function greetStudent(name) {
    return "Hello, " + name + "! Nice to meet you here";
}

console.log(greetStudent("Bashir"));
console.log(greetStudent("Cleo"));
console.log(greetStudent("Ian"));

// Function with multiple parameters
function calculatePercentage(score, total) {
    return (score / total) * 100;
}

console.log(calculatePercentage(50, 80)); 

// Function that uses a function
function displayGreeting(name) {
    const greeting = greetStudent(name);
    console.log(greeting);
}

// Arrow Functions (modern way)
const  greet = (name) => {
    return "Hello, " + name + "!";
};


// Short arrow function (when returning one thing)
const double = (num) => num * 2;
const isAdult = (age) => age >= 18;

console.log(double(5));                       // 10
console.log(isAdult(20)); //true