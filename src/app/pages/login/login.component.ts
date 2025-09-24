import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit{

  loginForm!: FormGroup;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      email: [null],
      senha: [null]
    })
  }

  login(event: Event) {
    event.preventDefault();
    console.log('Login realizado com sucesso', this.loginForm.value)
    alert("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa")
  }
}
