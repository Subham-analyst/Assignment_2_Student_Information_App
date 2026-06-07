import { Injectable } from '@angular/core';

export interface Student {
  id: number;
  name: string;
  email: string;
  course: string;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students: Student[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', course: 'Computer Science' }
  ];
  private nextId = 2;

  getStudents(): Student[] {
    return this.students;
  }

  addStudent(student: Omit<Student, 'id'>) {
    this.students.push({ ...student, id: this.nextId++ });
  }

  updateStudent(updatedStudent: Student) {
    const index = this.students.findIndex(s => s.id === updatedStudent.id);
    if (index !== -1) {
      this.students[index] = updatedStudent;
    }
  }

  deleteStudent(id: number) {
    const index = this.students.findIndex(s => s.id === id);
    if (index !== -1) {
      this.students.splice(index, 1);
    }
  }
}
