import { Component, inject, OnInit, signal } from '@angular/core';
import { Friend, FriendCardComponent } from './friend-card/friend-card.component';
import { RouterLink } from '@angular/router';
import { UsersService } from '../../../../core/services/users.service';
import { SuggestedUser } from '../../../../core/models/suggestions.interface';

@Component({
  selector: 'app-right-sidebar',
  imports: [FriendCardComponent,RouterLink],
  templateUrl: './right-sidebar.component.html',
  styleUrl: './right-sidebar.component.css',
})
export class RightSidebarComponent implements OnInit {

  private readonly usersService = inject(UsersService)
  ngOnInit(): void {
    this.loadFollowSuggestions()
  }

  loadFollowSuggestions():void {
    this.usersService.getFollowSuggestions().subscribe({
      next : (res)=>{
        console.log(res)
        this.suggestedUsers = res.data.suggestions
      },
      error : (err)=>{
        console.log(err)
      },
      complete : ()=>{

      }
    })
  }
  isSuggestionsExpanded = signal(false);
  suggestedUsers: SuggestedUser[] = []

  toggleSuggestionsExpanded(): void {
    this.isSuggestionsExpanded.update(v => !v);
  }
  onSuggestedUserFollowed(suggestedUserId: string): void {
    this.usersService.toggleUserFollow(suggestedUserId).subscribe({
      next :(res)=>{
        console.log(res)
      },
      error:(err)=>{
        console.log(err)
      },
      complete:()=>{
        this.suggestedUsers = this.suggestedUsers.filter(
          suggestedUser => suggestedUser._id !== suggestedUserId
        );
        this.loadFollowSuggestions()
      }
    })

  }
}
