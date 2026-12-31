import type { Review } from "./home";
// Placeholder portrait from Figma. No page on the real domain shows it.
import avatar from "./samples/avatar.jpg";

/**
 * Layout samples, not real reviews. GuestStories shows them only in test versions
 * (`npm run dev` and the vercel.app address), and only while `reviews` in home.ts is empty.
 */
export const sampleReviews: Review[] = [1, 2, 3, 4, 5].map((n) => ({
  id: `sample-${n}`,
  name: `Sample review ${n}`,
  rating: 4,
  avatar: avatar.src,
  text: {
    en: "Sample text to show the card layout. This is not a real guest review. It appears only in this test version, so the design can be checked, and real reviews will replace it.",
    it: "Testo di esempio per mostrare la scheda. Non è una vera recensione. Appare solo in questa versione di prova, per controllare il design, e sarà sostituito da recensioni reali.",
    ru: "Пример текста для проверки карточки. Это не настоящий отзыв. Он виден только в этой тестовой версии и будет заменён реальными отзывами гостей.",
  },
}));
