import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Pensamento } from '../../model/pensamento';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PensamentoService {
  private readonly API = 'http://localhost:3000/pensamentos';
  constructor(private http: HttpClient) {
   }
   listar():Observable<Pensamento[]>{
    return this.http.get<Pensamento[]>(this.API);
   }
   criar(pensamento:Pensamento):Observable<Pensamento>{
    return this.http.post<Pensamento>(this.API,
        pensamento
    );
   }
   excluir(id:string):Observable<Pensamento>{
    const url = `${this.API}/${id}`; //http://localhost:3000/pensamentos/{id}
    return this.http.delete<Pensamento>(url);
   }
   buscarPorId(id:string):Observable<Pensamento>
   {
    const url = `${this.API}/${id}`;
    return this.http.get<Pensamento>(url);
   }

   editar(pensamento: Pensamento): Observable<Pensamento>{
    const url = `${this.API}/${pensamento.id}`;
    return this.http.put<Pensamento>(url,pensamento);
   }
}

// class PensamentoService {
//   constructor() {
//     this.API = 'http://localhost:3000/pensamentos';
//   }
//
//   listar() {
//     return fetch(this.API)
//       .then(response => response.json());
//   }
//
//   criar(pensamento) {
//     return fetch(this.API, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json'
//       },
//       body: JSON.stringify(pensamento)
//     }).then(response => response.json());
//   }
//
//   excluir(id) {
//     const url = `${this.API}/${id}`;
//     return fetch(url, {
//       method: 'DELETE'
//     }).then(response => response.json());
//   }
//
//   buscarPorId(id) {
//     const url = `${this.API}/${id}`;
//     return fetch(url)
//       .then(response => response.json());
//   }
//
//   editar(pensamento) {
//     const url = `${this.API}/${pensamento.id}`;
//     return fetch(url, {
//       method: 'PUT',
//       headers: {
//         'Content-Type': 'application/json'
//       },
//       body: JSON.stringify(pensamento)
//     }).then(response => response.json());
//   }
// }
