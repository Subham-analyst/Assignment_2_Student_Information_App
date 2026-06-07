import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../employee.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  employees: Employee[] = [
    { id: 1, name: 'Subham Raj', department: 'Engineering', salary: 85000, status: 'Active' },
    { id: 2, name: 'Anurag Sahu', department: 'Marketing', salary: 60000, status: 'Active' },
    { id: 3, name: 'Subhasis Das', department: 'Sales', salary: 55000, status: 'Inactive' },
    { id: 4, name: 'prince yadav', department: 'Engineering', salary: 90000, status: 'Active' },
    { id: 5, name: 'donald trump', department: 'HR', salary: 65000, status: 'Active' },
    { id: 6, name: 'khamenei', department: 'Sales', salary: 58000, status: 'Active' }
  ];

  searchTerm: string = '';

  get totalEmployees(): number {
    return this.employees.length;
  }

  get activeEmployees(): number {
    return this.employees.filter(e => e.status === 'Active').length;
  }

  get totalDepartments(): number {
    const departments = this.employees.map(e => e.department);
    return new Set(departments).size;
  }

  get filteredEmployees(): Employee[] {
    if (!this.searchTerm) {
      return this.employees;
    }
    const lowerSearch = this.searchTerm.toLowerCase();
    return this.employees.filter(e => e.name.toLowerCase().includes(lowerSearch));
  }
}
