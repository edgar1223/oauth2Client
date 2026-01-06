import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-oauth-callback',
  standalone: true,
  imports: [
    CommonModule,
    ProgressSpinnerModule,
  ],
  templateUrl: './oauth-callback.html',
  styleUrl: './oauth-callback.css',
})
export class OauthCallback implements OnInit {
  loading = true;
  loadingText = 'Validando datos...';

  constructor(
    public route: ActivatedRoute,
    private authService: AuthService,
    public router: Router
  ) {}

  ngOnInit(): void {
    const code = this.route.snapshot.queryParamMap.get('code');

    if (!code) {
      this.router.navigate(['/login']);
      return;
    }

    // Cambiar texto después de un momento
    setTimeout(() => {
      this.loadingText = 'Cargando...';
    }, 1500);

    this.authService.exchangeCodeForToken(code).subscribe({
      next: (response) => {
        setTimeout(() => {
          this.loading = false;
          this.router.navigate(['/dashboard']);
        }, 1000);
      },
      error: (err) => {
        console.error('OAuth error', err);
        this.loadingText = 'Error al validar';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
    });
  }
}
