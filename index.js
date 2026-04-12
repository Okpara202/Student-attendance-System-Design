class Student {
  // Private fields
  #id;
  #name;
  #attendance;

  static totalStudents = 0;

  constructor(id, name) {
    this.#id = id;
    this.#name = name;
    this.#attendance = [];
    Student.totalStudents++;
  }

  get id() {
    return this.#id;
  }

  get name() {
    return this.#name;
  }

  get attendance() {
    // Return a copy so the original array can't be tampered with
    return [...this.#attendance];
  }

  // Abstraction: the internal logic of recording attendance is hidden here. Outside code never sees this method.
  #recordAttendance(date, status) {
    this.#attendance.push({ date, status });
  }

  // Abstraction callers
  markPresent(date) {
    this.#recordAttendance(date, "Present");
  }

  markAbsent(date) {
    this.#recordAttendance(date, "Absent");
  }

  getAttendance() {
    return this.#attendance;
  }

  // getSummary() will be OVERRIDDEN by subclasses (Polymorphism)
  getSummary() {
    return {
      student: this.#name,
      id: this.#id,
      attendanceCount: this.#attendance.length,
    };
  }

  static getStudentCount() {
    console.log(`Total Students: ${Student.totalStudents}`);
  }
}

// Inheritance: PrefectStudent extends Student, meaning it automatically gets all of Student's methods and fields and It just adds its own extra stuff on top.

class PrefectStudent extends Student {
  // private field
  #role;

  constructor(id, name, role) {
    super(id, name);
    this.#role = role;
  }

  get role() {
    return this.#role;
  }

  // This overrides the getSummary() method from the Student class to show Polymorphism
  // Same method name, but different behaviour for a PrefectStudent.

  getSummary() {
    return `[PREFECT - ${this.#role}] ${super.getSummary()}`;
  }
}

class AttendanceSystem {
  // private field
  static systemVersion = "2.0";
  #students;

  constructor() {
    this.#students = [];
  }

  // Abstraction: finding a student by ID is an internal concern. Other methods use this, but it's hidden from the outside.

  #findStudent(studentId) {
    return this.#students.find((student) => student.id === studentId);
  }

  addStudent(student) {
    this.#students.push(student);
    console.log(`Student "${student.name}" successfully added.`);
  }

  markAttendance(studentId, date, status) {
    const student = this.#findStudent(studentId);

    if (!student) {
      console.log(`Student with ID ${studentId} does not exist.`);
      return;
    }

    // Abstraction: we just call markPresent or markAbsent and we dont worry about how attendance is stored.
    if (status.toLowerCase() === "present") {
      student.markPresent(date);
    } else {
      student.markAbsent(date);
    }
  }

  getStudentAttendance(studentId) {
    const student = this.#findStudent(studentId);

    if (!student) {
      console.log(`Student with ID ${studentId} doesn't exist.`);
      return;
    }

    console.log(`\nAttendance for ${student.name}:`);
    console.log(student.getAttendance());
  }

  // Polymorphism in action: getSummary() behaves differently depending on whether the student is a Student or PrefectStudent.
  printAllSummaries() {
    console.log("\n── Student Summaries ──");
    this.#students.forEach((student) => {
      console.log(student.getSummary());
    });
  }

  static getSystemVersion() {
    console.log(`System Version: ${AttendanceSystem.systemVersion}`);
  }
}

//Example use cases

// Regular students (uses base Student class)
const student1 = new Student(1, "Favour Okpara");
const student2 = new Student(2, "Ezinne Edmund");

// A prefect student (uses PrefectStudent subclass)
const student3 = new PrefectStudent(3, "Chidi Okafor", "Head Boy");

// Set up the system
const attend = new AttendanceSystem();

attend.addStudent(student1);
attend.addStudent(student2);
attend.addStudent(student3);

// Mark attendance
attend.markAttendance(1, "10/10/2024", "Present");
attend.markAttendance(1, "11/10/2024", "Absent");
attend.markAttendance(2, "10/10/2024", "Present");
attend.markAttendance(2, "11/10/2024", "Present");
attend.markAttendance(3, "10/10/2024", "Present");
attend.markAttendance(3, "11/10/2024", "Present");

// View attendance records
attend.getStudentAttendance(1);
attend.getStudentAttendance(2);
attend.getStudentAttendance(3);

// Test non-existent student
attend.getStudentAttendance(99);

// Polymorphism demo - same method, different output per type
attend.printAllSummaries();

// Static method checks
Student.getStudentCount();
AttendanceSystem.getSystemVersion();
