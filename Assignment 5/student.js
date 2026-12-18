function studentarr(id, name, email, course, marks, city, isActive) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.course = course;
    this.marks = marks;
    this.city = city;
    this.isActive = isActive;
}

let students = [];

students.push(new studentarr(1, "Rahul Patil", "rahul@gmail.com", "MERN Stack", 85, "Pune", true));
students.push(new studentarr(2, "Priya Sharma", "priya@gmail.com", "JAVA", 92, "Mumbai", true))
students.push(new studentarr(3, "Amit Deshmukh", "amit@gmail.com", "Python", 68, "Pune", false))
students.push(new studentarr(4, "Sneha Joshi", "sneha@gmail.com", "MERN Stack", 75, "Nashik", true))
students.push(new studentarr(5, "Rohan Shinde", "rohan@gmail.com", "JAVA", 55, "Mumbai", true))
students.push(new studentarr(6, "Neha Pawar", "neha@gmail.com", "Python", 88, "Pune", true))

console.log("All students:");
console.log(students);

console.log("Student details:");
console.log(students.map(s => [s.name, s.email, s.course]));

console.log("MERN stack students:");
console.log(students.filter(s => s.course === "MERN Stack"));

console.log("Marks greater than 75:");
console.log(students.filter(s => s.marks > 75));

console.log("Student having id 3:");
console.log(students.find(s => s.id === 3));

console.log("Students sorted by marks:");
console.log([students].sort((a,b) => b.marks - a.marks));

console.log("Name in uppercase:");
console.log(students.map(s => s.name.toUpperCase()));