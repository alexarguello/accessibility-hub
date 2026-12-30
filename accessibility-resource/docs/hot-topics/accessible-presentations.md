---
title: Accessible Presentations
sidebar_position: 1
hide_title: true
description: "How developers can make slides, code samples, live demos and the talk itself work for people who cannot see, hear or follow the screen."
level: beginner
type: guide
status: published
content_status: current
audience:
  - developer
  - designer
  - educator
disability_type:
  - general

tags:
  - presentations
  - slides
  - captions
  - wcag
topics:
  - presentations
  - captions
  - color-contrast
  - wcag
  - tool:PowerPoint
  - tool:Google Slides
  - tool:Keynote
author:
  - Alexandra Arguello Saenz (https://github.com/alexarguello)
---

# Accessible Presentations

A presentation is accessible when everyone in the audience gets the same information, whether or
not they can see the screen, hear the speaker, or keep up with a fast demo. That covers three
things: **the slides**, **the way you present**, and **the files you share afterwards**.

This guide is written for developers giving team demos, tech talks and conference sessions. Every
recommendation comes from a source listed at the end, and each source was opened and checked in
December 2026.

## Who you are presenting to

The W3C Web Accessibility Initiative asks speakers to assume that some people in any audience
cannot see, hear, move, speak or understand information well. In practice that includes:

- someone at the back of the room, or on a phone, who cannot read small text
- someone who is blind and hears only what you say out loud
- someone who is deaf or hard of hearing and depends on captions or a sign language interpreter
- someone who is colorblind and cannot tell your red line from your green one
- someone who needs more time, or is listening in a second language
- someone who will only ever get the recording or the slide file

## The short checklist

| Do this | Why |
|---|---|
| Make text at least 18 pt, and 24 pt where you can | People at the back and on small screens can read it |
| Keep text contrast at 4.5:1 or better | Projectors wash colors out |
| Never use color as the only signal | Colorblind people and grayscale printouts lose it |
| Give every slide a unique title | Screen reader users move through slides by title |
| Add alt text to every meaningful image, chart and diagram | It is the only version a blind reader gets |
| Put code on slides as real text, not a screenshot | Text can be enlarged, read aloud and copied |
| Avoid flashing, and keep animation minimal | Flashing content can trigger seizures |
| Turn on captions, and caption any video you play | Deaf and hard of hearing people follow the talk |
| Say out loud what is on the screen | Not everyone can see it |
| Use a microphone and repeat audience questions | Captioners, remote attendees and hearing aid users need the audio |
| Share the slides before the talk, in an accessible format | People can follow on their own device with their own settings |

## Build the slides

### Text size and fonts

The sources agree on the direction and differ a little on the number:

| Source | Minimum text size |
|---|---|
| Microsoft (PowerPoint guidance) | 18 pt or larger |
| Welsh Government | 18 pt |
| Deque (axe-con speaker guidance) | 18 pt minimum, 20 to 24 pt preferred |
| New York City Mayor's Office for People with Disabilities | 24 pt, with 18 pt acceptable for small amounts of text in video calls |

A safe rule: **never below 18 pt, aim for 24 pt.** This applies to chart labels, axis text,
footnotes and URLs too, not only to the main bullet points.

Use a plain sans serif font. Avoid condensed, light, script and all-capitals text. Limit the amount
of text per slide and move the detail into speaker notes or a handout.

### Contrast and color

- WCAG 2.2 asks for a contrast ratio of at least **4.5:1** for text, and **3:1** for large text
  (18 pt, or 14 pt bold). Treat 4.5:1 as the floor for everything, because a projector in a bright
  room shows less contrast than your monitor. New York City's guide aims for 7:1.
- Use dark text on a light background in a lit room, and light text on a dark background in a
  darkened room. A pure white slide can be painfully bright in the dark, so off-white is kinder.
- Do not rely on color alone. Add labels, patterns or icons to charts, and write "the dashed line"
  instead of "the red line".
- Check the deck in grayscale. In PowerPoint, use **View > Grayscale**.

### Slide structure

- Give **every slide a unique title**. If the design has no room for one, PowerPoint lets you keep a
  hidden title that screen readers still announce.
- Use the built-in slide layouts. They keep the reading order the same for screen reader users and
  sighted users. Free-floating text boxes may be read in a different order from the one you see.
- Check the reading order. In PowerPoint, open the **Reading Order** pane and compare it with the slide.
- Avoid tables where a list will do. When you need a table, keep it simple, with a header row and no
  merged or split cells.
- Write link text that names the destination. Avoid "click here".

### Images, charts and diagrams

- Add alt text that gives the content and the purpose of the visual, in a sentence or two. Do not
  start with "image of".
- PowerPoint and Google Slides can generate alt text automatically. Always read it and correct it.
- For a complex chart or architecture diagram, alt text is not enough. Put the key numbers or the
  flow in text on the slide, in the speaker notes, or in a linked table.
- Do not put important text inside an image. Screen readers cannot read it and it blurs when
  enlarged.

### Motion, video and sound

- Do not use anything that flashes more than three times in one second. This is a WCAG requirement
  because flashing can cause seizures.
- Use animation only when it helps explain something. Keep GIFs and looping animation short and
  pausable.
- Caption every video that has speech. Describe what happens on screen if the video's own sound
  does not explain it.
- Compressing media in PowerPoint can drop caption tracks. Microsoft's guidance says to use **Save
  Media as** when you need to keep them.

## Code, terminals and live demos

This is where developer talks most often fail.

- **Paste code as text**, not as a screenshot. Text scales cleanly, can be read by a screen reader
  when you share the deck, and can be copied.
- **Make code as large as the rest of the slide.** Deque's speaker guidance gives 18 pt as the bare
  minimum for code and 24 pt as the goal. If the code does not fit at that size, show less code.
- **Check the syntax theme for contrast.** Many themes use pale gray comments and low-contrast
  colors that vanish on a projector. The same 4.5:1 rule applies to every token.
- **Do not point with color alone.** "The line highlighted in yellow" does not help everyone. Say
  the line number or the function name as well.
- **Enlarge your editor, terminal and browser before a live demo.** A font size that is right at
  your desk is too small for the back row. Switch off notifications.
- **Narrate the demo.** Say what you type, what you click and what appears: "I run the tests, and
  two of the twelve fail with a timeout." Phrases such as "as you can see" or "this thing here" give
  nothing to someone who cannot see the screen.
- **Slow down.** Leave a pause after each step so people, captioners and interpreters can catch up.

### Slides written in HTML

Many developers build decks in HTML or Markdown. The W3C asks that HTML material given to
participants meet WCAG at Level AA, the same standard as any web page:

- one real heading per slide, real lists, real `<table>` markup, `alt` on images
- every slide reachable with the keyboard, with a visible focus indicator
- text that reflows and enlarges when the browser is zoomed
- a `<details>` element with a text or table version next to a complex figure

The W3C's own slide tool, **b6+**, is one documented example. It announces each slide to screen
readers through a live region and is fully operable with the keyboard.

We have not confirmed accessibility claims for other slide frameworks. Whatever you use, test your
deck the way you would test a web page: keyboard only, then with a screen reader. See
[Test What Scanners Miss](../20-for-developers/test-what-scanners-miss.md) for step-by-step scripts.

## Tool by tool

### Microsoft PowerPoint

- Run **Review > Check Accessibility** before you present or share. It lists the
  problems it finds, such as low contrast, and it also runs in the background while you work.
- Live captions: **Slide Show > Subtitle Settings**, or press **J** during the show. This needs a
  Microsoft 365 subscription and an internet connection for the whole talk. Microsoft lists 23
  spoken languages and more than 60 subtitle languages, so you can speak in one language and show
  subtitles in another.
- Your speech is sent to a Microsoft cloud service to produce the captions. Check that this is
  allowed before a confidential presentation.

### Google Slides

- Alt text: select the image, then **Image options > Alt text**, or press **Ctrl + Alt + Y**
  (**⌘ + Option + Y** on Mac).
- Live captions: start presenting, then press **Ctrl + Shift + C** on Windows or ChromeOS, or
  **⌘ + Shift + C** on Mac. Captions work in Chrome, Edge and Safari and need a microphone and an
  internet connection.
- Google states that these captions have no punctuation, are not stored, and may not be accurate.
  Google's help page does not list the supported caption languages, so test your language before
  the talk.
- Google Slides has no built-in checker comparable to PowerPoint's that we could confirm. Use an
  add-on such as Grackle Slides, or review titles, alt text and contrast by hand. See
  [Check your presentation with a tool](#check-your-presentation-with-a-tool).

### Apple Keynote

- Apple's guidance covers Pages, Numbers and Keynote together: add a description to every image,
  video and drawing, keep text in text boxes and not inside images, use header
  rows in tables, and do not rely on color alone.
- Apple's guidance does not mention a built-in accessibility checker for Keynote. Review the deck
  by hand.

## Give the talk

- **Describe what is on the screen.** Read out the key text, explain charts and images, and report
  what happens in the room: "about half of you raised a hand."
- **Use the microphone, always.** Do not ask "can everyone hear me?", because the people who cannot
  are the least likely to say so.
- **Repeat questions** from the audience or the chat into the microphone before you answer.
- **Speak clearly and not too fast.** Explain acronyms and avoid idioms. This helps captioners,
  interpreters and everyone listening in a second language.
- **Stay visible.** Face the audience or the camera in good light. Some people lip-read.
- **Say your name** when several people present, so people who cannot see know who is speaking.
- **Warn before** content that may be upsetting, and tell the organizer about it in advance.
- **Keep to time and keep the breaks.** Some people need them for medical reasons.

Automatic captions are far better than no captions, but they make mistakes with names, code and
technical terms. For a public event, ask the organizer for a human captioner and, where the
audience needs it, sign language interpreters in the local sign language. Send both your slides and
a list of unusual terms in advance.

## Share the slides

- **Share before the talk**, not after. People can then follow on their own device with their own
  zoom, colors or screen reader. In a remote session, content shown through screen
  sharing is often not readable by a screen reader.
- Put a short link to the slides on the first slide and say it out loud.
- Share an editable or web format (the original file, HTML or a Google Slides link), not only a
  PDF. The UK government's guidance recommends HTML first, because PDFs often work poorly with
  screen readers.
- If you must share a PDF, run the accessibility checker first and export a tagged PDF.
- Include your speaker notes or a short write-up, so the slides make sense without you.
- If the session is recorded, make sure the recording is published with accurate captions.

## Check your presentation with a tool

A checker finds the mechanical problems quickly: missing alt text, missing slide titles, low
contrast. No checker can tell you whether your alt text is any good, whether color is the only
signal, or whether you described the demo out loud. Use a tool first, then do the
[five-minute check](#a-five-minute-check-before-you-present) yourself.

### Built in, or from the tool maker

| Your slides are in | Checker | Cost | What to know |
|---|---|---|---|
| PowerPoint | Accessibility Checker (**Review > Check Accessibility**) | Included | The most complete option. Checks alt text, slide titles, table headers, contrast, captions on inserted media and reading order. Microsoft states it cannot detect meaning carried by color alone. |
| Google Slides | Grackle Slides add-on, by GrackleDocs | Free, with paid features | Google Slides has no built-in checker that we could confirm. Grackle checks contrast, reading order and more. Recent reviews on the Google Workspace Marketplace report slowness. |
| Keynote | None that we could confirm | Not applicable | Export to PowerPoint and check the copy, or review by hand. |
| HTML slides | axe or WAVE, the same [tools used for web pages](./accessibility-testing.md) | Free | WAVE runs in Chrome, Firefox and Edge and works on local files. Check several slides, not only the first. |
| PDF you plan to share | PAC, by axes4 | Free | Checks PDF/UA and WCAG requirements. Listed by the PDF Association as a Windows application. |
| PDF you plan to share | veraPDF | Free, open source | Validates PDF/UA parts 1 and 2 from a command line or a desktop window. Maintained by the Open Preservation Foundation and the PDF Association, first funded by the European Commission. |
| PDF you plan to share | Adobe Acrobat Pro accessibility check | Paid | See Adobe's guide in the sources. |

### Open source checkers for PowerPoint files

These projects read a `.pptx` file directly, so they need no copy of PowerPoint. That makes them
useful for developers who want to check decks from a script or in a build pipeline.

| Project | How it runs | What it checks | License |
|---|---|---|---|
| [office-accessibility-checker](https://github.com/rlorenzo/office-accessibility-checker) | Command line (PowerShell) on Windows, macOS and Linux. Exits with an error code, so it can fail a build. | Missing alt text, missing or duplicate slide titles, table headers, merged cells, low contrast, vague link text, protected files. Also checks Word and Excel. | MIT |
| [Slide X-ray](https://github.com/NL-Hackerton/slide-xray) | In the browser, with no upload: the file stays on your computer. Also has a command line. | Contrast against the real slide background, hidden text, missing titles, reading order, missing alt text, table headers, duplicate titles. Can write a fixed copy. | MIT |

#### What happened when we tried them

On 30 December 2026 we ran both tools on a small four-slide test deck we made ourselves, with
eight planted problems. This is one small test, not a full evaluation.

| Planted problem | office-accessibility-checker | Slide X-ray |
|---|---|---|
| Slide with no title (two slides) | Found | Found |
| Picture with no alt text | Found | Found |
| Picture whose alt text is only a file name | Missed | Found |
| Low contrast text (1.67:1) | Found | Found |
| Table with no header row | Found | Found |
| Two slides with the same title | Found | Found |
| Link text that says "click here" | Found | Missed |
| Heading that is read after the body text | Missed | Reported as a missing title, not as a reading order problem |

What else we saw:

- **office-accessibility-checker** also reported four ordinary text boxes as "missing alt text".
  Text boxes do not need alt text, so expect some false alarms. It returned an error code when it
  found errors, which is what a build pipeline needs.
- **Slide X-ray** raised no false alarms on this deck. Its fix mode repaired four of the six
  problems it found and left the two that need a person: writing alt text and renaming a
  duplicate title.

Read this before you rely on them:

- Both are new projects from 2026 with a single author each. Slide X-ray was written at a
  hackathon. Neither has a long track record.
- office-accessibility-checker states that its contrast check is best-effort and skips theme
  colors. Slide X-ray states that it does not check text on pictures, SmartArt or charts.
- Neither replaces the other. Treat their results as a first pass, and run PowerPoint's own
  checker before an important talk.
- Questions and bug reports go to each project's Issues page on GitHub.

## A five-minute check before you present

1. Run the accessibility checker, if your tool has one.
2. Stand at the far side of the room, or shrink the window to phone size. Can you read every slide?
3. Switch to grayscale. Does every chart still make sense?
4. Press Tab through one slide, or listen to it with a screen reader. Is the order right?
5. Start the captions and say three technical terms from your talk. Are they recognized?
6. Check that the link to your slides works for someone outside your organization.

## Sources

International

- [W3C WAI: Making Events Accessible. Checklist for meetings, conferences, training, and presentations](https://www.w3.org/WAI/teach-advocate/accessible-presentations/)
- [W3C: Understanding WCAG 2.2, Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [W3C: Understanding WCAG 2.2, Three Flashes or Below Threshold](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)
- [W3C: b6+ slide framework](https://www.w3.org/Talks/Tools/b6plus/)

Europe and the United Kingdom

- [European Disability Forum: toolkit for accessible online and face-to-face meetings (PDF, 2021)](https://www.edf-feph.org/content/uploads/2021/09/4.2-Toolkit-Accessible-online-and-face-to-face-Meetings.pdf)
- [GOV.UK: Publishing accessible documents](https://www.gov.uk/guidance/publishing-accessible-documents)
- [Welsh Government: How to create accessible PowerPoint presentations](https://gov.wales/how-create-accessible-powerpoint-presentations)

United States

- [NYC Mayor's Office for People with Disabilities: Accessible Slidedecks Guide](https://www.nyc.gov/site/mopd/publications/guides/accessible-slidedecks-guide.page)

Tool makers

- [Microsoft: Make your PowerPoint presentations accessible to people with disabilities](https://support.microsoft.com/en-us/office/make-your-powerpoint-presentations-accessible-to-people-with-disabilities-6f7772b2-2f33-4bd2-8ca7-dae3b2b3ef25)
- [Microsoft: Present with real-time, automatic captions or subtitles in PowerPoint](https://support.microsoft.com/office/present-with-real-time-automatic-captions-or-subtitles-in-powerpoint-68d20e49-aec3-456a-939d-34a79e8ddd5f)
- [Google: Make your document, presentation, sheets and videos more accessible](https://support.google.com/docs/answer/6199477?hl=en)
- [Google: Present slides with captions](https://support.google.com/docs/answer/9109474?hl=en-GB)
- [Apple: Create accessible documents, spreadsheets, or presentations with Pages, Numbers, or Keynote](https://support.apple.com/en-us/102031)

Checkers

- [Microsoft: Rules for the Accessibility Checker](https://support.microsoft.com/en-gb/accessibility/office-accessibility/rules-for-the-accessibility-checker)
- [WebAIM: Evaluating and fixing Word and PowerPoint accessibility](https://webaim.org/resources/evaloffice/)
- [Grackle Slides on the Google Workspace Marketplace](https://workspace.google.com/marketplace/app/grackleslides/273764076887)
- [WAVE browser extensions](https://wave.webaim.org/extension/)
- [PAC, the PDF Accessibility Checker](https://pac.pdf-accessibility.org/en)
- [veraPDF](https://verapdf.org/home/)
- [Adobe: Create and verify PDF accessibility (Acrobat Pro)](https://helpx.adobe.com/acrobat/current/create-verify-pdf-accessibility.html)
- [office-accessibility-checker on GitHub](https://github.com/rlorenzo/office-accessibility-checker)
- [Slide X-ray on GitHub](https://github.com/NL-Hackerton/slide-xray)

Practitioner articles

- [Deque: Accessible Speaking Best Practices (Laura Nandakumar, 2024)](https://www.deque.com/blog/accessible-speaking-best-practices/)
- [Smashing Magazine: Inclusive Design for Accessible Presentations (Allison Ravenhall, 2018)](https://www.smashingmagazine.com/2018/11/inclusive-design-accessible-presentations)

## Related pages on A11YHub

- [Accessible Web Development Checklist](../20-for-developers/accessible-web-dev-checklist.md)
- [Accessibility Testing](./accessibility-testing.md)
- [Hearing: captions and alerts](/docs/for-users/by-disability-type/hearing#captions-and-alerts-on-your-phone-or-computer)

*Last reviewed: December 2026.*
