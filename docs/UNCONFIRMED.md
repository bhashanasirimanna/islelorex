# Unconfirmed before launch

## Must be confirmed or supplied

- [ ] Round tour length: all four tours say "11 Nights | 12 Days" (`src/content/home.ts`)
- [ ] Real address, email, phone and social links (`src/content/site.ts`)
- [ ] Real guest reviews, with permission to publish (`src/content/home.ts`)
- [ ] Presque Elegante commercial web licence. The font file in use says "free for personal use only and is not permitted for commercial purposes". Ask hello@typebae.com, and ask for a version with hyphen, apostrophe and Italian accents
- [ ] Rights to use every photo and the map
- [ ] Right to publish the hero video (`public/videos`). The source of the current 81-second video and its music is not recorded. Unless Islelore made it, it needs the owner's written permission, including the music, or a video Islelore owns. It is already live. To take it down, set `heroVideo` to `null` in `src/content/home.ts` and delete the files in `public/videos`
- [ ] "Popular" labels on the Galle and Adventure & Nature tours: is this true?

## Text to review

- [ ] Destination dialog text for Yala, Kandy, Sigiriya, Ella and Anuradhapura (drafted)
- [ ] Mirissa dialog text (from Figma, not fact-checked)
- [ ] Destination filters: Yala = Wildlife; Kandy, Sigiriya, Anuradhapura = Cultural; Ella = Mountain; Mirissa = Eco (weakest match)
- [ ] Italian and Russian text of the 8 experience cards: see `docs/EXPERIENCES-TRANSLATIONS.md`
- [ ] All Italian and Russian text, by a native speaker. Check first: headings, buttons, page titles, "Tour dell'isola" / "Туры по острову" for Round Tours, and Russian place names

## Sources for the destination drafts

- Yala: https://pmc.ncbi.nlm.nih.gov/articles/PMC8909430
- Kandy: https://whc.unesco.org/en/list/450/
- Sigiriya: https://whc.unesco.org/en/list/202/
- Anuradhapura: https://whc.unesco.org/en/list/200/
- Ella: https://structurae.net/en/structures/nine-arches-bridge (another source gives 1919 for the bridge, not 1921)

Facts were checked from search summaries of these and similar pages. Yala's location, Ella as a walking base and Little Adam's Peak rest on general knowledge.

## Images

- Four experience photos come from Unsplash (free for commercial use: https://unsplash.com/license). Places are as given on Unsplash, not checked. To swap one, replace the file in `public/images` and update its `alt` text in the three message files.
  - `experience-nature.jpg`: Thuva Shan, Sinharaja. It shows a waterfall, not a path. https://unsplash.com/photos/qE1CGxnuQLo
  - `experience-tea.jpg`: Rowan Heuvel, Nuwara Eliya. https://unsplash.com/photos/lzzPbPGaOjY
  - `experience-whales.jpg`: Egle Sidaraviciute, Sri Lanka. It shows dolphins, not whales. https://unsplash.com/photos/yi3ZcpON5m8
  - `experience-viewpoint.jpg`: Egle Sidaraviciute, Ella Rock. https://unsplash.com/photos/2AHaocfuHZI
- The diver photo from Figma looks computer-generated (perfect reef, "Pigeon Island Marine Sanctuary" sign under water) and is only 640 px, so it is slightly soft on sharp screens. The leopard in the safari jeep photo may also have been added. Please check both.
- The rafting photo shows the brand "NRS" on the raft and may not be Sri Lanka.
- The Mirissa dialog photo has "ai-generated" in its Figma file name, so it may not show Mirissa.
- The beach tour photo also looks computer-generated. Please check it.
- Misspelled names in the map image: Soffna (Jaffna), Kilinochefii (Kilinochchi), Kaipibya (Kalpitiya), Pottalam (Puttalam), Kurunagala (Kurunegala), Colambo (Colombo), Galls (Galle).
- Spelling variants on the map: Uda Walawe (the site uses Udawalawe), Pasikuda (also written Pasikudah).
- The map is one flat picture in Figma. Its labels cannot be edited or translated without a version that has no labels.

## Links with no page yet (shown but inactive)

About us, Contacts / Contact Us / Let's connect, Inquire Now, Explore all destinations, Explore more, Explore all packages (three places), View Tour (all eight tours), Tailor-Made Tour button, Terms & Conditions, Privacy Policy.

## Colour pairs below WCAG AA (4.5:1 for normal text)

Figma colours are unchanged. The suggestion keeps the text colour and darkens the other colour just enough to pass.

| Text | Background | Ratio | Closest passing background |
|---|---|---|---|
| `#FFFFFF` | `#10A0BD` | 3.09 | `#0D8199` |
| `#10A0BD` | `#FFFFFF` | 3.09 | text `#0D8199` |
| `#F9F9F9` | `#10A0BD` | 2.94 | `#0D7D94` |
| `#E1F3F7` | `#10A0BD` | 2.71 | `#0C778D` |
| `#FFFFFF` | `#68931D` | 3.63 | `#5C821A` |
| `#68931D` | `#FFFFFF` | 3.63 | text `#5C821A` |
| `#F1FFE6` | `#68931D` | 3.49 | `#5A7F19` |
| `#B3C88D` | `#68931D` | 2.00 | `#3D5611` |
| `#FFFFFF` | `#129ACB` | 3.23 | `#0F7FA8` |

Large headings need only 3:1, so white headings on blue and green pass. Text over photos and textures was not measured.
