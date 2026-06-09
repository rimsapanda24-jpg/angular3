import { Component } from '@angular/core';


interface Employee {
  id: number;
  name: string;
  department: string;
}

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [],
  templateUrl: './emploee-list.html',
  styleUrls: ['./emploee-list.css']
})
export class EmployeeListComponent {
  
  employees: Employee[] = [
    { id: 101, name: 'Alice Smith', department: 'Engineering' },
    { id: 102, name: 'Bob Jones', department: 'Design' },
    { id: 103, name: 'Charlie Brown', department: 'HR' }
  ];
}
