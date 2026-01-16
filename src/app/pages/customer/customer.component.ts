import { Component } from '@angular/core';
import { Customer } from '../../models/customer';
import { CustomerService } from '../../services/customer.service';


@Component({
  selector: 'app-customer',
  standalone: false,
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.css'
})
export class CustomerComponent {

  clients: Customer[] = [];
  filteredClients: any[] = []; 
  searchTerm: string = ''; 
    
    isLoading = false;
    errorMessage = '';
  
    constructor(private clientService: CustomerService) {}
  
    ngOnInit(): void {
      this.chargerClients();
    }
  
    chargerClients() {
      this.isLoading = true;
      this.clientService.getAll().subscribe({
        next: (data) => {
          this.clients = data;
          this.filteredClients = this.clients;
          this.isLoading = false;
          console.log(this.clients);
        },
        error: (err) => {
          this.errorMessage = 'Erreur de chargement des producteurs';
          console.error(err);
          this.isLoading = false;
        }
      });
    }
  
  
    deleteclient(id:number) {
      if (confirm('Voulez-vous vraiment supprimer ce client ?')) {
        this.clientService.deleteClient(id).subscribe({
          next: () => {
            this.clients = this.clients.filter(p => p.id !== id);
          },
          error: (err) => {
            console.error('Erreur suppression client', err);
          }
        });
      }
    }

  onSearch(event: any): void {
    this.searchTerm = event.target.value.toLowerCase().trim();
    
    if (this.searchTerm === '') {
      this.filteredClients = this.clients;
    } else {
      this.filteredClients = this.clients.filter(client => {
        return (
          client.nom.toLowerCase().includes(this.searchTerm) ||
          client.email.toLowerCase().includes(this.searchTerm) ||
          client.phone.toLowerCase().includes(this.searchTerm) ||
          client.status.toLowerCase().includes(this.searchTerm)
        );
      });
    }
  }
}
