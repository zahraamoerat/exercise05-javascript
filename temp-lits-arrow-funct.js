// TODO: Create a multiline string using template literals
const bio = `
  Hi, I'm Zahraa.
  I'm a student at Life Choices.
  My goals for 2026:
    1. Get an internship
    2. Complete the first 6 months of Life Choices
    3. Create my first personal website
`;

console.log("Multiline bio:", bio);

//Creating a function that uses template literals for HTML generation
function createProjectCard(title, description, techStack, link) {

  return `
    <article class="project-card">
      <h3>${title}</h3>
      <p class="description">${description}</p>
      <div class="tech-stack">
        <strong>Tech:</strong> ${techStack.join(", ")}
      </div>
      <a href="${link}" class="btn" target="_blank">View Project</a>
    </article>
  `;
}

const cardHTML = createProjectCard(
  "Portfolio Website", 
  "My first responsive site using HTML & CSS", 
  ["HTML", "CSS", "Flexbox"], 
  "https://github.com/fakename/portfolio"
);

console.log("Generated HTML:", cardHTML);

//Converting regular functions to arrow functions

// Regular function
function add(a, b) {
  return a + b;
}

// Arrow function - concise version
const addArrow = (a, b) => a + b;

// Regular function with one parameter
function square(x) {
  return x * x;
}

// Arrow function - parentheses optional for 1 param
const squareArrow = x => x * x;

// Regular function with no parameters
function sayHello() {
  return "Hello!";
}

// Arrow function
const sayHelloArrow = () => "Hello!";

// Regular function with multiple lines
function greetUser(name, time) {
  const message = `Good ${time}, ${name}!`;
  return message;
}

// Arrow function with multiple lines - need {} and return
const greetUserArrow = (name, time) => {
  const message = `Good ${time}, ${name}!`;
  return message;
};

console.log("add:", addArrow(5, 3));
console.log("square:", squareArrow(4)); 
console.log("greet:", greetUserArrow("Zahraa", "morning")); 

//Using arrow functions with array methods
const students = [
  { name: "Imaan", grade: 90 },
  { name: "James", grade: 98 },
  { name: "Cial", grade: 76 },
  { name: "Saajidah", grade: 42 }
];

// 1. .map() - transform each element
const studentNames = students.map(student => student.name);
console.log("Names:", studentNames); 

// 2. .filter() - keep elements that pass a test
const honorStudents = students.filter(student => student.grade >= 90);
console.log("Honor students:", honorStudents);

// 3. .forEach() - run code for each element
console.log("Student intros:");
students.forEach(student => {
  console.log(`${student.name} scored ${student.grade}%`);
});

// 4. .reduce() - reduce array to single value
const averageGrade = students.reduce((sum, student) => sum + student.grade, 0) / students.length;
console.log(`Average grade: ${averageGrade.toFixed(1)}%`);

// 5. .find() - get first element that matches
const topStudent = students.find(student => student.grade === 98);
console.log("Top student:", topStudent.name); 

// Bonus: chaining methods with arrows
const passingStudentNames = students
  .filter(student => student.grade >= 80)
  .map(student => student.name.toUpperCase())
  .sort();

console.log("Passing students A-Z:", passingStudentNames); 