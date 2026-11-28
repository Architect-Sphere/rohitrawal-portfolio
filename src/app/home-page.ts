import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { blogPosts, capabilities, projects, roles } from './site-content';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  templateUrl: './home-page.html'
})
export class HomePage {
  protected readonly capabilities = capabilities;
  protected readonly projects = projects;
  protected readonly roles = roles;
  protected readonly posts = blogPosts.slice(0, 3);
}
