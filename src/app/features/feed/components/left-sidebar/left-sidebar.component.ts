import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-left-sidebar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './left-sidebar.component.html',
  styleUrl: './left-sidebar.component.css',
})
export class LeftSidebarComponent {
  navigationItems = [
    {
      label: 'Feed',
      iconClass: 'fa-regular fa-newspaper',
      route: '/feed'
    },
    {
      label: 'My Posts',
      iconClass: 'fa-solid fa-code-branch',
      route: '/feed/my-posts'
    },
    {
      label: 'Community',
      iconClass: 'fa-solid fa-users',
      route: '/feed/community'
    },
    {
      label: 'Saved',
      iconClass: 'fa-regular fa-bookmark',
      route: '/feed/saved'
    }
  ];
}
