import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { BlogPost, blogPosts } from './site-content';

@Component({
  selector: 'app-blog-page',
  imports: [RouterLink],
  templateUrl: './blog-page.html'
})
export class BlogPage {
  protected readonly posts = blogPosts;
  protected readonly post = signal<BlogPost | undefined>(undefined);
  protected readonly isArticle = signal(false);

  private readonly route = inject(ActivatedRoute);
  private readonly title = inject(Title);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const slug = params.get('slug');
      this.isArticle.set(slug !== null);
      this.post.set(slug ? blogPosts.find((item) => item.slug === slug) : undefined);

      if (slug) {
        this.title.setTitle(`${this.post()?.title ?? 'Article not found'} | Rohit Rawal`);
      } else {
        this.title.setTitle('Technical Blog | Rohit Rawal');
      }
    });
  }
}
