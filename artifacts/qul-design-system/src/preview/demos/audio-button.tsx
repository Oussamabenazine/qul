import { AudioButton } from '../../components/audio-button';
import { useLang } from '../../hooks/use-lang';

export function AudioButtonDemo() {
  const { lang } = useLang();
  const base = import.meta.env.BASE_URL;
  const sample = base + 'audio-preview.wav';
  const missing = base + 'missing-audio-preview.wav';

  return (
    <div className="max-w-2xl space-y-5 rounded-2xl border bg-card p-6 text-card-foreground">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          Audio states
        </p>
        <h2 className="mt-2 font-semibold">Play, pause, replay, and recover</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Use the preview’s English/Arabic control to check the accessible labels
          and right-to-left play direction.
        </p>
      </div>

      <div className="space-y-3" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <AudioButton
          src={sample}
          label={lang === 'ar' ? 'نغمة اختبار الواجهة' : 'UI playback test tone'}
          testId="audio-button-test-tone"
          variant="primary"
          playbackRate={1}
          className="w-full"
        />
        <AudioButton
          src={sample}
          label={lang === 'ar' ? 'نغمة بطيئة' : 'Slower UI test tone'}
          testId="audio-button-soft-tone"
          variant="soft"
          playbackRate={0.75}
          className="w-full"
        />
        <AudioButton
          src={missing}
          label={lang === 'ar' ? 'مثال خطأ الصوت' : 'Audio error example'}
          testId="audio-button-error"
          variant="soft"
          className="w-full"
        />
      </div>

      <p className="rounded-lg bg-muted p-3 text-xs leading-5 text-muted-foreground">
        The included short tone exists only to verify browser playback and
        playback-rate behavior. It is not Quran recitation or a pronunciation
        model. Click the last control to test the source component’s error state.
      </p>
    </div>
  );
}
