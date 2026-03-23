import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class ProfileComponent implements OnInit {
  user: any = null;
  name = '';
  email = '';
  loading = true;
  updating = false;
  message = '';
  error = '';

  private authService = inject(AuthService);
  private router = inject(Router);

  ngOnInit() {
    this.loadProfile();
  }

  loadProfile() {
    this.authService.getMe().subscribe({
      next: (res) => {
        this.user = res.data;
        this.name = this.user.name;
        this.email = this.user.email;
        this.loading = false;
      },
      error: () => {
        this.router.navigate(['/login']);
      }
    });
  }

  onUpdate() {
    this.updating = true;
    this.message = '';
    this.error = '';

    this.authService.updateProfile({ name: this.name, email: this.email }).subscribe({
      next: (res) => {
        this.user = res.data;
        this.message = 'Cập nhật thành công!';
        this.updating = false;
      },
      error: (err) => {
        this.error = err.error?.error || 'Không thể cập nhật.';
        this.updating = false;
      }
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
