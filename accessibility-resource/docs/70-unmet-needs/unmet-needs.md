---
title: Unmet Needs and Future Possibilities
description: "Accessibility needs that today's tools do not meet well, from charts in research papers to indoor navigation, with what exists and how to help."
sidebar_position: 1
hide_title: true
level: intermediate
type: overview
status: published
content_status: current
audience:
  - researcher
  - developer
  - business
  - educator
disability_type:
  - visual
  - general

tags:
  - ai-accessibility
  - visual-impairment
  - innovation
topics:
  - unmet-needs
  - ai
  - accessibility
  - tool:ocr
  - tool:vision-ai
author:
  - Alexandra Arguello Saenz (https://github.com/alexarguello)
---

# Unmet Needs and Future Possibilities

Assistive technology has improved quickly, but some everyday needs still have no good answer. This page lists needs that people have raised with A11YHub. For each one it says what exists today, what is still missing, and how you could help.

It is written for developers, researchers, educators and funders who are looking for a problem worth solving. The list is a starting point, not a survey. If you live with one of these needs, or know of a tool that meets it, [tell us](../60-community-contributions/share-your-knowledge.md).

## Reading research papers and charts

Scientists and students who are blind or have low vision need to skim a paper, jump between sections, follow references, and understand its charts.

**What exists today**

- The W3C says that complex images, such as graphs and charts, need a text alternative in two parts: a short description that identifies the image, and a long description that gives its essential information. Authors have to write both.
- arXiv, a large repository of research papers, now offers many papers as HTML alongside the PDF. It describes HTML as much more accessible to screen readers and text-to-speech software. The HTML is marked experimental: arXiv says it will sometimes display errors, and that a small percentage of papers will not have an HTML version.

**What is still missing**

- Many charts in published papers have no long description and no link to the data behind them. A screen reader or text recognition (OCR) can read the words printed in a chart, such as its labels, but not the trend the chart shows.
- AI tools can describe a chart, but the description can be wrong, and a reader who cannot see the chart has no way to check it. For scientific work that is a serious limit.

**How you could help**

- If you publish research, write a long description for each chart and share the underlying data in an accessible format, such as a table.
- Build or test tools that turn a chart into a data table and a summary, and measure how often they are right.

## AI help with daily tasks

People ask for help with tasks such as cooking, choosing clothes that match, and organizing a room.

**What exists today**

- Be My AI, a feature of the Be My Eyes app, describes a photo you send and answers follow-up questions about it. Be My Eyes says it is available on iOS, Android and Windows, and that its current plan is to keep it free.

**What is still missing**

- Help you can rely on when safety is involved. Be My Eyes itself tells users not to use Be My AI for scanning medicines, reading dosages or other safety issues, and not to use it to process sensitive personal or financial information.
- Help that follows a whole task from start to finish, hands-free, instead of describing one photo at a time.

**How you could help**

- Test these tools on real household tasks with the people who would use them, and publish what works and what fails.

## Finding the way indoors

Hotels, offices, hospitals and stations are hard to navigate without sight.

**What exists today**

- An international standard, ITU-T Recommendation F.921, explains how to design audio-based navigation systems, indoors and outdoors, so that they work for people with vision impairment. It was approved in 2018 and is in force.

**What is still missing**

- A standard is a design guide, not a service. An indoor navigation system only helps in the buildings that have installed one.

**How you could help**

- If you manage a building or design wayfinding systems, use the standard and involve blind and low vision users in testing.

## Describing what happens in videos

Many training videos say "click here" or "go there" without saying where. A viewer who cannot see the screen is lost.

**What exists today**

- Audio description is a spoken description of the visual information in a video. WCAG 2.2 requires it for prerecorded video at Level AA (success criterion 1.2.5).
- The W3C explains that for some videos, such as training videos, speakers can describe the visual information as they go. Then no separate description is needed, and there is no added cost.

**What is still missing**

- Many videos are published without any description, and adding it to an existing video is separate work.

**How you could help**

- When you record a tutorial, say what you are doing: name the button, the menu and where it is on the screen.
- Build or test tools that draft descriptions for existing videos, with a person checking the result.

## Converting documents into accessible formats

Readers need books and documents in formats that work with their reading tools, such as EPUB.

**What exists today**

- WordToEPUB, a free tool from the DAISY Consortium, converts Microsoft Word documents to EPUB 3 on Windows.

**What is still missing**

- An equally simple route for documents that exist only as PDF, and for books whose copy protection (DRM) blocks assistive tools.

**How you could help**

- Publish in EPUB or HTML as well as PDF, starting from a well-structured source document.

## Peer support after a new disability

People who have recently acquired a disability often look for someone who has been through the same thing. Organizations of people with disabilities run peer groups, but they can be hard to find at the moment they are needed.

**How you could help**

- The [guides by type of disability](/docs/for-users/by-disability-type) list support organizations in the United States and in Europe. If you know a peer group that helped you, [share it](../60-community-contributions/share-your-knowledge.md).

## Training made with people with disabilities

People want training that teaches them to be productive with the tools they already have: the accessibility features of Windows, Word and Excel, and AI assistants such as Copilot, taught for a specific disability.

**What exists today**

- Microsoft Learn has a beginner course called "Accessibility fundamentals". Its modules cover accessibility principles and how to create accessible content, sites and AI experiences. They are about making things accessible, not about learning to use assistive features yourself.

**What is still missing**

- Step-by-step training written with people with visual, hearing and cognitive disabilities, in plain language, for the tasks they do at work.

**How you could help**

- Write a tutorial for one task with one tool, test it with someone who uses that tool, and [contribute it](../60-community-contributions/getting-started.md).

## Add to this list

Is a need missing here? [Share it in your own words](../60-community-contributions/share-your-knowledge.md), or [open an issue on GitHub](https://github.com/alexarguello/accessibility-hub/issues/new/choose).

## Sources

- [Complex Images](https://www.w3.org/WAI/tutorials/images/complex/), W3C Web Accessibility Initiative
- [HTML as an accessible format for papers](https://info.arxiv.org/about/accessible_HTML.html), arXiv
- [Using Be My AI](https://support.bemyeyes.com/hc/en-us/articles/18133134809105-Using-Be-My-AI), Be My Eyes
- [Recommendation ITU-T F.921: Audio-based indoor and outdoor network navigation system for persons with vision impairment](https://www.itu.int/rec/T-REC-F.921-201808-I/en), International Telecommunication Union
- [Description of Visual Information](https://www.w3.org/WAI/media/av/description/), W3C Web Accessibility Initiative
- [Understanding Success Criterion 1.2.5: Audio Description (Prerecorded)](https://www.w3.org/WAI/WCAG22/Understanding/audio-description-prerecorded), W3C
- [Getting started with WordToEPUB](https://daisy.org/info-help/guidance-training/content-creation/getting-started-with-wordtoepub), DAISY Consortium
- [Accessibility fundamentals](https://learn.microsoft.com/training/paths/accessibility-fundamental/), Microsoft Learn

*Last reviewed: December 2026.*
