import { Injectable } from '@angular/core';
import { Customer } from '../models/customer';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  private apiUrl = 'http://127.0.0.1:8000/api/customers';
  
    constructor(private http: HttpClient) {}
  
    getAll(): Observable<Customer[]> {
      return this.http.get<Customer[]>(this.apiUrl);
    }
  
    getById(id: number): Observable<Customer> {
      return this.http.get<Customer>(`${this.apiUrl}/${id}`);
    }
  
    addClient(client: any): Observable<any> {
      return this.http.post<any>(this.apiUrl, client);
    }
  
    updateClient(id: number, client: Customer): Observable<Customer> {
      return this.http.put<Customer>(`${this.apiUrl}/${id}`, client);
    }
  
    deleteClient(id: number): Observable<any> {
      return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
