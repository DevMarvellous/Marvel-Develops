import type { NonCarouselItem } from '@/lib/non-carousel-types'

/**
 * SUBSTACK EXPANSION PACK (+44 pieces = 100 total Substack items)
 * 8 complete Full Articles + 36 ready-to-paste Notes.
 * Voice: plain, human, specific, a little funny. Zero jargon, zero robot openers.
 */

function hook(body: string): string {
  const first = body.split('\n').find((l) => l.trim().length > 0) || body
  return first.length > 110 ? `${first.slice(0, 107).trimEnd()}...` : first
}

function note(id: string, pillar: string, title: string, body: string): NonCarouselItem {
  return {
    id,
    platform: 'substack-personal',
    formatLabel: 'Substack Note',
    pillar,
    title,
    hookPreview: hook(body),
    body,
    postingNote: 'Paste directly into Substack Notes. No editing needed. No link needed.',
  }
}

function article(
  id: string,
  pillar: string,
  title: string,
  subtitle: string,
  coverImageIdea: string,
  body: string
): NonCarouselItem {
  return {
    id,
    platform: 'substack-personal',
    formatLabel: 'Full Article',
    pillar,
    title,
    subtitle,
    coverImageIdea,
    hookPreview: hook(body),
    body,
    postingNote:
      'Ready to paste into a Substack post. Add the cover photo, publish once or twice a week, and reply to every comment in the first hour.',
  }
}

export const substackExtraArticles: NonCarouselItem[] = [
  article(
    'sub-x-a01',
    'Branding & Business',
    'Nobody Remembers Your Logo. They Remember How You Made Them Feel.',
    'Why small businesses spend months on a logo and zero minutes on the thing customers actually remember.',
    'Warm photo of a hand-written thank-you note beside a cup of coffee (Unsplash: "handwritten note coffee").',
    `Ask a business owner what they are working on and there is a good chance the answer is "my logo."

Colors, fonts, three rounds of revisions with a designer, a vote in the family WhatsApp group. Weeks go by.

Now ask a customer what they remember about a business they love. They almost never say the logo. They say things like "they replied fast," "the packaging felt like a gift," or "the owner remembered my name."

That is branding. A logo is just the signature at the bottom of it.

Here is how I think about it. Your brand is the feeling a stranger has after dealing with you once. Everything creates that feeling: how long you take to reply, how clear your prices are, whether your website opens quickly on a phone, whether your invoice looks like it came from a real company.

So before you spend another week on colors, check these five things:

1. How fast do you reply to a first message? Under an hour feels premium. Under a day feels fine. Longer feels like you do not need the money.
2. Can a stranger understand what you sell in five seconds on your homepage?
3. Do your prices, timelines, and next steps sit in plain view?
4. Does your follow-up feel like a person wrote it, or like an automated mess?
5. After the sale, do you check in once to make sure they are happy?

None of this needs a designer. All of it shapes how people talk about you when you are not in the room.

Keep the logo clean and simple. Then spend your energy on the feeling. That is the part people pass along to their friends.`
  ),
  article(
    'sub-x-a02',
    'Life & Focus',
    'The Two-Hour Rule That Quietly Fixed My Days',
    'A small boundary around the first two hours of the day, and why it matters more than any productivity app.',
    'Sunrise light on an empty desk with a notebook and a phone placed face down (Unsplash: "morning desk notebook").',
    `For a long time I thought I had a discipline problem.

I would plan to do the hard thing first, open my phone "for one second," and surface forty minutes later knowing who got engaged, who got promoted, and what some stranger thinks about AI taking over the world. Meanwhile the one task that actually pays my bills was still untouched.

The problem was not discipline. The problem was that my brain was being handed other people's emotions before it had a chance to start on its own work.

So I tried one rule: no feeds, no news, no group chats for the first two hours after waking up. Just water, a short walk or some stretching, and then the most important task of the day.

Some honest notes after trying it:

1. The first three days felt weird. I kept reaching for my phone like a reflex. That reflex is the real problem, not the phone.
2. By day five, the quiet felt good. Thoughts finished themselves instead of getting interrupted halfway.
3. I get more real work done before 11 AM than I used to get done by 5 PM. That is not a productivity hack. It is just not wasting my best energy on noise.
4. Nothing bad happened. Nobody important needed me in those two hours. If something is truly urgent, people call.

I still break the rule some mornings. I am not a monk. But on the days I keep it, the whole day feels like it belongs to me.

If you try only one thing from this post, try this: protect the first two hours. Let the world wait. It has always been fine with that.`
  ),
  article(
    'sub-x-a03',
    'AI & Everyday Tech',
    'How to Use ChatGPT Without Sounding Like ChatGPT',
    'Five habits that keep your writing sounding like a real person, even when AI helps you draft.',
    'Close-up of a pencil editing a printed page with red marks (Unsplash: "editing paper pencil").',
    `You can usually tell within one sentence.

"In today's fast-paced world..." "It is important to note that..." "Whether you are a beginner or an expert..." The rhythm is smooth, polite, and completely forgettable.

I use AI almost every day, so I am not here to tell you to avoid it. I just do not let it speak for me. Here is the routine that keeps my writing sounding like me.

1. Start with your own mess. Before opening any AI tool, write three ugly sentences about what you actually want to say. Even bad ones. This gives the tool something real to work with instead of inventing a generic opinion for you.
2. Give it a job, not a blank check. "Fix grammar in this paragraph without changing my words" works far better than "write me a post about marketing."
3. Delete the first sentence. AI almost always opens with a throat-clearing line that says nothing. Cut it and start where the point starts.
4. Replace three words with words you actually say. If you would never say "leverage" or "seamless" to a friend, do not write them.
5. Add one real detail. A name, a number, a place, a small embarrassing moment. One true detail makes a whole paragraph feel alive.

Then read it out loud. If you stumble, or if it sounds like a brochure, rewrite that line.

AI is a very fast assistant with no life experience. You have the life experience. The best results come when you bring the stories and let the tool handle the cleanup.

Use it to think faster. Do not let it think for you.`
  ),
  article(
    'sub-x-a04',
    'Builder Reality',
    'What Clients Mean When They Say "Just a Small Change"',
    'A friendly translation guide for anyone who has ever sent or received that sentence.',
    'Photo of sticky notes on a laptop screen with arrows between them (Unsplash: "sticky notes laptop").',
    `If you have ever worked on a website, an app, or any project with another human, you have heard this sentence:

"Can we just make one small change?"

I want to be fair to everyone here, because I have been on both sides of it. The person asking honestly believes it is small. From where they sit, it is one button or one line of text.

But "small" depends on where you stand. Here is a translation guide.

"Can you move this button to the top?" means: the screen was designed with a certain flow, so moving it might change how everything below it looks on phones, tablets, and laptops.

"Can we add a quick login?" means: we now need to decide who can log in, what they can see, how they reset a forgotten password, and what happens when somebody enters the wrong email at midnight.

"Can the app just send a notification?" means: to whom, when, with what wording, and what should happen if the message fails to deliver?

None of these are impossible. They are just bigger than they look from the outside.

So what actually helps? Three habits make this smoother for everybody:

1. Describe the goal, not the fix. Instead of "add a button," say "I want customers to book without calling me." Then the builder can suggest the best way.
2. Group your changes. Ten small requests in one list are much easier to handle than ten separate messages over ten days.
3. Ask "what does this affect?" It is the cheapest question in any project and it saves a lot of surprises.

Good work is rarely about the size of the change. It is about both people understanding what the change touches. A little patience on each side makes the whole thing lighter.`
  ),
  article(
    'sub-x-a05',
    'Money & Clients',
    'Why Cheap Clients Are Usually the Most Expensive Ones',
    'The hidden math of discounted work, and how to price in a way that attracts people you actually enjoy working with.',
    'Calculator and a notepad with simple numbers on a clean desk (Unsplash: "calculator notebook desk").',
    `Early in any freelance or service business, the temptation is the same: lower the price so someone says yes.

It feels smart. Something is better than nothing, right?

Sometimes yes. But many people notice the same pattern after a while: the cheapest clients tend to be the most demanding ones. They message late at night. They ask for "just one more revision" six times. They question every line of the invoice.

This is not because cheap clients are bad people. It is because of how the math works for them.

When a project costs very little, the client has less room for mistakes in their budget. Every change feels like a big deal. Every delay feels risky. So they hold on tighter, and they watch closer.

Now do the math on your side. Say a discounted project pays you 100 and takes 40 hours with all the extra back-and-forth. Your real rate is 2.50 per hour. Now compare it with a project that pays 400, takes 25 focused hours, and comes with a client who trusts you. That is 16 per hour, and a much calmer week.

So here are three practical ways to price better without being arrogant:

1. Sell the result, not the hours. "A site that books appointments for you" is worth more than "five pages."
2. Show clear packages. When people see two or three options, they pick one instead of haggling.
3. Define what is included. A short list of what the price covers prevents most arguments before they begin.

Does this mean you should never discount? No. Helping a friend or a good cause for free or cheap can be a great decision. Just make it a choice, not a panic.

Price in a way that lets you do your best work. The right clients will be glad to pay for that.`
  ),
  article(
    'sub-x-a06',
    'AI & Everyday Tech',
    'Your Phone Is Not Spying on You. Your Habits Are Just Predictable.',
    'A calm look at why ads seem to read our minds, and what you can do if it bothers you.',
    'Hand holding a phone showing a blurred shopping feed, soft background (Unsplash: "phone shopping scroll").',
    `You mention a pair of running shoes at lunch. That evening, your feed shows running shoes.

It feels like your phone was listening. This is one of the most common worries about technology, so let me explain it in plain English.

For most people, the microphone is not the main thing. The real reason is much more ordinary, and honestly more impressive.

Advertisers do not need to hear you. They already know a lot about you from simple signals: what you search, what you click, which pages you stay on, where you are, and what people like you tend to buy. You also talk to friends who search for the same things, and platforms connect those dots.

Add one more thing: coincidence. You see thousands of ads a week. When one matches a recent thought, your brain remembers the hit and forgets the thousand misses.

That does not mean your data is harmless. It means the system is built on your habits, which are quite predictable. If you want to take back some control, here are four simple steps:

1. Check app permissions. Go to your phone settings and see which apps can use your microphone, location, and camera. Turn off anything that does not need them.
2. Reset your advertising ID. Both iPhone and Android let you reset or limit ad tracking in settings.
3. Use a separate browser for shopping. Keeping it apart from your main one reduces how much follows you around.
4. Be picky about free apps. If something is free, ask how it makes money.

The goal is not to be scared of your phone. It is to understand it. Once you know how the trick works, it stops feeling like magic and starts feeling like something you can manage.`
  ),
  article(
    'sub-x-a07',
    'Life & Focus',
    'Being Young and Building Something: What Nobody Warns You About',
    'The honest, slightly funny truth about starting early, being underestimated, and learning in public.',
    'Young person working on a laptop in a quiet cafe, natural light (Unsplash: "young entrepreneur cafe").',
    `Nobody sat me down and told me the real parts of building something while young. So here they are, in the order I wish I had heard them.

1. People will guess your skill from your age. Sometimes they guess low. It stings the first few times, then it becomes a small advantage. When expectations start low and your work shows up clean and on time, trust grows fast.

2. Your biggest enemy is comparison. Someone your age will always look further ahead online. They post wins. They do not post the three months of quiet before it, or the nights they wanted to quit. Compare your progress to your own last month, not to a stranger's highlight reel.

3. Learning in public is awkward and worth it. Posting while you are still figuring things out feels risky. But people connect with honest effort more than with polished perfection. Some of the best opportunities come from people who quietly watched you improve.

4. You will make mistakes with money, time, and trust. Everyone does. The goal is to make them small, learn them fast, and never hide them.

5. Rest is part of the work. Skipping sleep for months to "grind" does not make you serious. It makes you tired and a little less smart.

6. Find two or three people a bit ahead of you and ask them real questions. Most people are happy to help someone who is clearly trying.

If you are young and building something right now, you are not behind. You are early. Keep showing up, keep your word, and let your work speak louder than your age.`
  ),
  article(
    'sub-x-a08',
    'Branding & Business',
    'Write Like You Talk: A Simple Test for Any Website or Post',
    'A two-minute habit that makes your writing clearer, warmer, and easier to trust.',
    'Close-up of a person reading text aloud into a notes app on a phone (Unsplash: "voice notes phone").',
    `Here is a test that takes two minutes and works on almost any piece of writing.

Read it out loud, to a real person or to an empty room.

Somewhere in the first three sentences, you will probably stumble on something. A word you would never say. A sentence so long you run out of air. A phrase that sounds like it came from a brochure.

That stumble is the exact spot where your reader checks out.

Most business writing fails this test. "We provide comprehensive solutions tailored to your unique needs." Nobody has ever said that sentence to a friend. And nobody has ever felt excited hearing it.

Compare it with: "We build websites that help you get more customers. Tell us what you need and we will give you a clear price."

Same idea. One sounds like a machine. The other sounds like a person you could hire.

Here is a simple routine you can use on your homepage, your emails, and your social posts:

1. Write your first draft however it comes out.
2. Read it out loud.
3. Wherever you stumble, replace the line with what you would actually say.
4. Cut any sentence that does not help a customer decide something.
5. Add one specific detail: a number, a name, a place, a real example.

You do not need fancy vocabulary to sound smart. People trust clear writing because clear writing shows you understand your own work.

Do this for a month and you will notice something. Customers start quoting your own words back to you. That is when you know your voice is working.`
  ),
]

export const substackExtraNotes: NonCarouselItem[] = [
  // === HUMAN & HUMOR ===
  note(
    'sub-x-n01',
    'Human & Humor',
    'The Fake Productivity Trap',
    `Reorganizing my to-do list for 45 minutes and then doing none of it is my most advanced productivity skill.

The list looks beautiful though.`
  ),
  note(
    'sub-x-n02',
    'Human & Humor',
    'Tabs Are Emotional Support',
    `I have 23 browser tabs open and I do not need 22 of them.

But closing them feels like deleting a tiny version of my plans.`
  ),
  note(
    'sub-x-n03',
    'Human & Humor',
    'The 2 AM Brilliant Idea',
    `Every great idea I have at 2 AM looks completely different at 9 AM.

Still, I always write them down. Occasionally one survives daylight. Those are the good ones.`
  ),
  note(
    'sub-x-n04',
    'Human & Humor',
    'Saying "Let Me Check My Calendar"',
    `"Let me check my calendar" is what adults say when they already know the answer and need three seconds to decide how to say it nicely.`
  ),
  note(
    'sub-x-n05',
    'Human & Humor',
    'The Charger Problem',
    `The most reliable sign that you are a real adult is knowing exactly where your phone charger is at all times.

I do not have this skill yet. Please be patient with me.`
  ),
  note(
    'sub-x-n06',
    'Human & Humor',
    'Reply All Panic',
    `That tiny moment after you hit "Reply All" and realize what you typed is the closest most of us get to time travel.

You just wish you could go back four seconds.`
  ),
  // === LIFE & FOCUS ===
  note(
    'sub-x-n07',
    'Life & Focus',
    'The Walk That Fixes Things',
    `Whenever I am stuck on something, I stop staring at the screen and walk for ten minutes with no phone.

Almost every time, the answer shows up before I get back to my desk.`
  ),
  note(
    'sub-x-n08',
    'Life & Focus',
    'One Thing Today',
    `Before you open anything today, ask: what is the one thing that would make today a good day if it got done?

Do that first. Everything else is a bonus.`
  ),
  note(
    'sub-x-n09',
    'Life & Focus',
    'Sleep Is a Business Decision',
    `Staying up until 3 AM to work and then being half useful all next day is not dedication.

It is borrowing energy at a terrible interest rate.`
  ),
  note(
    'sub-x-n10',
    'Life & Focus',
    'Notifications Are Other People\'s Priorities',
    `Every notification is someone else asking for a piece of your attention.

Turn off the ones that are not people you love or work you are paid for. Your day will feel strangely quiet and strangely long.`
  ),
  note(
    'sub-x-n11',
    'Life & Focus',
    'The Five Minute Start',
    `Hard to start something? Tell yourself you will do it for just five minutes.

Most of the time you keep going. Starting was the only real problem.`
  ),
  note(
    'sub-x-n12',
    'Life & Focus',
    'Rest Without Guilt',
    `Resting is not what you do after the work is finished.

It is part of the work. Nobody does their best thinking with an empty tank.`
  ),
  // === AI & EVERYDAY TECH ===
  note(
    'sub-x-n13',
    'AI & Everyday Tech',
    'Ask AI to Disagree With You',
    `A useful trick: after you share an idea with an AI tool, ask "What is the strongest argument against this?"

You will learn more from that answer than from ten compliments.`
  ),
  note(
    'sub-x-n14',
    'AI & Everyday Tech',
    'AI Is a Fast Intern',
    `Think of AI as a very fast intern.

Great at first drafts, summaries, and boring cleanup. Needs supervision on facts and judgment. You would never send an intern's work to a client without reading it.`
  ),
  note(
    'sub-x-n15',
    'AI & Everyday Tech',
    'The Password Reminder',
    `If your password is your name plus a year, this is your friendly reminder.

Use a password manager. It takes ten minutes and saves you from a very bad week later.`
  ),
  note(
    'sub-x-n16',
    'AI & Everyday Tech',
    'Check the Source',
    `AI tools sometimes say wrong things in a very confident voice.

If a fact matters, such as a price, a date, or a legal rule, check it somewhere real before you use it.`
  ),
  note(
    'sub-x-n17',
    'AI & Everyday Tech',
    'Backups Are Boring Until They Are Not',
    `Nobody feels excited about backups.

Then a laptop dies or a phone falls in water, and suddenly it is the most important thing in the world. Back up your files this week.`
  ),
  note(
    'sub-x-n18',
    'AI & Everyday Tech',
    'You Do Not Need Every New App',
    `Every week there is a new tool that promises to change your life.

Most of the time, the tool you already use, used properly, is enough. Master one before collecting five.`
  ),
  // === BRANDING & BUSINESS ===
  note(
    'sub-x-n19',
    'Branding & Business',
    'Clear Beats Clever',
    `A clever slogan makes you smile for one second.

A clear sentence about what you do and who you help makes someone message you. Choose the second one.`
  ),
  note(
    'sub-x-n20',
    'Branding & Business',
    'The First Reply Sets the Tone',
    `Your first reply to a stranger tells them how the whole project will feel.

Quick, kind, and clear wins over fancy almost every time.`
  ),
  note(
    'sub-x-n21',
    'Branding & Business',
    'Say the Price',
    `Hiding your prices does not make people more curious. It makes many of them leave.

Even a simple "starts from" range saves both sides time.`
  ),
  note(
    'sub-x-n22',
    'Branding & Business',
    'Your About Page Is Not About You',
    `The best About pages answer one question for the reader: "Can this person help me?"

Tell your story, sure. Then connect it to the problem your customer has.`
  ),
  note(
    'sub-x-n23',
    'Branding & Business',
    'Consistency Looks Like Trust',
    `Same name, same photo, same tone, everywhere.

When people find you in three places and everything matches, they relax. That small feeling of "this is real" is worth a lot.`
  ),
  note(
    'sub-x-n24',
    'Branding & Business',
    'One Customer, Not Everyone',
    `When you try to speak to everyone, nobody feels spoken to.

Picture one real person you want to help. Write to them. The right people will feel it.`
  ),
  // === BUILDER REALITY ===
  note(
    'sub-x-n25',
    'Builder Reality',
    'Test Like a Stranger',
    `Once a month, open your own website on your phone with no Wi-Fi and fill out your own contact form.

Check that the message actually reaches you. Quiet breakage is the most expensive kind.`
  ),
  note(
    'sub-x-n26',
    'Builder Reality',
    'Slow Sites Lose Quietly',
    `Nobody emails to say "your website was too slow so I left."

They just leave. Speed is a silent salesperson, and you only notice when it is missing.`
  ),
  note(
    'sub-x-n27',
    'Builder Reality',
    'Done Beats Perfect',
    `A simple page live today beats a perfect page in three months.

Launch, watch what real people do, then improve. Real feedback is better than imagined feedback.`
  ),
  note(
    'sub-x-n28',
    'Builder Reality',
    'Write It Down Before You Build It',
    `Before building anything, write one paragraph: who is it for, what problem does it solve, and how will I know it worked?

If you cannot write that paragraph, you are not ready to build yet.`
  ),
  note(
    'sub-x-n29',
    'Builder Reality',
    'Automation Starts With Annoyance',
    `The best things to automate are the tasks that make you sigh.

Copying the same details into three places, sending the same reminder every week. Start with whatever annoys you most.`
  ),
  note(
    'sub-x-n30',
    'Builder Reality',
    'Plain Words for Technical Things',
    `If someone cannot explain their work to you in plain words, ask again politely.

Good experts can make hard things simple. That is a skill, and it is a green flag.`
  ),
  // === MONEY & CLIENTS ===
  note(
    'sub-x-n31',
    'Money & Clients',
    'Invoice the Same Day',
    `Send the invoice the same day the work is delivered.

The longer you wait, the more awkward it feels, and the longer you wait to get paid. Both problems come from the same delay.`
  ),
  note(
    'sub-x-n32',
    'Money & Clients',
    'Put It in Writing',
    `Most client arguments come from two people remembering a conversation differently.

A short written summary after every call, with what was agreed, prevents almost all of them.`
  ),
  note(
    'sub-x-n33',
    'Money & Clients',
    'Saying No Politely',
    `You can say no to a project and still be kind.

"This is not the right fit for me, but I hope you find the right person soon" costs nothing and protects your time and your reputation.`
  ),
  note(
    'sub-x-n34',
    'Money & Clients',
    'Deposits Are Respect',
    `A deposit is not a sign of distrust.

It tells both sides the project is real. Clients who take work seriously usually appreciate it.`
  ),
  // === YOUNG BUILDER ===
  note(
    'sub-x-n35',
    'Mindset & Youth',
    'Ask the Better Question',
    `Instead of "how do I get rich quick," ask "what skill can I get really good at that people pay for?"

The second question is slower. It is also the one that actually works.`
  ),
  note(
    'sub-x-n36',
    'Mindset & Youth',
    'Keep Your Word in Small Things',
    `Show up on time. Reply when you said you would. Deliver on the day you promised.

These small habits quietly build a reputation that no advertising can buy.`
  ),
]
