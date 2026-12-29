import { DOCUMENT } from '@angular/common';
import { afterNextRender, Component, DestroyRef, inject, output, signal } from '@angular/core';
import { Icon } from '@shared/components/icon/icon';
import { SpeechRecognizer, SpeechWindow } from '../../models/speech-recognition.model';

/**
 * Microphone button for searching by voice. The browser turns speech into text, so it is only
 * shown in browsers that can.
 */
@Component({
  selector: 'app-voice-search',
  imports: [Icon],
  templateUrl: './voice-search.html',
  styleUrl: './voice-search.css',
})
export class VoiceSearch {
  private readonly window = inject(DOCUMENT).defaultView as SpeechWindow | null;
  readonly heard = output<string>();

  protected readonly isSupported = signal(false);
  protected readonly isListening = signal(false);
  protected readonly problem = signal('');
  private recognizer?: SpeechRecognizer;

  constructor() {
    afterNextRender(() =>
      this.isSupported.set(
        !!(this.window?.SpeechRecognition ?? this.window?.webkitSpeechRecognition),
      ),
    );
    inject(DestroyRef).onDestroy(() => this.recognizer?.abort());
  }

  protected toggle(): void {
    if (this.isListening()) {
      this.recognizer?.abort();
      return;
    }
    const Recognizer = this.window?.SpeechRecognition ?? this.window?.webkitSpeechRecognition;
    if (!Recognizer) return;
    const recognizer = new Recognizer();
    this.recognizer = recognizer;
    recognizer.lang = 'en-IN';
    recognizer.onresult = ({ results }) => this.heard.emit(results[0][0].transcript);
    recognizer.onerror = () => this.problem.set('Nothing was heard. Allow the microphone or type.');
    recognizer.onend = () => this.isListening.set(false);
    this.problem.set('');
    this.isListening.set(true);
    recognizer.start();
  }
}
