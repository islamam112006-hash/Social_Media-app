import { Component, EventEmitter, Output, signal } from '@angular/core';
export interface EmojiCategory {
  label: string;
  icon: string;
  emojis: string[];
}
@Component({
  selector: 'app-emoji-picker',
  imports: [],
  templateUrl: './emoji-picker.component.html',
  styleUrl: './emoji-picker.component.css',
})
export class EmojiPickerComponent {
  @Output() emojiSelected = new EventEmitter<string>();

  emojiSearchQuery = signal('');

  emojiCategories: EmojiCategory[] = [
    {
      label: 'Frequently Used',
      icon: '🕐',
      emojis: ['👍','❤️','😂','🔥','🎉','🙏','😍','💯','😭','🥰','😎','🤔'],
    },
    {
      label: 'Smileys & People',
      icon: '😀',
      emojis: [
        '😀','😃','😄','😁','😆','😅','😂','🤣','😊','😇','🙂','🙃',
        '😉','😌','😍','🥰','😘','😗','😙','😚','😋','😛','😝','😜',
        '🤪','🤨','🧐','🤓','😎','🤩','🥳','😏','😒','😞','😔','😟',
        '😕','🙁','☹️','😣','😖','😫','😩','🥺','😢','😭','😤','😠',
        '😡','🤬','🤯','😳','🥵','🥶','😱','😨','😰','😥','😓','🤗',
        '🤔','🤭','🤫','🤥','😶','😐','😑','😬','🙄','😯','😦','😧',
      ],
    },
    {
      label: 'Nature',
      icon: '🌿',
      emojis: [
        '🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐨','🐯','🦁','🐮',
        '🐷','🐸','🐵','🐔','🐧','🐦','🦆','🦅','🦉','🦇','🐺','🐗',
        '🌸','🌺','🌻','🌹','🍀','🌿','🌱','🌲','🌳','🌴','🌵','🎋',
      ],
    },
    {
      label: 'Food',
      icon: '🍔',
      emojis: [
        '🍎','🍊','🍋','🍇','🍓','🍒','🍑','🥭','🍍','🥥','🍕','🍔',
        '🍟','🌭','🍿','🧂','🥓','🥚','🍳','🧇','🥞','🧈','🍞','🥐',
        '☕','🍵','🧃','🥤','🍺','🍻','🥂','🍷','🍸','🍹','🧊','🍰',
      ],
    },
    {
      label: 'Activities',
      icon: '⚽',
      emojis: [
        '⚽','🏀','🏈','⚾','🎾','🏐','🏉','🎱','🏓','🏸','🥊','🥋',
        '🎯','🎳','🏹','🎣','🤿','🎽','🎿','🛷','🥌','🎮','🕹️','🎲',
        '🎭','🎨','🎬','🎤','🎧','🎵','🎶','🎸','🎹','🎺','🎻','🥁',
      ],
    },
    {
      label: 'Travel',
      icon: '✈️',
      emojis: [
        '🚗','🚕','🚙','🚌','🚎','🏎️','🚓','🚑','🚒','🚐','🛻','🚚',
        '✈️','🚀','🛸','🚁','⛵','🚢','🛳️','🚂','🚆','🚇','🚊','🚉',
        '🌍','🌎','🌏','🗺️','🗼','🗽','🏰','🏯','🏟️','🎡','🎢','🎠',
      ],
    },
    {
      label: 'Objects',
      icon: '💡',
      emojis: [
        '💡','🔦','🕯️','🪔','📱','💻','🖥️','🖨️','⌨️','🖱️','📷','📸',
        '📹','🎥','📞','☎️','📟','📠','📺','📻','🧭','⏰','⌚','💰',
        '💳','💎','🔑','🗝️','🔒','🔓','🔨','⚒️','🛠️','⚙️','🔧','🔩',
      ],
    },
    {
      label: 'Symbols',
      icon: '❤️',
      emojis: [
        '❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💔','❣️','💕',
        '💞','💓','💗','💖','💘','💝','💟','☮️','✝️','☪️','🕉️','☸️',
        '✨','⭐','🌟','💫','⚡','🔥','🌈','☀️','🌤️','⛅','🌧️','❄️',
      ],
    },
  ];

  selectedCategoryIndex = signal(0);

  get filteredEmojis(): string[] {
    const searchTerm = this.emojiSearchQuery().toLowerCase().trim();
    if (!searchTerm) return [];
    // simple filter across all emojis
    return this.emojiCategories
      .flatMap(category => category.emojis)
      .filter((emoji, emojiIndex) => emojiIndex < 50);
  }

  get visibleEmojiCategories(): EmojiCategory[] {
    const searchTerm = this.emojiSearchQuery().trim();
    if (searchTerm) {
      return [{
        label: 'Search Results',
        icon: '🔍',
        emojis: this.emojiCategories.flatMap(category => category.emojis).slice(0, 50),
      }];
    }
    return this.emojiCategories;
  }

  selectEmoji(emoji: string): void {
    this.emojiSelected.emit(emoji);
  }

  selectCategory(categoryIndex: number): void {
    this.selectedCategoryIndex.set(categoryIndex);
  }
}
