# Portfolio

Live at https://abdirahman320.github.io

Plain HTML, CSS and JavaScript. There is nothing to install or build: open `index.html` in a browser.

| Path | What it holds |
| --- | --- |
| `index.html` | All the text and sections |
| `css/theme.css` | Fonts and the dark and light colours |
| `css/style.css` | Layout, section by section |
| `css/projects.css` | Project cards |
| `js/theme.js` | Dark and light mode button |
| `js/navigation.js` | Menu, active link and progress bar |
| `js/experience.js` | Company tabs in Experience |
| `js/projects.js` | Light and tilt on the project cards |
| `js/view-code.js` | "View code" button on every section |
| `js/resume.js` | Full-screen resume viewer |
| `js/contact.js` | Email window and Mogadishu time |
| `js/animations.js` | Text animations and scroll reveal |
| `images/`, `fonts/`, `resume/` | Pictures, fonts and the resume PDF |

## Changing the resume

Replace both files in `resume/`: the PDF, and `resume-page.webp`, which is a picture of the same page.

## Adding a picture

Save it as WebP, about twice as wide as it is shown: 400 px for a phone screen, 900 px for a website. Write its real `width` and `height` in `index.html`, and don't add `loading="lazy"`, because that makes the pictures arrive late. Use `decoding="sync"`, like the other pictures.

`images/me.jpg` stays as a JPG because it is the preview when the link is shared.

## Credits

- Design and dark colours inspired by [Brittany Chiang](https://brittanychiang.com) ([v4](https://github.com/bchiang7/v4))
- Fonts: Hanken Grotesk and Roboto Mono, under the SIL Open Font License
