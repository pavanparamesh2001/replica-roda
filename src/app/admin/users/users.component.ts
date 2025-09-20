import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css'],
})

export class UsersComponent implements OnInit {
  userForm: FormGroup;
  popup = false;
  editMode = false;
  alertMessage = '';
  confirmPopup = false;
  toastr = false;
  active = true;
  
  // Search properties
  searchEmail = '';
  userName = '';
  
  roles = [
    { name: 'Admin', key: 'admin' },
    { name: 'Agent', key: 'agent' },
    { name: 'Quality Assurance', key: 'qa' },
    { name: 'Teamleader', key: 'teamleader' },
    { name: 'Accountant', key: 'accountant' },
  ];
  
  name = new FormControl('', [Validators.required]);
  email = new FormControl('', [Validators.required, Validators.email]);
  password = new FormControl('', [Validators.required]);
  role = new FormControl(null, [Validators.required]);

  users: any[] = [
    { 
      id: 1, 
      name: 'DEEPA', 
      email: 'deepa@rodaindia.com', 
      role: 'agent', 
      active: true 
    },
    { 
      id: 2, 
      name: 'PAVAN', 
      email: 'pavan@roda.com', 
      role: 'agent', 
      active: true 
    },
    { 
      id: 3, 
      name: 'Ram', 
      email: 'admin@roda.com', 
      role: 'admin', 
      active: true 
    },
    { 
      id: 4, 
      name: 'Admin', 
      email: 'admin@roda.com', 
      role: 'admin', 
      active: true 
    },
    { 
      id: 5, 
      name: 'Meenakshi', 
      email: 'meenakshi@rodaindia.com', 
      role: 'agent', 
      active: true 
    },
    { 
      id: 6, 
      name: 'ANU', 
      email: 'anu@rodaindia.com', 
      role: 'agent', 
      active: false 
    }
  ];
  
  userId: any;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.userForm = this.fb.group({
      name: this.name,
      email: this.email,
      password: this.password,
      roles: this.role,
    });
  }

  ngOnInit(): void {
    // Component initialization
  }

  enableOrDisableUser() {
    // Find the user and toggle active status
    const userIndex = this.users.findIndex(user => user.id === this.userId);
    if (userIndex !== -1) {
      this.users[userIndex].active = !this.active;
      this.alertMessage = !this.active ? 'User enabled' : 'User disabled';
      this.toastr = true;
      this.setTimeAlert();
    }
    this.confirmPopup = false;
  }

  createUser() {
    this.userForm.reset();
    this.editMode = false;
    this.popup = true;
  }

  addUser() {
    if (this.userForm.valid) {
      const newUser = {
        id: this.users.length + 1,
        name: this.userForm.value.name,
        email: this.userForm.value.email,
        role: this.userForm.value.roles,
        active: true
      };
      
      this.users.push(newUser);
      this.popup = false;
      this.alertMessage = 'User created successfully';
      this.toastr = true;
      this.setTimeAlert();
    }
  }

  updateUser() {
    if (this.userForm.valid) {
      const userIndex = this.users.findIndex(user => user.id === this.userId);
      if (userIndex !== -1) {
        this.users[userIndex].name = this.userForm.value.name;
        this.users[userIndex].email = this.userForm.value.email;
        // Note: Not updating password for security reasons in frontend demo
        
        this.alertMessage = 'User updated successfully';
        this.toastr = true;
        this.setTimeAlert();
      }
      this.popup = false;
    }
  }

  get Form() {
    return this.userForm.controls;
  }

  setTimeAlert() {
    setTimeout(() => {
      this.toastr = false;
      this.alertMessage = '';
    }, 3000);
  }

  buildForm(user: any) {
    this.editMode = true;
    this.popup = true;
    this.userId = user.id;
    this.userForm.patchValue({
      name: user.name,
      email: user.email,
      roles: user.role
    });
  }

  reloadComponent() {
    let currentUrl = this.router.url;
    this.router.routeReuseStrategy.shouldReuseRoute = () => false;
    this.router.onSameUrlNavigation = 'reload';
    this.router.navigate([currentUrl]);
  }

  // Search methods
  search(event: any) {
    console.log('Search triggered:', event);
    // Filter users based on search criteria
    this.filterUsers(event.userName, event.email, '');
  }

  searchRoles(event: any) {
    console.log('Role search triggered:', event);
    // Filter users based on role
    this.filterUsers('', '', event.role);
  }

  private filterUsers(userName: string, email: string, role: string) {
    // Reset to original users array for fresh filtering
    this.users = [
      { id: 1, name: 'DEEPA', email: 'deepa@rodaindia.com', role: 'agent', active: true },
      { id: 2, name: 'PAVAN', email: 'pavan@roda.com', role: 'agent', active: true },
      { id: 3, name: 'Ram', email: 'admin@roda.com', role: 'admin', active: true },
      { id: 4, name: 'Admin', email: 'admin@roda.com', role: 'admin', active: true },
      { id: 5, name: 'Meenakshi', email: 'meenakshi@rodaindia.com', role: 'agent', active: true },
      { id: 6, name: 'ANU', email: 'anu@rodaindia.com', role: 'agent', active: false }
    ];

    // Apply filters
    if (userName) {
      this.users = this.users.filter(user => 
        user.name.toLowerCase().includes(userName.toLowerCase())
      );
    }
    
    if (email) {
      this.users = this.users.filter(user => 
        user.email.toLowerCase().includes(email.toLowerCase())
      );
    }
    
    if (role) {
      this.users = this.users.filter(user => user.role === role);
    }
  }
}