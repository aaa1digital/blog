---
title: Slides Demo
slug: slides-demo
summary: A scratch post for exercising the {{< slides >}} shortcode. Draft only.
date: 2026-07-28T00:00:00+00:00
tags:
  - meta
draft: "true"
---

This is the preamble. A paragraph or two of ordinary post prose runs before the
deck, exactly as it would in a real post, so I can check that the carousel sits
in the flow rather than taking over the page.

The deck below deliberately covers the awkward cases: a title-only slide, a
slide carrying a code fence, a mermaid diagram, a slide with no notes at all,
and one slide long enough to overflow its 16:9 frame.

{{< slides >}}
# Main title

A subtitle line to check vertical rhythm on a sparse slide.

--- notes
Notes for the first slide. These render as the caption underneath, and they are
full markdown too — so *emphasis*, `code`, and [links](/about/) all work here.

--- slide
## First chapter

- Bullets should pick up the article's prose styling
- Without the carousel controls inheriting link underlines
- Which is the whole reason the button rows carry `not-prose`

--- notes
Notes for slide titled "First chapter".

--- slide
### A slide with code

```go
func main() {
	for i := range 3 {
		fmt.Println("slide", i)
	}
}
```

--- notes
Chroma highlighting runs inside slides because `RenderString` goes through the
same markdown pipeline as the rest of the page.

--- slide
### A slide with a diagram

```mermaid
graph LR
    A[Markdown] --> B[shortcode]
    B --> C[carousel]
    C --> D[caption]
```

--- notes
The codeblock render hook fires here too, so mermaid upgrades normally.

--- slide
### This slide has no notes

So no caption should render underneath it, and the item should still line up
with its neighbours.

--- slide
### A deliberately long slide

This slide exists to overflow the 16:9 frame. The frame keeps its aspect ratio
and the content scrolls inside it, while the ❮ and ❯ buttons stay pinned in
place rather than scrolling away with the text.

A horizontal rule, which should survive because only `--- slide` and
`--- notes` are treated as markers:

---

More text after the rule. And then some more, because the frame is wide and it
takes a fair amount of prose before a 16:9 box at this column width actually
starts to scroll.

One last paragraph to be sure the internal scrollbar appears and the buttons
have not moved.

--- notes
Check that the scroll is contained — the page itself should not scroll while
the pointer is inside the slide body.
{{< /slides >}}

And this is the content that comes after the deck. It should render as normal
prose, with the carousel above it behaving like any other block in the article.

Writing continues here as if nothing unusual happened.
