
// src/services/students.ts
import { http } from "./http";

export type Student = {
  rollNo: number;
  name: string;
  dob: string;   // ISO date
  class: number;
  group: string;
};

export async function getAllStudents() {
  const res = await http.get<Student[]>("/api/students");
  return res.data;
}

export async function getStudentsByClass(classNo: number) {
  const res = await http.get<Student[]>(`/api/students/class/${classNo}`);
  return res.data;
}

export async function addStudent(student: Student) {
  const res = await http.post<Student>("/api/students", student);
  return res.data;
}
