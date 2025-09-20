import { Component } from '@angular/core';

export interface Company {
  name: string;
  description?: string;
}

@Component({
  selector: 'app-company',
  templateUrl: './company.component.html',
  styleUrls: ['./company.component.css']
})
export class CompanyComponent {
  companies: Company[] = [
    { name: 'roda subscription', description: 'se' },
    { name: 'premium', description: '' },
    { name: 'RODA SUBSCRIPTION', description: '' },
    { name: 'RODA PAID', description: '' },
    { name: 'RODA GOODWILL SERVICE', description: '' },
    { name: 'RODA EXPIRED SUBSCRIPTION', description: '' },
    { name: 'roda subscribed', description: '' }
  ];

  isModalOpen = false;
  isDeleteModalOpen = false;
  selectedCompany: Company | null = null;
  companyToDelete: Company | null = null;

  editForm = {
    name: '',
    description: ''
  };

  createCompany(): void {
    this.selectedCompany = null; // not in edit mode
    this.editForm = { name: '', description: '' };
    this.isModalOpen = true;
  }

  editCompany(company: Company): void {
    this.selectedCompany = company;
    this.editForm = {
      name: company.name,
      description: company.description || ''
    };
    this.isModalOpen = true;
  }

  updateCompany(): void {
    if (this.selectedCompany) {
      this.selectedCompany.name = this.editForm.name;
      this.selectedCompany.description = this.editForm.description;
      console.log('Company updated:', this.selectedCompany);
    }
    this.closeModal();
  }

  submitNewCompany(): void {
    if (this.editForm.name.trim()) {
      const newCompany: Company = {
        name: this.editForm.name.trim(),
        description: this.editForm.description?.trim() || ''
      };
      this.companies.push(newCompany);
      console.log('New company added:', newCompany);
      this.closeModal();
    }
  }

  deleteCompany(company: Company): void {
    this.companyToDelete = company;
    this.isDeleteModalOpen = true;
  }

  confirmDelete(): void {
    if (this.companyToDelete) {
      const index = this.companies.findIndex(c => c === this.companyToDelete);
      if (index > -1) {
        this.companies.splice(index, 1);
      }
      console.log('Company deleted:', this.companyToDelete);
    }
    this.closeDeleteModal();
  }

  cancelDelete(): void {
    this.closeDeleteModal();
  }

  closeDeleteModal(): void {
    this.isDeleteModalOpen = false;
    this.companyToDelete = null;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.selectedCompany = null;
    this.editForm = {
      name: '',
      description: ''
    };
  }

  cancelEdit(): void {
    this.closeModal();
  }
}
