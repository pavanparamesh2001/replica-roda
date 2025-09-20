import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-service-types',
  templateUrl: './service-types.component.html',
  styleUrls: ['./service-types.component.css']
})
export class ServiceTypesComponent implements OnInit {
  serviceForm!: FormGroup;
  popup = false;
  confirmPopup = false;
  toastr = false;
  alertMessage = '';
  editMode = false;
  serviceTypeId: any = null;

  vehicleTypes = [
    { key: '2W', name: '2 Wheeler' },
    { key: '4W', name: '4 Wheeler' }
  ];

  serviceTypes = [
  { _id: 1, name: 'ROS', vehicleType: '2W' },
  { _id: 2, name: 'FBT', vehicleType: '4W' },
  { _id: 3, name: 'FT', vehicleType: '2W' },
  { _id: 4, name: 'Battery Jump', vehicleType: '2W' },
  { _id: 5, name: 'Battery Replace', vehicleType: '4W' },
  { _id: 6, name: 'Tow Service', vehicleType: '4W' },
  { _id: 7, name: 'Custody', vehicleType: '2W' },
  { _id: 8, name: 'ROC', vehicleType: '4W' },
  { _id: 9, name: 'Heavy Tow', vehicleType: '4W' },
  { _id: 10, name: 'Tyre Repair', vehicleType: '2W' },
  { _id: 11, name: 'Tyre Change', vehicleType: '4W' },
  { _id: 12, name: 'Unlock Assist', vehicleType: '4W' },
  { _id: 13, name: 'Oil Check', vehicleType: '2W' },
  { _id: 14, name: 'Oil Change', vehicleType: '4W' },
  { _id: 15, name: 'FWL', vehicleType: '4W' },
  { _id: 16, name: 'Fuel Support', vehicleType: '2W' },
  { _id: 17, name: 'Fuel Delivery', vehicleType: '4W' },
  { _id: 18, name: 'Flatbed Towing', vehicleType: '4W' },
  { _id: 19, name: 'Unlock Door', vehicleType: '4W' },
  { _id: 20, name: 'Helmet Unlock', vehicleType: '2W' },
  { _id: 21, name: 'Jump Start', vehicleType: '2W' },
  { _id: 22, name: 'Winch Service', vehicleType: '4W' },
  { _id: 23, name: 'Lift Support', vehicleType: '4W' },
  { _id: 24, name: 'Emergency Fuel', vehicleType: '2W' },
  { _id: 25, name: 'Breakdown Assist', vehicleType: '4W' },
  { _id: 26, name: 'Emergency Tow', vehicleType: '2W' },
  { _id: 27, name: 'Spot Repair', vehicleType: '2W' },
  { _id: 28, name: 'Spot Repair', vehicleType: '4W' },
  { _id: 29, name: 'Light Towing', vehicleType: '2W' },
  { _id: 30, name: 'Heavy Towing', vehicleType: '4W' }
];


  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.serviceForm = this.fb.group({
      name: ['', Validators.required],
      vehicleType: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  get name() {
    return this.serviceForm.get('name');
  }

  get vehicleType() {
    return this.serviceForm.get('vehicleType');
  }

  get description() {
    return this.serviceForm.get('description');
  }

  createServiceType() {
    this.popup = true;
    this.editMode = false;
    this.serviceForm.reset();
  }

  addServiceType() {
    const newType = {
      _id: new Date().getTime(),
      ...this.serviceForm.value
    };
    this.serviceTypes.push(newType);
    this.popup = false;
    this.showToast('Service type added successfully');
  }

  buildForm(item: any) {
    this.popup = true;
    this.editMode = true;
    this.serviceTypeId = item._id;
    this.serviceForm.patchValue({
      name: item.name,
      vehicleType: item.vehicleType,
      description: item.description
    });
  }

  updateServiceType() {
    const index = this.serviceTypes.findIndex(st => st._id === this.serviceTypeId);
    if (index !== -1) {
      this.serviceTypes[index] = {
        _id: this.serviceTypeId,
        ...this.serviceForm.value
      };
    }
    this.popup = false;
    this.editMode = false;
    this.showToast('Service type updated successfully');
  }

  deleteServiceType(id: any) {
    this.serviceTypes = this.serviceTypes.filter(st => st._id !== id);
    this.confirmPopup = false;
    this.showToast('Service type deleted successfully');
  }

  showToast(message: string) {
    this.alertMessage = message;
    this.toastr = true;
    setTimeout(() => {
      this.toastr = false;
    }, 2000);
  }
}
