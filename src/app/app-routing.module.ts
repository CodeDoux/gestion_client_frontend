import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomerComponent } from './pages/customer/customer.component';
import { AddCustomerComponent } from './pages/customer/addCustomer.component';

const routes: Routes = [
   { path: '', redirectTo: '/customers', pathMatch: 'full' },
  { path: 'addCustomer', component: AddCustomerComponent },
  { path: 'updateCustomer/:id', component: AddCustomerComponent },
  { path: 'customers', component: CustomerComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
