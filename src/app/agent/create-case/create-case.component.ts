import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { AgentService, CaseData } from 'src/app/services/agent.service';
import { lastValueFrom } from 'rxjs'; 

// Interface definitions for type safety
interface VehicleType {
  _id?: string;
  name: string;
}

interface State {
  _id: string;
  name: string;
}

interface District {
  _id: string;
  name: string;
  stateId?: string;
}

interface Company {
  id: any;
  _id: string;
  name: string;
}

interface Issue {
  _id?: string;
  name: string;
}

interface SearchResult {
  id?: string;
  policyNumber?: string;
  customerName?: string;
  name?: string;
  vehicleRegNo?: string;
  vehicleNumber?: string;
  mobile?: string;
  contactNumber?: string;
  vehicleDetails?: {
    registrationNo?: string;
    model?: string;
    vehicleType?: string;
    odometerReading?: number;
  };
  primaryContactNumber?: string;
  secondaryContactNumber?: string;
  state?: string;
  district?: string;
  company?: string;
}

@Component({
  selector: 'app-create-case',
  templateUrl: './create-case.component.html',
  styleUrls: ['./create-case.component.css']
})
export class CreateCaseComponent implements OnInit {
  @Output() close = new EventEmitter<void>();

  caseRegisterForm: FormGroup;

  // API Base URL - Update this to match your backend URL
  private readonly API_BASE_URL = 'http://localhost:3000/api'; 

  // Data arrays
  vehicleTypes: VehicleType[] = [];
  states: State[] = [];
  districts: District[] = [];
  companies: Company[] = [];
  issues: Issue[] = [];
  cases: CaseData[] = []; // Single declaration

  // Loading flags
  isLoadingVehicleTypes = false;
  isLoadingStates = false;
  isLoadingDistricts = false;
  isLoadingCompanies = false;
  isLoadingIssues = false;

  // Flags
  odometerMandatory = true;
  troubleshootBtn = true;
  isVisible: any;

  // Search functionality properties
  searchResults: SearchResult[] = [];
  isSearching = false;
  searchPerformed = false;
  showSearchAlert = false;
  searchAlertMsg = '';
  searchAlertColor: 'blue' | 'green' | 'red' | 'orange' = 'blue';

  // Missing properties that were causing errors
  changeStatusToggle = false;
  policyData: any = null;
  policyServiceToggle = false;
  policies: any[] = [];
  policyIds: any;
  policyServiceData: any[] = [];
  serviceTypes: any[] = [];
  viewService = false;

  // Policy search widget properties (from old project)
  policyNumber = '';
  policyRefNo = '';
  policyMobileNumber = '';
  policyAlternativeNumber = '';
  policyChassisNumber = '';

  // Pagination properties (single declaration)
  count: number = 0;
  pages: number = 0;

  // Policy search case properties 
  skip: number = 0;
  limit: number = 10;
  caseId: string = '';
  vehicleNumber: string = '';
  contactNumber: string = '';
  casestatus: string = '';
  startDate: string = '';
  endDate: string = '';
  reestimate: boolean = false;
  companys: string = '';
  agentHandled: string = '';
  locationForm!: FormGroup;
  caseLocationPopup = false;
  lat: number | null = null;
  lng: number | null = null;
  
  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private http: HttpClient,
    private agentService: AgentService
  ) {
    this.caseRegisterForm = this.fb.group({
      name: ['', Validators.required],
      vehicleRegNo: ['', Validators.required],
      vehicleType: ['', Validators.required],
      odometer: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      alternateNo: [''],
      whatsapp: [''],
      state: ['', Validators.required],
      district: ['', Validators.required],
      incidentLocation: ['', Validators.required],
      locationType: ['', Validators.required],
      incidentDescription: ['', Validators.required],
      company: ['', Validators.required],
      issue: ['', Validators.required],
      reference_no: [''],
      vehicleModel: [''],
      whatsappCommunication: [true],
      roadLocation: [false],
      homeLocation: [false]
    });
    
    // ✅ Case Location form (for modal)
    this.locationForm = this.fb.group({
      coordinate: ['', Validators.required],
      latitude: ['', Validators.required],
      longitude: ['', Validators.required]
    });
  }
  

  // HTTP Headers
  private getHttpHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      // Add authorization header if needed
      // 'Authorization': `Bearer ${this.getAuthToken()}`
    });
  }

  // Error handler
  private handleError(error: any): Observable<never> {
    console.error('API Error:', error);
    return throwError(() => new Error(error.message || 'Server error'));
  }

  // Updated searchCases method
  async searchCases(
    skip: number = this.skip,
    limit: number = this.limit,
    caseId: string = this.caseId,
    vehicleNumber: string = this.vehicleNumber,
    contactNumber: string = this.contactNumber,
    policyNumber: string = this.policyNumber,
    status: string = this.casestatus,
    startDate: string = this.startDate,
    endDate: string = this.endDate,
    reestimate: boolean = this.reestimate,
    company: string = this.companys,
    agentHandled: string = this.agentHandled
  ): Promise<void> {
    try {
      const response: any = await lastValueFrom(
        this.agentService.searchCases({
          skip,
          limit,
          caseId,
          vehicleNumber,
          contactNumber,
          policyNumber,
          status,
          startDate,
          endDate,
          reestimate,
          company,
          agentHandled
        })
      );

      this.cases = response?.cases || [];
      this.count = response?.count || 0;
      this.pages = response?.pages || 0;

      console.log('Cases:', this.cases);
      console.log('Count:', this.count);
      console.log('Pages:', this.pages);

    } catch (error) {
      console.error('Error while searching cases:', error);
    }
  }

  // Load Vehicle Types
  loadVehicleTypes(): void {
    this.isLoadingVehicleTypes = true;
    this.http.get<any>(`${this.API_BASE_URL}/vehicle-types`, { headers: this.getHttpHeaders() })
      .pipe(
        tap(response => console.log('Vehicle Types Response:', response)),
        catchError(this.handleError.bind(this))
      )
      .subscribe({
        next: (response) => {
          this.vehicleTypes = response.data || response || [];
          this.isLoadingVehicleTypes = false;
          console.log('Vehicle Types loaded:', this.vehicleTypes);
        },
        error: (error) => {
          console.error('Error loading vehicle types:', error);
          this.isLoadingVehicleTypes = false;
          this.vehicleTypes = [
            { name: '2 Wheeler' },
            { name: '3 Wheeler' },
            { name: '4 Wheeler' }
          ];
        }
      });
  }

  // Load States
  loadStates(): void {
    this.isLoadingStates = true;
    this.agentService.getAllStates().subscribe({
      next: (response: any) => {
        this.states = response?.data?.states || response?.states || [];
        this.isLoadingStates = false;
        console.log('States loaded:', this.states);
      },
      error: (error) => {
        console.error('Error loading states:', error);
        this.isLoadingStates = false;
      }
    });
  }

  // Load Districts by State
  loadDistricts(stateId: string): void {
    this.isLoadingDistricts = true;
    this.districts = [];

    this.agentService.getAllDistricts(stateId).subscribe({
      next: (response: any) => {
        this.districts = response?.data?.districts || response?.districts || [];
        this.isLoadingDistricts = false;
        console.log('Districts loaded:', this.districts);
      },
      error: (error) => {
        console.error('Error loading districts:', error);
        this.isLoadingDistricts = false;
      }
    });
  }


  // Load Companies
  getCaseSource(): void {
    this.isLoadingCompanies = true;
    this.agentService.getAllCompanies().subscribe({
      next: (res: any) => {
        console.log("Companies API Response:", res);

        if (res && res.data) {
          if (Array.isArray(res.data.companies)) {
            this.companies = res.data.companies;
          } else if (Array.isArray(res.data)) {
            this.companies = res.data;
          } else {
            this.companies = [];
          }
        } else if (Array.isArray(res)) {
          this.companies = res;
        } else {
          this.companies = [];
        }

        console.log("this.companies", this.companies);

        this.companies.forEach(item => {
          if (item.name === "Roda - Subscription Holder") {
            this.caseRegisterForm.patchValue({ company: item._id });
            console.log("Default policyCaseSource:", item._id);
          }
        });

        this.isLoadingCompanies = false;
      },
      error: (err) => {
        console.error("Error loading companies:", err);
        this.isLoadingCompanies = false;
        this.companies = [];
      }
    });
  }

  ngOnInit(): void {
    this.loadIssues();
    this.loadStates();
    this.getCaseSource();  
    this.loadVehicleTypes();
    this.loadCompanies();
  }

  loadCompanies(): void {
    this.isLoadingCompanies = true;
    this.agentService.getAllCompanies().subscribe({
      next: (res: any) => {
        console.log('Companies API Response:', res);

        let list: any[] = [];
        if (res?.data?.companies && Array.isArray(res.data.companies)) {
          list = res.data.companies;
        } else if (res?.data && Array.isArray(res.data)) {
          list = res.data;
        } else if (Array.isArray(res)) {
          list = res;
        } else if (res?.companies && Array.isArray(res.companies)) {
          list = res.companies;
        }

        this.companies = list.map(c => ({ ...c, _id: c._id || c.id || c.ID || c.companyId }));

        console.log('Parsed companies:', this.companies);

        const defaultItem = this.companies.find(i => i.name?.toLowerCase().includes('roda'));
        if (defaultItem) {
          this.caseRegisterForm.patchValue({ company: defaultItem._id });
        }

        this.isLoadingCompanies = false;
      },
      error: (err) => {
        console.error('Error loading companies:', err);
        this.companies = [];
        this.isLoadingCompanies = false;
      }
    });
  }

  get company() { return this.caseRegisterForm.get('company'); }

  // Load Issues
  loadIssues(): void {
    this.isLoadingIssues = true;
    this.agentService.getAllIssues().subscribe({
      next: (response: any) => {
        this.issues = response?.data?.issues || response?.data || response || [];
        this.isLoadingIssues = false;
        console.log('Issues loaded:', this.issues);
      },
      error: (error) => {
        console.error('Error loading issues:', error);
        this.isLoadingIssues = false;
      }
    });
  }

  // Search API call
  searchPolicies(searchCriteria: any): Observable<any> {
    const url = `${this.API_BASE_URL}/search-policies`;

    return this.http.post<any>(url, searchCriteria, { headers: this.getHttpHeaders() })
      .pipe(
        tap(response => console.log('Search Response:', response)),
        catchError(this.handleError.bind(this))
      );
  }

  // FORM CONTROL GETTERS
  get name() { return this.caseRegisterForm.get('name') as FormControl; }
  get vehicleRegNo() { return this.caseRegisterForm.get('vehicleRegNo') as FormControl; }
  get vehicleType() { return this.caseRegisterForm.get('vehicleType') as FormControl; }
  get odometer() { return this.caseRegisterForm.get('odometer') as FormControl; }
  get mobile() { return this.caseRegisterForm.get('mobile') as FormControl; }
  get alternateNo() { return this.caseRegisterForm.get('alternateNo') as FormControl; }
  get whatsapp() { return this.caseRegisterForm.get('whatsapp') as FormControl; }
  get state() { return this.caseRegisterForm.get('state') as FormControl; }
  get district() { return this.caseRegisterForm.get('district') as FormControl; }
  get incidentLocation() { return this.caseRegisterForm.get('incidentLocation') as FormControl; }
  get locationType() { return this.caseRegisterForm.get('locationType') as FormControl; }
  get incidentDescription() { return this.caseRegisterForm.get('incidentDescription') as FormControl; }
  get issue() { return this.caseRegisterForm.get('issue') as FormControl; }
  get reference_no() { return this.caseRegisterForm.get('reference_no') as FormControl; }
  get vehicleModel() { return this.caseRegisterForm.get('vehicleModel') as FormControl; }
  get whatsappCommunication() { return this.caseRegisterForm.get('whatsappCommunication') as FormControl; }
  get roadLocation() { return this.caseRegisterForm.get('roadLocation') as FormControl; }
  get homeLocation() { return this.caseRegisterForm.get('homeLocation') as FormControl; }

  // SEARCH FUNCTIONALITY FROM OLD PROJECT
 search(): void {
  const searchCriteria = {
    policyNumber: this.policyNumber,
    policyRefNo: this.policyRefNo,
    policyMobileNumber: this.policyMobileNumber,
    policyAlternativeNumber: this.policyAlternativeNumber,
    policyChassisNumber: this.policyChassisNumber,
  };

  console.log('Searching with criteria:', searchCriteria);

  const hasSearchCriteria = Object.values(searchCriteria).some(
    value => value && value.toString().trim()
  );

  if (!hasSearchCriteria) {
    this.searchAlertMsg = 'Please enter at least one search criteria';
    this.searchAlertColor = 'red';
    this.showSearchAlert = true;
    setTimeout(() => this.showSearchAlert = false, 3000);
    return;
  }

  this.isSearching = true;
  this.searchPerformed = true;
  this.showSearchAlert = true;
  this.searchAlertMsg = 'Searching...';
  this.searchAlertColor = 'blue';

  this.agentService.searchPolicies(searchCriteria).subscribe({
    next: (response: { data?: SearchResult[] } | SearchResult[]) => {
      this.searchResults = Array.isArray(response)
        ? response
        : response.data || [];

      this.isSearching = false;

      if (this.searchResults.length > 0) {
        this.searchAlertMsg = `Found ${this.searchResults.length} result(s)`;
        this.searchAlertColor = 'green';
      } else {
        this.searchAlertMsg = 'No results found';
        this.searchAlertColor = 'orange';
      }

      console.log('Search results:', this.searchResults);
      setTimeout(() => this.showSearchAlert = false, 3000);
    },
    error: (error: any) => {
      console.error('Search error:', error);
      this.isSearching = false;
      this.searchResults = [];
      this.searchAlertMsg = 'Search failed. Please try again.';
      this.searchAlertColor = 'red';
      setTimeout(() => this.showSearchAlert = false, 3000);
    }
  });
}


  clear(): void {
    this.policyNumber = '';
    this.policyRefNo = '';
    this.policyMobileNumber = '';
    this.policyAlternativeNumber = '';
    this.policyChassisNumber = '';
    this.searchResults = [];
    this.searchPerformed = false;
    this.isSearching = false;
    this.showSearchAlert = false;
    this.searchAlertMsg = '';
    console.log('Search fields cleared');
  }

  onSearch(searchParams: any): void {
    // Update the component properties with the search params
    this.policyNumber = searchParams.policyNumber || '';
    this.policyMobileNumber = searchParams.policyMobileNumber || '';
    this.policyRefNo = searchParams.policyRefNo || '';
    this.policyAlternativeNumber = searchParams.policyAlternativeNumber || '';
    this.policyChassisNumber = searchParams.policyChassisNumber || '';
    
    // Call the search method
    this.search();
  }

  onRefresh(): void {
    this.clear();
  }

  openPolicy(event: any): void {
    console.log("open", event);
    this.changeStatusToggle = true;
    this.policyData = event;
  }

  openPolicyService(event: any): void {
    console.log("daaaaaaaaat", event);
    this.policyServiceToggle = true;
  }

  policyServices(): void {
    let data = this.policies
    data.forEach((item, i) => {
      this.policyIds = item.policy_id;
      console.log("data", item.policy_id)
    });
    
    this.agentService.getPolicyServicesbyPolicyId(this.policyIds).subscribe((res: any) => {
      this.policyServiceData = res.case;
      let ress = res.case;
      console.log("policyTypess", this.policyServiceData);
      
      let groupedserviceTypes = this.policyServiceData.reduce((group: any, type: any) => {
        var { service } = type;
        group[service._id] = group[service._id] ?? [];
        group[service._id].push(type);
        return group;
      }, {});
      
      let TotalServiceType = new Array();
      console.log("groupedserviceTypes", groupedserviceTypes);
      
      Object.keys(groupedserviceTypes).forEach((key) => {
        TotalServiceType.push({
          name: groupedserviceTypes[key][0].service.name,
          count: groupedserviceTypes[key].length
        })
      });
      
      this.serviceTypes = TotalServiceType;
      this.viewService = this.serviceTypes.length > 0 ? true : false;
      console.log("groupedByType", this.serviceTypes);
      this.policyServiceToggle = true;
    });
  }

  viewServices(): void {
    this.policyServiceToggle = true;
  }

  selectSearchResult(result: SearchResult): void {
    const formUpdates: any = {};

    if (result.customerName || result.name) {
      formUpdates.name = result.customerName || result.name;
    }
    if (result.vehicleDetails?.registrationNo || result.vehicleRegNo || result.vehicleNumber) {
      formUpdates.vehicleRegNo = result.vehicleDetails?.registrationNo || result.vehicleRegNo || result.vehicleNumber;
    }
    if (result.primaryContactNumber || result.mobile || result.contactNumber) {
      formUpdates.mobile = result.primaryContactNumber || result.mobile || result.contactNumber;
    }
    if (result.secondaryContactNumber) {
      formUpdates.alternateNo = result.secondaryContactNumber;
    }
    if (result.vehicleDetails?.odometerReading) {
      formUpdates.odometer = result.vehicleDetails.odometerReading.toString();
    }
    if (result.vehicleDetails?.model) {
      formUpdates.vehicleModel = result.vehicleDetails.model;
    }
    if (result.policyNumber) {
      formUpdates.reference_no = result.policyNumber;
    }

    console.log('Selected search result:', formUpdates);
    this.caseRegisterForm.patchValue(formUpdates);

    if (result.vehicleDetails?.vehicleType) {
      const vehicleType = this.vehicleTypes.find(vt => vt.name === result.vehicleDetails?.vehicleType);
      if (vehicleType) {
        this.caseRegisterForm.patchValue({ vehicleType: vehicleType });
      }
    }

    if (result.state) {
      const state = this.states.find(s => s.name === result.state);
      if (state) {
        this.caseRegisterForm.patchValue({ state: state });
        this.loadDistricts(state._id);
      }
    }

    if (result.company) {
      const company = this.companies.find(c => c.name === result.company);
      if (company) {
        this.caseRegisterForm.patchValue({ company: company._id });
      }
    }

    console.log('Case form pre-filled with search result:', result);

    this.showSearchAlert = true;
    this.searchAlertMsg = 'Form pre-filled with selected data';
    this.searchAlertColor = 'green';
    setTimeout(() => this.showSearchAlert = false, 3000);
  }

  // Policy case event - handles search from PolicySearchAddCaseComponent
  searchPolicyEvent($event: any): void {
  console.log("Search event received:", $event);

  const searchCriteria = {
    policyNumber: $event.policyNumber || '',
    policyRefNo: $event.policyRefNo || '',
    policyMobileNumber: $event.policyMobileNumber || '',
    policyAlternativeNumber: $event.policyAlternativeNumber || '',
    policyChassisNumber: $event.policyChassisNumber || '',
  };

  console.log('Searching with criteria from policy search component:', searchCriteria);

  // Set loading state
  this.isSearching = true;
  this.searchPerformed = true;
  this.showSearchAlert = true;
  this.searchAlertMsg = 'Searching policies...';
  this.searchAlertColor = 'blue';

  this.agentService.searchPolicies(searchCriteria).subscribe({
    next: (response: { data?: SearchResult[] } | SearchResult[]) => {
      this.searchResults = Array.isArray(response)
        ? response
        : response.data || [];

      this.isSearching = false;

      if (this.searchResults.length > 0) {
        this.searchAlertMsg = `Found ${this.searchResults.length} policy result(s)`;
        this.searchAlertColor = 'green';
        this.policies = this.searchResults;
        console.log('Policy search results:', this.searchResults);
      } else {
        this.searchAlertMsg = 'No policies found matching your criteria';
        this.searchAlertColor = 'orange';
      }

      setTimeout(() => this.showSearchAlert = false, 3000);
    },
    error: (error: any) => {
      console.error('Policy search error:', error);
      this.isSearching = false;
      this.searchResults = [];
      this.searchAlertMsg = 'Policy search failed. Please try again.';
      this.searchAlertColor = 'red';
      setTimeout(() => this.showSearchAlert = false, 3000);
    }
  });
}


  buildForm(caseData: any, companyId: any): void {
    console.log("comapnyId", companyId);
    this.caseRegisterForm.patchValue({
      name: caseData.fullname,
      vehicleRegNo: caseData.registration_number,
      vehicleType: this.vehicleType,
      mobile: caseData.mobile_no,
      alternateNo: caseData.landline_no,
      company: companyId
    });
  }

  // EVENT HANDLERS
  onChangestate(): void {
    const selectedState = this.state?.value;
    console.log('Selected state (from control):', selectedState);

    this.caseRegisterForm.patchValue({ district: null });
    this.districts = [];

    const stateId = selectedState && selectedState._id ? selectedState._id
                    : (typeof selectedState === 'string' ? selectedState : null);

    if (stateId) {
      this.loadDistricts(stateId);
    } else {
      console.warn('No valid state id found, not loading districts');
    }
  }

  onIssueChange(event: any): void {
    console.log('Selected issue:', event);
  }

  // CHECKBOX HANDLERS
  toggleWhatsAppCommunication(event?: Event): void {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    
    const currentValue = this.caseRegisterForm.get('whatsappCommunication')?.value;
    this.caseRegisterForm.patchValue({
      whatsappCommunication: !currentValue
    });
    
    console.log('WhatsApp Communication toggled to:', !currentValue);
  }
 

  onWhatsAppChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.caseRegisterForm.patchValue({
      whatsappCommunication: target.checked
    });
    
    console.log('WhatsApp Communication changed to:', target.checked);
  }

  isWhatsAppEnabled(): boolean {
    return this.caseRegisterForm.get('whatsappCommunication')?.value === true;
  }
  
 

  toggleRoadLocation(event?: Event): void {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    
    const currentValue = this.caseRegisterForm.get('roadLocation')?.value;
    this.caseRegisterForm.patchValue({
      roadLocation: !currentValue
    });
    
    console.log('Road Location toggled to:', !currentValue);
  }

  onRoadLocationChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.caseRegisterForm.patchValue({
      roadLocation: target.checked
    });
    
    console.log('Road Location changed to:', target.checked);
  }

  toggleHomeLocation(event?: Event): void {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    
    const currentValue = this.caseRegisterForm.get('homeLocation')?.value;
    this.caseRegisterForm.patchValue({
      homeLocation: !currentValue
    });
    
    console.log('Home Location toggled to:', !currentValue);
  }

  onHomeLocationChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.caseRegisterForm.patchValue({
      homeLocation: target.checked
    });
    
    console.log('Home Location changed to:', target.checked);
  }

  isRoadLocationSelected(): boolean {
    return this.caseRegisterForm.get('roadLocation')?.value === true;
  }

  isHomeLocationSelected(): boolean {
    return this.caseRegisterForm.get('homeLocation')?.value === true;
  }

  // FORM SUBMISSION
  caseRegister(): void {
    if (this.caseRegisterForm.valid) {
      const formData = this.caseRegisterForm.value;
      
      console.log('Form Data:', {
        whatsappCommunication: formData.whatsappCommunication,
        roadLocation: formData.roadLocation,
        homeLocation: formData.homeLocation,
        ...formData
      });

      this.createCase(formData).subscribe({
        next: (response) => {
          console.log('Case created successfully:', response);
          this.close.emit();
          this.router.navigate(['/agent/case-dashboard']);
        },
        error: (error) => {
          console.error('Error creating case:', error);
        }
      });
      
    } else {
      this.caseRegisterForm.markAllAsTouched();
      console.log('Form is invalid');
      
      Object.keys(this.caseRegisterForm.controls).forEach(key => {
        const control = this.caseRegisterForm.get(key);
        if (control && control.invalid) {
          console.log(`${key} is invalid:`, control.errors);
        }
      });
    }
  }
  
  openCaseLocation() {
    this.caseLocationPopup = true;
    console.log('Opening case location popup:', this.caseLocationPopup);
  }

  // paste handler
  setCoordinate(event: ClipboardEvent) {
    // prevent default paste (important if the input is readonly)
    event.preventDefault();

    const clipboard =
      event.clipboardData?.getData('text') ||
      (window as any).clipboardData?.getData?.('Text') ||
      '';

    if (!clipboard) {
      console.warn('No clipboard data found');
      return;
    }

    // parse coordinates using helper
    const parsed = this.parseCoordinates(clipboard);

    if (parsed) {
      const [latStr, lngStr] = parsed;
      this.locationForm.patchValue({
        coordinate: clipboard,
        latitude: latStr,
        longitude: lngStr
      });
      
      // Also update the main form's incident location
      this.caseRegisterForm.patchValue({
        incidentLocation: `Coordinates: ${latStr}, ${lngStr}`
      });
    } else {
      console.warn('Could not parse coordinates from clipboard:', clipboard);
      // Optional: show error to user
    }
  }

  // Enhanced coordinate parser
  private parseCoordinates(text: string): [string, string] | null {
    // Try different patterns for coordinates
    const patterns = [
      /(-?\d+\.\d+)[^\d-]+(-?\d+\.\d+)/,  // 12.3456, -98.7654
      /(-?\d+\.\d+),\s*(-?\d+\.\d+)/,     // 12.3456, -98.7654
      /lat(?:itude)?[:\s]*(-?\d+\.\d+)[^\d-]+long(?:itude)?[:\s]*(-?\d+\.\d+)/i, // Lat: 12.3456 Long: -98.7654
    ];
    
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match && match[1] && match[2]) {
        return [match[1], match[2]];
      }
    }
    
    // Fallback: look for any two numbers
    const nums = text.match(/-?\d+(\.\d+)?/g);
    if (nums && nums.length >= 2) {
      return [nums[0], nums[1]];
    }
    
    return null;
  }

  addLocation() {
    if (this.locationForm.invalid) {
      console.warn('Location form is invalid');
      return;
    }

    // parseFloat to keep numeric values stored if you want numbers
    const lat = parseFloat(this.locationForm.value.latitude);
    const lng = parseFloat(this.locationForm.value.longitude);

    if (isNaN(lat) || isNaN(lng)) {
      console.error('Invalid latitude or longitude values');
      return;
    }

    this.lat = lat;
    this.lng = lng;

   

    // close popup
    this.caseLocationPopup = false;

    console.log('Saved location', { lat: this.lat, lng: this.lng });
  }

  gotoGoogleMap() {
    // If we have coordinates, open Google Maps with them
    if (this.locationForm.value.latitude && this.locationForm.value.longitude) {
      const lat = this.locationForm.value.latitude;
      const lng = this.locationForm.value.longitude;
      window.open(`https://www.google.com/maps?q=${lat},${lng}`, '_blank');
    } else {
      // Just open Google Maps
      window.open('https://www.google.com/maps', '_blank');
    }
  }

  // Create case API call
  createCase(formData: any): Observable<any> {
    const url = `${this.API_BASE_URL}/cases`;
    return this.http.post<any>(url, formData, { headers: this.getHttpHeaders() })
      .pipe(
        tap(response => console.log('Create Case Response:', response)),
        catchError(this.handleError.bind(this))
      );
  }
}

