import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  currentUserId: number = 1; // À remplacer par le service d'authentification
  unreadCount: number = 0;

  constructor(private router: Router) { }

  ngOnInit(): void {
    // Charger les notifications non lues
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }
}

