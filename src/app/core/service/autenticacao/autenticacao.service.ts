import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AutenticacaoService {

  private apiUrl: string = ;

  constructor(private http: HttpClient) {}

}
