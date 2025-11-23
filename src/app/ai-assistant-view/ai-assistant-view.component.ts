import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService, MeUserResponse } from '../core/services/user.service';

interface AiMessage {
  from: 'user' | 'assistant';
  text: string;
}

@Component({
  selector: 'app-ai-assistant-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-assistant-view.component.html',
})
export class AiAssistantViewComponent implements OnInit {
  query = '';
  messages: AiMessage[] = [];
  currentUserName = 'User';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getMe().subscribe({
      next: (res: MeUserResponse) => {
        const firstName = (res?.firstName || '').trim();
        const lastName = (res?.lastName || '').trim();
        const fullName = [firstName, lastName].filter(Boolean).join(' ');
        this.currentUserName = fullName || res?.email || 'User';
      },
      error: () => {
        this.currentUserName = 'User';
      },
    });
  }

  send(): void {
    const trimmed = this.query.trim();
    if (!trimmed) {
      return;
    }

    this.messages.push({ from: 'user', text: trimmed });

    // Placeholder assistant echo for now. Can be wired to backend later.
    this.messages.push({ from: 'assistant', text: 'AI response placeholder for: ' + trimmed });

    this.query = '';
  }
}
