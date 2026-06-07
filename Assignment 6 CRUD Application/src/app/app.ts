import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student, StudentService } from './student.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private studentService = inject(StudentService);
  
  students = this.studentService.getStudents();
  
  // Form model
  currentStudent: Student = { id: 0, name: '', email: '', course: '' };
  isEditing = false;

  onSubmit() {
    if (this.isEditing) {
      this.studentService.updateStudent(this.currentStudent);
      this.isEditing = false;
    } else {
      this.studentService.addStudent({
        name: this.currentStudent.name,
        email: this.currentStudent.email,
        course: this.currentStudent.course
      });
    }
    this.resetForm();
  }

  editStudent(student: Student) {
    // Clone the student object to avoid direct mutation
    this.currentStudent = { ...student };
    this.isEditing = true;
  }

  deleteStudent(id: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id);
    }
  }

  resetForm() {
    this.currentStudent = { id: 0, name: '', email: '', course: '' };
    this.isEditing = false;
  }
}
