import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Subject , debounceTime, distinctUntilChanged, takeUntil} from 'rxjs';
import { UsersService } from '../../core/services/users.service';
import { SuggestedUser } from '../../core/models/suggestions.interface';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SuggestionCardComponent } from './suggestion-card/suggestion-card.component';

@Component({
  selector: 'app-suggestions',
  imports: [RouterLink, SuggestionCardComponent, FormsModule],
  templateUrl: './suggestions.component.html',
  styleUrl: './suggestions.component.css',
})
export class SuggestionsComponent  implements OnInit, OnDestroy  {

  private readonly usersService = inject(UsersService);
  private readonly componentDestroyed$ = new Subject<void>();
  private readonly searchQueryChanges$ = new Subject<string>();
  
  suggestedUsers: SuggestedUser[] = [];
  totalSuggestions = signal(0);
  isLoadingSuggestions = signal(false);
  isLoadingMoreSuggestions = signal(false);
  suggestionSearchQuery = '';
  private suggestionsLimit = 20;
  ngOnInit(): void {
    this.loadUserSuggestions();
    this.subscribeToSearchQueryChanges();
  }

  subscribeToSearchQueryChanges(): void {
    this.searchQueryChanges$
      .pipe(debounceTime(400), distinctUntilChanged(), takeUntil(this.componentDestroyed$))
      .subscribe((searchTerm) => {
        this.suggestionsLimit = 20;
        this.loadUserSuggestions(searchTerm);
      });
  }

  onSearchQueryChange(searchTerm: string): void {
    this.searchQueryChanges$.next(searchTerm);
  }

  loadUserSuggestions(searchTerm: string = this.suggestionSearchQuery): void {
    this.isLoadingSuggestions.set(true);
    this.usersService
      .searchSuggestions(1, this.suggestionsLimit, searchTerm)
      .pipe(takeUntil(this.componentDestroyed$))
      .subscribe({
        next: (res) => {
          this.suggestedUsers = res.data.suggestions;
          this.totalSuggestions.set(res.meta.pagination.total);
          this.isLoadingSuggestions.set(false);
        },
        error: (err) => {
          console.log(err);
          this.isLoadingSuggestions.set(false);
        },
      });
  }

  loadMoreSuggestions(): void {
    this.suggestionsLimit += 20;
    this.isLoadingMoreSuggestions.set(true);
    this.usersService
      .searchSuggestions(1, this.suggestionsLimit, this.suggestionSearchQuery)
      .pipe(takeUntil(this.componentDestroyed$))
      .subscribe({
        next: (res) => {
          this.suggestedUsers = res.data.suggestions;
          this.totalSuggestions.set(res.meta.pagination.total);
          this.isLoadingMoreSuggestions.set(false);
        },
        error: (err) => {
          console.log(err);
          this.isLoadingMoreSuggestions.set(false);
        },
      });
  }

  onSuggestedUserFollowed(suggestedUserId: string): void {
    this.usersService
      .toggleUserFollow(suggestedUserId)
      .pipe(takeUntil(this.componentDestroyed$))
      .subscribe({
        error: (err) => console.log(err),
        complete: () => {
          this.suggestedUsers = this.suggestedUsers.filter(
            suggestedUser => suggestedUser._id !== suggestedUserId
          );
          this.totalSuggestions.update(count => count - 1);
        },
      });
  }

  get hasMoreSuggestions(): boolean {
    return this.suggestedUsers.length < this.totalSuggestions();
  }

  ngOnDestroy(): void {
    this.componentDestroyed$.next();
    this.componentDestroyed$.complete();
  }
}
