// Replace only these values with the recipient's real words and details.
export const christmasContent = {
  name: "Mel",
  qualities: [
    "Deine Herzlichkeit – Du hast eine Art, anderen ein gutes Gefühl zu geben.",
    "Deine Fürsorge – Es ist schön zu wissen, dass dir die Menschen um dich herum wichtig sind.",
    "Dein Humor – Mit dir kann man lachen, selbst wenn es manchmal völlig absurd wird.",
    "Dein Verständnis – Du kannst zuhören und anderen das Gefühl geben, verstanden zu werden.",
  ],
  letter: `auch wenn wir uns tatsächlich noch gar nicht so lange kennen – schließlich kennen wir uns erst seit dem 10. Oktober – bist du mir in dieser vergleichsweise kurzen Zeit schon ziemlich wichtig geworden.

Manchmal braucht es eben gar nicht besonders lange, bis einem ein Mensch ans Herz wächst. Ich bin wirklich froh, dass sich unsere Wege gekreuzt haben und wir uns kennengelernt haben.

Ich schätze deine herzliche, fürsorgliche und humorvolle Art sehr. Mit dir kann man lachen, über den größten Schwachsinn reden und gleichzeitig auch ernsthafte Gespräche führen. Es sind gerade diese kleinen Dinge, die einen Menschen besonders machen und die ich an dir sehr schätze.

Ich hoffe, dass du dir deine wundervolle Art beibehältst und weiterhin so lebensfroh, ehrlich und einzigartig bleibst, wie du bist.

Für Weihnachten wünsche ich dir von Herzen eine wunderschöne Zeit, viele schöne Momente, ganz viel Freude und natürlich auch ein paar Geschenke, die deinen Erwartungen gerecht werden. Vor allem aber wünsche ich dir, dass du die Feiertage genießen kannst und eine schöne Zeit mit den Menschen verbringst, die dir wichtig sind.

Ich freue mich auf alles, was noch kommt, und auf viele weitere gemeinsame Erinnerungen, Gespräche und natürlich auch jede Menge gelächter.

Frohe Weihnachten! ❤️`,
  closing: "Danke für alle gemeinsame Momente. Ich bin froh, dass es dich gibt. Frohe Weihnachten, Mel! ❤️",
};
export const sceneNames = ["Willkommen", "Unsere Klassiker", "Das bist du", "Dein Weihnachtsbrief", "Himmel voller Wünsche", "Kleine Winteroase", "Frohe Weihnachten"];
export function boundedScene(value: number) { return Math.max(0, Math.min(sceneNames.length - 1, Math.trunc(value) || 0)); }

export function splitQuality(value: string) { const [title, ...body] = value.split(" – "); return { title: title ?? "", text: body.join(" – ") }; }
export function boundedVolume(value: number) { return Math.max(0, Math.min(100, Math.round(value) || 0)); }
