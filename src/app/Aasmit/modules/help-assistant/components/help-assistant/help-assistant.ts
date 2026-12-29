import { afterRenderEffect, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '@shared/components/icon/icon';
import { HELP_TOPICS } from '../../data/help-topics.data';
import { HelpMessage, HelpTopic, HelpTopicId } from '../../models/help-answer.model';
import { HelpAnswerService } from '../../services/help-answer.service';

/** Help button on every shopper page: ready questions, typed questions and links. */
@Component({
  selector: 'app-help-assistant',
  imports: [Icon, RouterLink],
  templateUrl: './help-assistant.html',
  styleUrl: './help-assistant.css',
})
export class HelpAssistant {
  private readonly help = inject(HelpAnswerService);
  private readonly list = viewChild<ElementRef<HTMLElement>>('list');

  protected readonly topics = HELP_TOPICS;
  protected readonly isOpen = signal(false);
  protected readonly messages = signal<HelpMessage[]>([
    { from: 'store', text: 'Hello. What do you need help with?' },
  ]);

  constructor() {
    // The newest answer stays in view.
    afterRenderEffect(() => {
      this.messages();
      const list = this.list()?.nativeElement;
      if (list) list.scrollTop = list.scrollHeight;
    });
  }

  protected choose({ id, label }: HelpTopic): void {
    this.reply(label, id);
  }

  protected ask(event: Event, field: HTMLInputElement): void {
    event.preventDefault();
    const question = field.value.trim();
    if (!question) return;
    this.reply(question, this.help.topicOf(question));
    field.value = '';
  }

  private reply(question: string, topic: HelpTopicId | undefined): void {
    this.messages.update((messages) => [
      ...messages,
      { from: 'shopper', text: question },
      { from: 'store', ...this.help.answer(topic) },
    ]);
  }
}
