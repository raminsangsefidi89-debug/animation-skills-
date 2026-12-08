export type SubtitleCue = {
  startMs: number;
  endMs: number;
  text: string;
};

export type CueIssue = {
  index: number;
  severity: "error" | "warning";
  code: string;
  message: string;
};

export type ValidationOptions = {
  durationMs?: number;
  maxLines?: number;
  /** Advisory only; tune for the target language and editorial standard. */
  maxCodePointsPerSecond?: number;
};

/**
 * Validate a single ordered subtitle track. Overlap warnings may be intentional
 * for multi-speaker or layered tracks; validate those tracks separately.
 */
export function inspectCues(
  cues: readonly SubtitleCue[],
  options: ValidationOptions = {},
): CueIssue[] {
  const maxLines = options.maxLines ?? 2;
  const maxRate = options.maxCodePointsPerSecond ?? 20;
  const issues: CueIssue[] = [];
  let previousStart = Number.NEGATIVE_INFINITY;
  let previousEnd = Number.NEGATIVE_INFINITY;

  cues.forEach((cue, index) => {
    const add = (severity: CueIssue["severity"], code: string, message: string) => {
      issues.push({ index, severity, code, message });
    };

    if (!Number.isFinite(cue.startMs) || !Number.isFinite(cue.endMs)) {
      add("error", "non-finite-time", "Cue times must be finite numbers.");
      return;
    }
    if (cue.startMs < 0) add("error", "negative-start", "Cue starts before media time zero.");
    if (cue.endMs <= cue.startMs) {
      add("error", "invalid-duration", "Cue end must be later than cue start.");
      return;
    }
    if (cue.startMs < previousStart) {
      add("error", "out-of-order", "Cue starts before the previous cue in this track.");
    } else if (cue.startMs < previousEnd) {
      add("warning", "overlap", "Cue overlaps the previous cue in this track; verify that this is intentional.");
    }
    if (options.durationMs !== undefined && cue.endMs > options.durationMs) {
      add("error", "past-media-end", "Cue ends after the supplied media duration.");
    }

    const text = cue.text.trim();
    if (!text) {
      add("error", "empty-text", "Cue text must not be empty.");
    } else {
      const lineCount = text.split(/\r?\n/u).length;
      if (lineCount > maxLines) {
        add("warning", "too-many-lines", `Cue has ${lineCount} lines; configured maximum is ${maxLines}.`);
      }

      const seconds = (cue.endMs - cue.startMs) / 1000;
      const codePoints = Array.from(text.replace(/\s/gu, "").normalize("NFC")).length;
      const rate = codePoints / seconds;
      if (rate > maxRate) {
        add(
          "warning",
          "high-reading-rate",
          `Approximate rate is ${rate.toFixed(1)} code points/second; review for language and audience.`,
        );
      }
    }

    previousStart = cue.startMs;
    previousEnd = Math.max(previousEnd, cue.endMs);
  });

  return issues;
}
