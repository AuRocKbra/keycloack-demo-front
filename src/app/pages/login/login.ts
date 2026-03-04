import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SessaoService } from '../../auth/sessaoService';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  constructor(
    private sessaoService: SessaoService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.sessaoService.logar();
  }
}
