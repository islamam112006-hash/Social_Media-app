import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SuggestedUser } from '../../../../../core/models/suggestions.interface';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-friend-card',
  imports: [RouterLink],
  templateUrl: './friend-card.component.html',
  styleUrl: './friend-card.component.css',
})
export class FriendCardComponent {
  @Input() suggestedUser!: SuggestedUser;
  @Output() followRequested = new EventEmitter<string>();

  requestSuggestedUserFollow(): void {
    this.followRequested.emit(this.suggestedUser._id);
  }
}
