import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-vendor-register',
  templateUrl: './vendor-register.component.html',
  styleUrls: ['./vendor-register.component.css']
})
export class VendorRegisterComponent implements OnInit {
  switchType: 'details' | 'services' | 'accounts' = 'details';

  vendorRegisterForm!: FormGroup;
  servicesForm!: FormGroup;
  accountsForm!: FormGroup;
  
  states: any[] = [];
  districts: any[] = [];
  
  // Location management
  locations: any[] = [];
  isAddingLocation = false;

  existingVendorCode = false;
  existingVendorEmail = false;
  existingPrimaryContactNo = false;

  maxDate!: string;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // Set max date for DOB to today
    this.maxDate = new Date().toISOString().split('T')[0];

    // Build the main form
    this.vendorRegisterForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', Validators.email],
      vendorCode: ['', Validators.required],
      contactPerson: ['', Validators.required],
      DOB: [''],
      mobile1: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      mobile2: [''],
      whatsappNo: [''],
      state: [null, Validators.required],
      district: [null, Validators.required],
      location: ['', Validators.required],
      agentName: ['', Validators.required],
      pincode: [''],
      address: [''],
      remarks: [''],
      gst: [false]
    });

    // Build services form for location management
    this.servicesForm = this.fb.group({
      locationName: ['', Validators.required],
      locationAddress: ['', Validators.required]
    });

    // Build accounts form
    this.accountsForm = this.fb.group({
      accountNo: [''],
      holderName: [''],
      bankName: [''],
      branch: [''],
      ifsc: [''],
      panNo: [''],
      gpayNo: ['']
    });

    // Load state data (mock for now)
    this.loadStates();
  }

  // Form control getters for main form
  get name(): AbstractControl { return this.vendorRegisterForm.get('name')!; }
  get email(): AbstractControl { return this.vendorRegisterForm.get('email')!; }
  get vendorCode(): AbstractControl { return this.vendorRegisterForm.get('vendorCode')!; }
  get contactPerson(): AbstractControl { return this.vendorRegisterForm.get('contactPerson')!; }
  get DOB(): AbstractControl { return this.vendorRegisterForm.get('DOB')!; }
  get mobile1(): AbstractControl { return this.vendorRegisterForm.get('mobile1')!; }
  get mobile2(): AbstractControl { return this.vendorRegisterForm.get('mobile2')!; }
  get whatsappNo(): AbstractControl { return this.vendorRegisterForm.get('whatsappNo')!; }
  get state(): AbstractControl { return this.vendorRegisterForm.get('state')!; }
  get district(): AbstractControl { return this.vendorRegisterForm.get('district')!; }
  get location(): AbstractControl { return this.vendorRegisterForm.get('location')!; }
  get agentName(): AbstractControl { return this.vendorRegisterForm.get('agentName')!; }
  get pincode(): AbstractControl { return this.vendorRegisterForm.get('pincode')!; }
  get gst(): AbstractControl { return this.vendorRegisterForm.get('gst')!; }

  // Form control getters for services form
  get locationName(): AbstractControl { return this.servicesForm.get('locationName')!; }
  get locationAddress(): AbstractControl { return this.servicesForm.get('locationAddress')!; }

  // Form control getters for accounts form
  get accountNo(): AbstractControl { return this.accountsForm.get('accountNo')!; }
  get holderName(): AbstractControl { return this.accountsForm.get('holderName')!; }
  get bankName(): AbstractControl { return this.accountsForm.get('bankName')!; }
  get branch(): AbstractControl { return this.accountsForm.get('branch')!; }
  get ifsc(): AbstractControl { return this.accountsForm.get('ifsc')!; }
  get panNo(): AbstractControl { return this.accountsForm.get('panNo')!; }
  get gpayNo(): AbstractControl { return this.accountsForm.get('gpayNo')!; }

  // Load states
  loadStates(): void {
    this.states = [
      { _id: '1', name: 'Kerala' },
      { _id: '2', name: 'Tamil Nadu' },
      { _id: '3', name: 'Karnataka' }
    ];
  }

  // Handle state change
  onChangestate(event: any): void {
    const stateId = event.target.value;
    this.districts = [];
    this.vendorRegisterForm.patchValue({ district: null }); // Reset district when state changes
    
    if (stateId === '1') {
      this.districts = [
        { _id: '101', name: 'Kozhikode' },
        { _id: '102', name: 'Ernakulam' }
      ];
    } else if (stateId === '2') {
      this.districts = [
        { _id: '201', name: 'Chennai' },
        { _id: '202', name: 'Coimbatore' }
      ];
    } else if (stateId === '3') {
      this.districts = [
        { _id: '301', name: 'Bengaluru' },
        { _id: '302', name: 'Mysuru' }
      ];
    }
  }

  // Duplicate validations (mocked)
  validateVendorCode(event: any): void {
    const value = event.target.value.trim();
    this.existingVendorCode = value.toLowerCase() === 'vendor001';
  }

  validateVendorEmail(event: any): void {
    const value = event.target.value.trim();
    this.existingVendorEmail = value.toLowerCase() === 'test@example.com';
  }

  validatePrimaryContactNo(event: any): void {
    const value = event.target.value.trim();
    this.existingPrimaryContactNo = value === '9999999999';
  }

  // Location management methods
  addLocation(): void {
    this.isAddingLocation = true;
    this.servicesForm.reset();
  }

  saveLocation(): void {
    if (this.servicesForm.valid) {
      const newLocation = {
        id: this.locations.length + 1,
        name: this.servicesForm.value.locationName,
        address: this.servicesForm.value.locationAddress
      };
      this.locations.push(newLocation);
      this.isAddingLocation = false;
      this.servicesForm.reset();
    } else {
      this.servicesForm.markAllAsTouched();
    }
  }

  cancelLocationAdd(): void {
    this.isAddingLocation = false;
    this.servicesForm.reset();
  }

  editLocation(location: any): void {
    this.servicesForm.patchValue({
      locationName: location.name,
      locationAddress: location.address
    });
    this.isAddingLocation = true;
    // Remove the location being edited
    this.locations = this.locations.filter(loc => loc.id !== location.id);
  }

  deleteLocation(locationId: number): void {
    this.locations = this.locations.filter(loc => loc.id !== locationId);
  }

  // Navigation methods
  onSaveAndNext(): void {
    if (this.vendorRegisterForm.invalid || this.existingVendorCode || this.existingVendorEmail || this.existingPrimaryContactNo) {
      this.vendorRegisterForm.markAllAsTouched();
      return;
    }
    console.log('Form submitted:', this.vendorRegisterForm.value);
    this.switchType = 'services';
  }

  goToAccounts(): void {
    this.switchType = 'accounts';
  }

  backToServices(): void {
    this.switchType = 'services';
  }

  backToDetails(): void {
    this.switchType = 'details';
  }

  saveAccounts(): void {
    console.log('Accounts saved:', this.accountsForm.value);
    // Add your save logic here
  }
}