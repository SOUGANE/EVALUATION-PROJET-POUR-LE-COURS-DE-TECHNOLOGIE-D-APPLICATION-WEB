import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../core/services/auth.service';

interface MenuItem { icon: string; label: string; route: string; }

const MENU_BY_ROLE: Record<string, MenuItem[]> = {
  ETUDIANT: [
    { icon: 'dashboard',      label: 'Dashboard',       route: '/etudiant/dashboard' },
    { icon: 'grade',          label: 'Mes notes',       route: '/etudiant/notes' },
    { icon: 'calendar_month', label: 'Emploi du temps', route: '/etudiant/cours' },
    { icon: 'work',           label: 'Mes stages',      route: '/etudiant/stages' }
  ],
  ENSEIGNANT: [
    { icon: 'dashboard', label: 'Dashboard', route: '/formateur/dashboard' },
    { icon: 'school',    label: 'Mes cours', route: '/formateur/cours' }
  ],
  ENSEIGNANT_ASSOCIE: [
    { icon: 'dashboard', label: 'Dashboard', route: '/formateur/dashboard' },
    { icon: 'school',    label: 'Mes cours', route: '/formateur/cours' }
  ],
  TUTEUR: [
    { icon: 'dashboard', label: 'Dashboard', route: '/formateur/dashboard' },
    { icon: 'school',    label: 'Mes cours', route: '/formateur/cours' }
  ],
  ADMIN: [
    { icon: 'dashboard',       label: 'Dashboard',    route: '/admin/dashboard' },
    { icon: 'mail',            label: 'Courrier',     route: '/admin/courrier' },
    { icon: 'folder',          label: 'Documents',    route: '/admin/documents' },
    { icon: 'account_balance', label: 'Budget',       route: '/admin/budget' },
    { icon: 'menu_book',       label: 'Formations',   route: '/formation/liste' },
    { icon: 'forum',           label: 'Communication',route: '/communication/comptes-rendus' },
    { icon: 'group',           label: 'Utilisateurs', route: '/admin/utilisateurs' }
  ],
  APPUI_INSERTION: [
    { icon: 'dashboard', label: 'Dashboard',    route: '/insertion/dashboard' },
    { icon: 'work',      label: 'Stages',       route: '/insertion/stages' },
    { icon: 'handshake', label: 'Partenaires',  route: '/insertion/partenaires' },
    { icon: 'bar_chart', label: 'Statistiques', route: '/insertion/stats' }
  ]
};

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatListModule, MatIconModule],
  templateUrl: './sidebar.component.html'
})
export class SidebarComponent {
  private authService = inject(AuthService);

  get menuItems(): MenuItem[] {
    const role = this.authService.getCurrentUser()?.role ?? '';
    return MENU_BY_ROLE[role] ?? [];
  }
}
