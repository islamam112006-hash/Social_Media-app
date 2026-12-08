import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SuggestedUser } from '../../../../../core/models/suggestions.interface';
import { RouterLink } from "@angular/router";
export interface Friend {
  id: number;
  name: string;
  username: string;
  followers: number;
  profileImage: string;
}

@Component({
  selector: 'app-friend-card',
  imports: [RouterLink],
  templateUrl: './friend-card.component.html',
  styleUrl: './friend-card.component.css',
})
export class FriendCardComponent {
  @Input() friend!: SuggestedUser;
  @Output() followClicked = new EventEmitter<string>();

  onFollow(): void {
    this.followClicked.emit(this.friend._id);
  }
}
