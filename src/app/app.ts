import { Component } from '@angular/core';
import { EmployeeListComponent } from './emploee-list/emploee-list'; 
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EmployeeListComponent], 
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'my-angular-app';
}