import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-state',
  templateUrl: './state.component.html',
  styleUrls: ['./state.component.css'],
})
export class StateComponent implements OnInit {
  stateForm: FormGroup;
  districtForm: FormGroup;
  popup = false;
  popup2 = false;
  confirmPopup = false;
  editMode = false;
  stateId = '';
  states: any[] = [
    { id: '1', name: 'Andhra Pradesh', country: 'India' },
    { id: '2', name: 'Arunachal Pradesh', country: 'India' },
    { id: '3', name: 'Delhi', country: 'India' },
    { id: '4', name: 'Goa', country: 'India' }
  ];
  
  districts: any[] = [];
  allDistricts: any[] = [
    { id: '1', name: 'Allurisithamaraju', stateId: '1', stateName: 'Andhra Pradesh' },
    { id: '2', name: 'Anakapalli', stateId: '1', stateName: 'Andhra Pradesh' },
    { id: '3', name: 'Ananthapuramu', stateId: '1', stateName: 'Andhra Pradesh' },
    { id: '4', name: 'Tawang', stateId: '2', stateName: 'Arunachal Pradesh' },
    { id: '5', name: 'West Kameng', stateId: '2', stateName: 'Arunachal Pradesh' },
    { id: '6', name: 'Central Delhi', stateId: '3', stateName: 'Delhi' },
    { id: '7', name: 'North Goa', stateId: '4', stateName: 'Goa' }
  ];

  stateId2: any;
  districtId: any;
  editStateFlag: boolean = false;
  editDistrictFlag: boolean = false;

  name = new FormControl('', [Validators.required]);
  country = new FormControl('India');
  state = new FormControl('');
  districtName = new FormControl('', [Validators.required]);

  constructor(private fb: FormBuilder) {
    this.stateForm = this.fb.group({
      name: this.name,
      country: this.country,
    });

    this.districtForm = this.fb.group({
      districtName: this.districtName,
      state: this.state,
    });
  }

  ngOnInit(): void {
    // Load districts for first state by default
    if (this.states.length > 0) {
      this.getDistricts(this.states[0].id);
    }
  }

  createState() {
    this.stateForm.reset();
    this.stateForm.patchValue({
      country: 'India',
    });
    this.editMode = false;
    this.editStateFlag = false;
    this.popup = true;
  }

  addState() {
    if (this.stateForm.valid) {
      const newState = {
        id: (this.states.length + 1).toString(),
        name: this.stateForm.value.name,
        country: this.stateForm.value.country,
      };
      this.states.push(newState);
      this.popup = false;
      this.stateForm.reset();
      console.log('State added:', newState);
    }
  }

  getDistricts(stateId: string) {
    this.stateId = stateId;
    this.districts = this.allDistricts.filter(district => district.stateId === stateId);
    console.log('Districts loaded for state:', stateId, this.districts);
  }

  addDistrict(state: any) {
    this.popup2 = true;
    this.stateId2 = state.id;
    this.editDistrictFlag = false;
    this.districtForm.reset();
    this.districtForm.patchValue({
      state: state.name,
    });
  }

  saveDistrict() {
    if (this.districtForm.valid) {
      const stateName = this.states.find(s => s.id === this.stateId2)?.name || '';
      const newDistrict = {
        id: (this.allDistricts.length + 1).toString(),
        name: this.districtForm.value.districtName,
        stateId: this.stateId2,
        stateName: stateName
      };
      this.allDistricts.push(newDistrict);
      this.getDistricts(this.stateId2); // Refresh current district list
      this.popup2 = false;
      this.districtForm.reset();
      console.log('District added:', newDistrict);
    }
  }

  editDistrict(district: any) {
    this.editDistrictFlag = true;
    this.popup2 = true;
    this.districtId = district.id;
    this.stateId2 = district.stateId;
    this.districtForm.patchValue({
      state: district.stateName,
      districtName: district.name,
    });
  }

  updateDistrict() {
    if (this.districtForm.valid) {
      const districtIndex = this.allDistricts.findIndex(d => d.id === this.districtId);
      if (districtIndex > -1) {
        this.allDistricts[districtIndex].name = this.districtForm.value.districtName;
        this.getDistricts(this.stateId2); // Refresh current district list
        this.popup2 = false;
        this.editDistrictFlag = false;
        this.districtForm.reset();
        console.log('District updated:', this.allDistricts[districtIndex]);
      }
    }
  }

  editState(state: any) {
    this.editStateFlag = true;
    this.stateForm.reset();
    this.stateForm.patchValue({
      name: state.name,
      country: state.country,
    });
    this.editMode = true;
    this.popup = true;
    this.stateId = state.id;
  }

  updateState() {
    if (this.stateForm.valid) {
      const stateIndex = this.states.findIndex(s => s.id === this.stateId);
      if (stateIndex > -1) {
        this.states[stateIndex].name = this.stateForm.value.name;
        this.states[stateIndex].country = this.stateForm.value.country;
        
        // Update district state names if state name changed
        this.allDistricts.forEach(district => {
          if (district.stateId === this.stateId) {
            district.stateName = this.stateForm.value.name;
          }
        });
        
        this.getDistricts(this.stateId); // Refresh current district list
        this.popup = false;
        this.editStateFlag = false;
        this.stateForm.reset();
        console.log('State updated:', this.states[stateIndex]);
      }
    }
  }

  deleteState(stateId: string) {
    const stateIndex = this.states.findIndex(s => s.id === stateId);
    if (stateIndex > -1) {
      // Remove state
      this.states.splice(stateIndex, 1);
      
      // Remove all districts of this state
      this.allDistricts = this.allDistricts.filter(d => d.stateId !== stateId);
      
      // Clear districts view if deleted state was selected
      if (this.stateId === stateId) {
        this.districts = [];
        this.stateId = '';
      }
      
      this.confirmPopup = false;
      console.log('State deleted with ID:', stateId);
    }
  }
}