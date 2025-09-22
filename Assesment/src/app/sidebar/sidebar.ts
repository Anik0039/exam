import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatExpansionModule } from '@angular/material/expansion';
import { NavigationService } from '../core/services/navigationService';
import { AuthService } from '../core/services/authService';
import { NavigationItem } from '../models/navigation-item';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule, MatListModule, MatExpansionModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.scss']
})
export class SidebarComponent implements OnInit {
  private navigationService = inject(NavigationService);
  private authService = inject(AuthService);

  navigationItems: NavigationItem[] = [];

  expandedMenus = new Set<string>(); // Track expanded menu IDs

  ngOnInit() {
    const role = this.authService.getRole() as 'admin' | 'manager';
    this.navigationService.getNavigation(role).subscribe(items => {
      this.navigationItems = items;
    });
  }

  toggleExpand(id: string) {
    if (this.expandedMenus.has(id)) {
      this.expandedMenus.delete(id);
    } else {
      this.expandedMenus.add(id);
    }
  }

  isExpanded(id: string) {
    return this.expandedMenus.has(id);
  }
}
