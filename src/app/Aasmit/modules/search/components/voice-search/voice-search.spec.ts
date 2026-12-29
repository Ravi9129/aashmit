import { render } from '@shared/testing/render';
import { SpeechRecognizer, SpeechWindow } from '../../models/speech-recognition.model';
import { VoiceSearch } from './voice-search';

describe('VoiceSearch', () => {
  it('is hidden without browser support, and sends what it heard', async () => {
    const plain = await render(VoiceSearch);
    expect(plain.element.querySelector('button')).toBeNull();
    let current: SpeechRecognizer | undefined;
    class FakeRecognizer implements SpeechRecognizer {
      lang = '';
      onresult: SpeechRecognizer['onresult'] = null;
      onerror: SpeechRecognizer['onerror'] = null;
      onend: SpeechRecognizer['onend'] = null;
      start(): void {
        current = this;
      }
      abort(): void {
        this.onend?.();
      }
    }
    const target = window as SpeechWindow;
    target.SpeechRecognition = FakeRecognizer;
    const { fixture, element } = await render(VoiceSearch);
    await fixture.whenStable();
    const heard: string[] = [];
    fixture.componentInstance.heard.subscribe((text) => heard.push(text));
    element.querySelector('button')!.click();
    await fixture.whenStable();
    expect(element.textContent).toContain('Listening');
    current!.onresult!({ results: [[{ transcript: 'blue ring' }]] });
    current!.onend!();
    await fixture.whenStable();
    delete target.SpeechRecognition;
    expect(heard).toEqual(['blue ring']);
    expect(element.textContent).not.toContain('Listening');
  });
});
