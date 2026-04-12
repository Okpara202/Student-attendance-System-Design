# Upgraded Students Attendance System

## Table of Contents

- [Problem Domain Description](#problem-domain-description)
- [Class Diagram](#class-diagram)
- [Four Pillars of OOP](#four-pillars-of-oop)
- [Code Implementation](#code-implementation)
- [Code Execution Output](#code-execution-output)

---

## Problem Domain Description

**Title:** Students Attendance System

**Description:**
The Student Attendance System is designed to efficiently manage and track
the attendance of students. It has been updated now using the four core
pillars of Object-Oriented Programming namely:
**Encapsulation**, **Abstraction**, **Inheritance**, and **Polymorphism**.

The system comprises three classes:

- **`Student`** — Represents individual students with private fields for ID,
  name, and attendance records, all protected through getters.

- **`PrefectStudent`** — A subclass of `Student` that represents students
  with leadership roles. It overrides the `getSummary()` method to
  demonstrate polymorphism.

- **`AttendanceSystem`** — Manages a collection of students using a private
  internal array, exposing only the methods needed to add students,
  mark attendance, and retrieve records.

---

## Class Diagram

[Click here to view the UML Class Diagram on Lucidchart](https://lucid.app/lucidchart/554ccfad-db86-4b76-8630-74a91ea89596/edit?invitationId=inv_96219b0c-ecb8-4435-bd66-f74b06de7813)

Below is an image of what the UML class diagram looks like:

![UML class diagram showing Student, PrefectStudent, and AttendanceSystem classes](./img//Screenshot_12-4-2026_151937_lucid.app.jpeg)

**Changes from Week 4 diagram:**

- Private attributes are now marked with a `-` prefix
- Getters are listed as methods (`get id()`, `get name()`, etc.)
- New `PrefectStudent` subclass added with an inheritance arrow pointing to `Student`
- Overridden `getSummary()` method is marked in `PrefectStudent`

---

## Four Pillars of OOP

| Pillar            | Where It Appears in the Code                                                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Encapsulation** | `#id`, `#name`, `#attendance` in `Student`; `#students` in `AttendanceSystem`; `#role` in `PrefectStudent` — all private, accessed only through getters |
| **Abstraction**   | `#recordAttendance()` and `#findStudent()` are private helper methods — internal logic is hidden from the caller                                        |
| **Inheritance**   | `PrefectStudent extends Student` — inherits all of `Student`'s behaviour and adds its own `#role` field on top                                          |
| **Polymorphism**  | `getSummary()` is overridden in `PrefectStudent` — same method name, different output depending on the object type                                      |

### Polymorphism Example

```js
const student1 = new Student(1, "Favour Okpara");
const student3 = new PrefectStudent(3, "Chidi Okafor", "Head Boy");

// Same method name — different output
console.log(student1.getSummary());
// Student: Favour Okpara | ID: 1 | Records: 2

console.log(student3.getSummary());
// [PREFECT - Head Boy] Student: Chidi Okafor | ID: 3 | Records: 2
```

---

## Code Implementation

The source code is located in the `index.js` file of this repository.

### Set Up Steps

**1. Clone this repo**

```bash
git clone https://github.com/Okpara202/Student-attendance-System-Design.git
```

**2. Run the source code**

In your terminal:

```bash
node index.js
```

You can also paste the code directly into your browser console.

---

## Code Execution

Examples of usage cases have been provided below and also in the code. Feel free to further
test the code using the following guidelines.

---

### 1. Create students

```js
// Regular students
const student1 = new Student(1, "Favour Okpara");
const student2 = new Student(2, "Ezinne Edmund");

// Prefect student — takes a third argument for their role
const student3 = new PrefectStudent(3, "Chidi Okafor", "Head Boy");
```

---

### 2. Set up the system and add students

```js
const attend = new AttendanceSystem();

attend.addStudent(student1);
attend.addStudent(student2);
attend.addStudent(student3);
```

**Output:**

```
Student "Favour Okpara" successfully added.
Student "Ezinne Edmund" successfully added.
Student "Chidi Okafor" successfully added.
```

---

### 3. Mark attendance

Pass in the student's ID, the date, and either `"Present"` or `"Absent"`.

```js
attend.markAttendance(1, "10/10/2024", "Present");
attend.markAttendance(1, "11/10/2024", "Absent");

attend.markAttendance(2, "10/10/2024", "Present");
attend.markAttendance(2, "11/10/2024", "Present");

attend.markAttendance(3, "10/10/2024", "Present");
attend.markAttendance(3, "11/10/2024", "Present");
```

---

### 4. View a student's attendance record

```js
attend.getStudentAttendance(1);
attend.getStudentAttendance(2);
attend.getStudentAttendance(3);
```

**Output:**

```
Attendance for Favour Okpara:
[
  { date: '10/10/2024', status: 'Present' },
  { date: '11/10/2024', status: 'Absent' }
]

Attendance for Ezinne Edmund:
[
  { date: '10/10/2024', status: 'Present' },
  { date: '11/10/2024', status: 'Present' }
]

Attendance for Chidi Okafor:
[
  { date: '10/10/2024', status: 'Present' },
  { date: '11/10/2024', status: 'Present' }
]
```

---

### 5. Look up a student that doesn't exist

```js
attend.getStudentAttendance(99);
```

**Output:**

```
Student with ID 99 doesn't exist.
```

---

### 6. Print summaries for all students (Polymorphism demo)

The same `getSummary()` method produces different output depending on
whether the student is a regular `Student` or a `PrefectStudent`.

```js
attend.printAllSummaries();
```

**Output:**

```
── Student Summaries ──
Student: Favour Okpara | ID: 1 | Records: 2
Student: Ezinne Edmund | ID: 2 | Records: 2
[PREFECT - Head Boy] Student: Chidi Okafor | ID: 3 | Records: 2
```

---

### 7. Check total number of students created

```js
Student.getStudentCount();
```

**Output:**

```
Total Students: 3
```

---

### 8. Check the system version

```js
AttendanceSystem.getSystemVersion();
```

**Output:**

```
System Version: 2.0
```

---

## THANK YOU
