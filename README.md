# SwissCHI website prototype: YouTube features

This is a prototype for the board of the Swiss ACM SIGCHI chapter. It shows what the chapter's website could look like if it presented videos of papers by Swiss HCI groups. It is not the official site, which is [swisschi.acm.org](https://swisschi.acm.org/).

**Look at it here:** <https://chatchavan.github.io/swisschi-site-prototype-youtube-features/>

## What to try

1. **Home page.** The first thing on the page is a video of a paper, picked at random on each visit. Press "Show another paper" to see the next one.
2. **[Videos page](https://chatchavan.github.io/swisschi-site-prototype-youtube-features/videos/).** Five videos, in a different order on each visit. Press play on one of them.
3. **"Submit your video"** at the bottom of the Videos page. It opens a form on GitHub where authors enter the YouTube address and the details of their paper.

The other pages (Chapter, Groups, News & Events, Mailing lists, Resources, Privacy Policy) hold the text of the current site, so that you can judge the videos in a complete website.

## How the features work

**The videos.** Each video belongs to a paper published in 2024 or 2025 with at least one author at a Swiss institution. All five are on the official [ACM SIGCHI channel](https://www.youtube.com/@sigchi/). The institutions are ETH Zurich, EPFL, Bern University of Applied Sciences, FHNW, University of Basel and University of St.Gallen. "Random" applies to the order; the five papers were chosen by hand to mix topics and institutions.

**Privacy.** The site does not contact YouTube until a visitor presses play. Until then the visitor sees a poster drawn for this site. Every video also has a plain link to YouTube.

**Submissions.** The form creates a public "issue", an entry in a list on GitHub. A board member reads it, checks the video and adds it to the site. Submissions do not appear on the site by themselves. Authors need a free GitHub account.

**Adding a video.** All videos are in one file, [`_data/videos.yml`](_data/videos.yml). You can edit it in the browser on GitHub: copy an entry, change the values and save. The form asks for the same details as the file. The site updates itself after a few minutes.

## Questions for the board

- Should the videos be at the top of the home page, or only on their own page?
- Is a GitHub account an acceptable requirement for authors?
- Who checks the submissions, and how often?
- Should videos disappear from the page once the paper is older than 3 years? At the moment someone has to remove them by hand.

## Differences from the current site's text

- The online workshop of 16 December 2026 is shown as a past event, without its registration link.
- Two news photos are missing because no usable copy exists (CHI 2025 in Yokohama, Winter Meeting 2025 in Lugano).
- Long lists of papers in the news are folded and open on a click.
- Broken links, wrong email links and two misspelled names on the board list were corrected. The Ubiquitous Computing Research Group is listed under Università della Svizzera italiana, where its description places it.
- Headings without any text under them were left out of the Privacy Policy. A section about the videos was added.

The typeface is Archivo, under the SIL Open Font License.
