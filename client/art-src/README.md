# Source artwork

| File | Source | Licence | Notes |
| --- | --- | --- | --- |
| `lady-justice-flag-original.png` | Supplied by the client in chat, 17 Dec 2026 (736 × 552 px). Appears to be a stock photograph; the edges show edited-out marks | **Unconfirmed: the client must show a licence for commercial use** | Used in the hero. `scripts/hero-photo.mjs` crops the patched edges and **removes the Indian national flag** behind the statue (the flag must not be used for a profession under the Emblems and Names (Prevention of Improper Use) Act, 1950), then converts it to monochrome. |
| `supreme-court-of-india.jpg` | [Wikimedia Commons: File:Supreme_Court_of_India.jpg](https://commons.wikimedia.org/wiki/File:Supreme_Court_of_India.jpg), photographer **Subhashish Panigrahi**, downloaded 17 Dec 2026 (1920 px rendition) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Used on the staff sign-in screen. `scripts/login-photo.mjs` resizes, desaturates and darkens it; the adapted image (`public/images/supreme-court.*`) is shared under the same licence, and the credit is shown on the page. It is a photograph of the building only; no court emblem or logo is used. |

Generated files in `public/images/` are derived from these sources. Re-run the matching script after changing them.
