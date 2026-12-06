## Read this first

Hi, I'm Myra, a third-year BSIT student. This site is my PKS publication and blog: a place where my class notes live and can be browsed like a file system. Before you start clicking around, a heads-up. It is plain on purpose, and the content is thinner than I'd like. I'd rather explain why than pretend otherwise.

The short version: I ran out of time, I don't want to overstate what I know, and I think a small, honest foundation beats a flashy one. The longer version is below.

## Where the last two months went

For a bit more than two months, most of my time and energy went into our dako's Children's Worship Service anniversary. I can produce proof for any of this if needed.

**Design.** I was responsible for most of the design work:

- the shirt designs
- the venue design
- the photobooth photo strip frame
- the physical photobooth props (I literally bought a sewing machine to make them, and I can show pictures)

**Shirt logistics.** I also handled the shirt side of things, which meant:

- learning how to make pivot tables in Google Sheets
- spending days gathering information from scattered sources to build and maintain a "database" of shirt designs, sizes, and details for around 80 people (now that I'm actually counting)
- cross-checking that list against the existing master list; the master list was delayed, so I couldn't build the database off of it

**Quality assurance.** I spent some time testing the photobooth app that a friend built for the event.

**Event planning.** I scope-crept a little and made a planner for the other parts of the event too: the game booths, the AVP, the food, and the overall program flow. I noticed gaps and missing connections in the planning, and the information was scattered across separate groups, so I did my best to consolidate everything in one place.

**The day itself.** I won't go into it; too much happened. Even as I write this, I still have some photo strips left to process.

## Why the content is still thin

I don't want to misrepresent what I actually know. Honestly, most of this is new to me. I was never really a computer person growing up, unlike many of my peers who have been around this stuff for years.

Because of the event, I haven't had the time to dive deep into these topics yet. What's here are the notes I wrote during class. I'm reasonably confident that I have a grasp of what they cover and that I understand what's presented in them, but they haven't been expanded or polished the way I'd want. So the content is modest, and I'd rather it be modest and accurate than impressive and inflated.

## How this site was built

The website was written entirely with AI. That said, I wasn't blindly following a plan that Claude handed me; I was the one who gave it a detailed plan of attack. My plan covered:

- hosting on GitHub Pages
- a simple UI built from shadcn/ui components, with no animations that mean nothing
- a header with my name, section, and links to my GitHub and LinkedIn
- a README "file" that opens as a modal rather than being an actual `.md` file
- a notes section where I can drop in my Obsidian `.md` files and have them displayed automatically
- an OS-style file explorer: a permanent root folder, per-subject subfolders, and notes that open in a modal with no new tabs

The AI turned that into working code. I'm not claiming I could write this codebase from scratch today. The idea and structure were mine; the implementation was AI-assisted, and I think that should be stated plainly.

## Why it looks like this

On the shadcn components: I'm loosely trying to follow the spirit of Google's Material Design principles (clear hierarchy, consistent components, content first). I'm not claiming strict conformance; I'm aiming for the spirit.

It's also, half-jokingly, a tribute to the plain static HTML pages of the big names in tech. Paul Graham's site, Donald Knuth's page at Stanford, Richard Stallman's stallman.org, and Fabrice Bellard's bellard.org are all famously plain. I am obviously not comparing my notes to their work; only the aesthetic.

And in an era of over-cooked, vibe-coded UIs with animations and bells and whistles competing for your attention, isn't something plain and basic kind of refreshing? Please go easy on me; I'm doing my best.

Starting bare also means it's easy to build on. The meat is there; I just need to add seasoning, and more meat (my notes on the things I'm learning).

## What I want to add next

I have a lot planned. I'm a yapper, and that extends to the activities I submit for my other subjects. I especially like writing about what I learned while completing them. For my SIA subject, for example, I write at length about my code: why I made certain decisions, why the architecture is the way it is, and why the functions are named the way they are. One small example is learning that a single leading underscore in Python is a convention that marks an attribute as semi-private.

Those write-ups currently live inside the activity files, which I shouldn't publish since the materials come from my professors and I don't want to run into any legal trouble. So the plan is to:

- extract my own commentary and explanations from those activities
- reformat them into standalone, presentable write-ups and README files
- add them to this site alongside my notes

That takes time, which I didn't have this term.

I also want to go back and re-study my subjects from earlier years. I feel like there's a lot of meat there that I didn't get to savor because I was a beginner. I'm still a beginner, but my brain has developed a little since then.

So, future improvements: more notes, more write-ups, and (eventually) some seasoning.
