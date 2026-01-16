import { Component, OnInit } from '@angular/core';
import { Customer } from '../../models/customer';
import { CustomerService } from '../../services/customer.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-add-customer',
  standalone: false,
  templateUrl: './addCustomer.component.html',
  styleUrl: './addCustomer.component.css'
})
export class AddCustomerComponent implements OnInit{

 isEditMode = false;
  clientId?: number;
  errorMessage: string = '';
  submitted = false;
  customerForm: FormGroup = new FormGroup({
      nom: new FormControl('', [Validators.required, Validators.minLength(3)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      status: new FormControl('', [Validators.required, Validators.minLength(5)]),
      phone: new FormControl('', [Validators.required, Validators.pattern(/^(77|78|76|70|75|33)[0-9]{7}$/)]),
         });
  
    constructor(private clientService: CustomerService,private router: Router,
        private route: ActivatedRoute) {}
  
    ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.clientId = +id;
      this.isEditMode = true;
      this.getById(this.clientId);
    }
  }
  get f() {
      return this.customerForm.controls;
    }
  
    getById(id: number) {
      this.clientService.getById(id).subscribe(
        (client: Customer) => {
          console.log('Client reçu:', client);
          this.customerForm.patchValue({
            email: client.email,
            nom: client.nom,
            status: client.status,
            phone: client.phone,
          });
          console.log(this.customerForm.value);
        },
        (error) => {
          this.errorMessage = 'Impossible de charger le client';
          console.error(error);
        }
        
      );
      
    }
  
  onSubmit() {
    this.submitted = true;
    if (this.customerForm.valid) {
      const clientData = {
        ...this.customerForm.value,
      };

      if (this.isEditMode && this.clientId) {
        this.clientService.updateClient(this.clientId, clientData).subscribe(
          () => this.router.navigateByUrl('/customers'),
          (error) => this.errorMessage = error.error?.message || 'Erreur lors de la mise à jour'
        );
      } else {
        console.log(clientData);
        this.clientService.addClient(clientData).subscribe(
          () => this.router.navigateByUrl('/customers'),
          (error) => this.errorMessage = error.error?.message || 'Erreur lors de l\'ajout'
        );
      }
    }
  }
}
