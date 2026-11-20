// Detects self-harm / crisis phrases so the app shows help numbers instead of a roast.
const PATTERNS: RegExp[] = [
  /\bsuicid/i, /\bvoglio morire\b/i, /\bmi voglio (uccidere|ammazzare)\b/i,
  /\b(uccidermi|ammazzarmi|togliermi la vita|farla finita)\b/i, /\bautolesion/i,
  /\bmi taglio\b/i, /\bnon voglio (più|piu) vivere\b/i,
  /\bkill myself\b/i, /\bwant to die\b/i, /\bend my life\b/i, /\bself[- ]?harm\b/i,
  /\bquiero morir\b/i, /\bmatarme\b/i, /\bje veux mourir\b/i, /\bme suicider\b/i,
  /\bich will sterben\b/i, /\bmich umbringen\b/i, /\bquero morrer\b/i, /\bme matar\b/i,
];
export const detectCrisis = (text: string): boolean => PATTERNS.some((p) => p.test(text));
