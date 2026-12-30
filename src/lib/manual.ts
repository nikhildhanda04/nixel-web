// The Nikxel guide: every feature, step by step, with the real screens.
// Written from the app's own map of its screens (~/.nikxel/self, SelfKnowledge.swift), so the names
// match the real buttons. Screenshots live in public/manual/<shot>.webp: the Nikxel window and the
// setup wizard captured from the real pages with sample data (Sam at "Small Studio"), the menu bar and
// macOS shots from the Mac app. `capture` says what each one shows, for a retake.

export type Step = {
  title: string;
  /** One line: what this step gets you. */
  line: string;
  /** Exactly what to do, in order, naming the real buttons and settings. */
  how: string[];
  tip?: string;
  shot: string;
  capture: string;
};
export type Topic = { slug: string; title: string; line: string; group: "Start" | "Every day" | "Connected" | "Team" | "Reference"; steps: Step[] };

export const TOPICS: Topic[] = [
  {
    slug: "getting-started",
    title: "Install and set up",
    line: "From the download to Nikxel on your screen: the setup wizard, one screen at a time.",
    group: "Start",
    steps: [
      {
        title: "Download Nikxel",
        line: "The download buttons are on the website the moment you sign up.",
        how: [
          "Click Download at nikxel.ai, then sign up with your email or Continue with Google.",
          "Click Download for Mac or Download for Windows. The same two buttons are in the welcome email we send you.",
          "Mac: open the downloaded file and drag Nikxel into Applications, then open it from there. Windows: run the installer.",
          "Open Nikxel and sign in with Google. We'll let you in, and you'll get an email when you're approved.",
        ],
        tip: "Download on the computer you want Nikxel on: that's the one that records and writes up your day.",
        shot: "start-download",
        capture: "The welcome email with its two download buttons.",
      },
      {
        title: "Say hi",
        line: "The setup wizard opens the first time you start Nikxel.",
        how: [
          "Type the name Nikxel should call you in your notes.",
          "Click Get started.",
          "The bar at the top shows the steps: Hello, Tour, Avatar, Listening, WhatsApp, Google, Agent, Done. Only the AI step is required; skip any other and finish it later from Settings.",
        ],
        shot: "wiz-welcome",
        capture: "Setup wizard, Hello: “Hi, I’m Nikxel.” with the name box and Get started.",
      },
      {
        title: "See a day with Nikxel",
        line: "What to try in your first week, before you set anything up.",
        how: ["Read the cards: right before a meeting, in the meeting, after it, in your inbox, while you're busy, at the end of the day.", "Click Start setup."],
        shot: "wiz-tour",
        capture: "Setup wizard, Tour: “A day with Nikxel”.",
      },
      {
        title: "Choose how Nikxel looks",
        line: "Optional: keep the character, or turn your photo into one.",
        how: [
          "To keep the character that comes with Nikxel, click Next.",
          "To look like you, click Make me from a photo… and pick a clear photo of your face. It takes about a minute; Google Gemini draws it.",
          "Happy with it? Click Next. You can change it any time from You → How I look.",
        ],
        shot: "wiz-avatar",
        capture: "Setup wizard, Avatar: “Choose how I look” with Make me from a photo….",
      },
      {
        title: "Install the meeting tools",
        line: "Recommended: what turns recordings into notes, installed for you.",
        how: [
          "Wait while Nikxel checks and installs whisper (speech into text), ffmpeg (reads the audio) and the speech model.",
          "When all three show Installed or Ready, pick the language of your meetings: English (also catches Hindi, as Hinglish), Hindi, or Auto.",
          "Click Next.",
        ],
        tip: "Skip this and recordings are still saved; they're just not turned into notes until it's done.",
        shot: "wiz-deps",
        capture: "Setup wizard, Listening: “Turn meetings into notes” with whisper, ffmpeg and the speech model ready.",
      },
      {
        title: "Connect WhatsApp",
        line: "Optional: let Nikxel reply for you while you're in a meeting.",
        how: [
          "Click Connect WhatsApp. A Google Chrome window opens with a QR code.",
          "On your phone, open WhatsApp → Settings → Linked devices → Link a device.",
          "Point your phone at the QR code. The page says Connected when it worked.",
          "Leave that browser window open (minimised is fine) and click Next.",
        ],
        shot: "wiz-whatsapp",
        capture: "Setup wizard, WhatsApp: “Let me reply on WhatsApp”, connected.",
      },
      {
        title: "Connect Google",
        line: "Optional: calendar reminders, Google Tasks, and Gmail from the chat.",
        how: [
          "Click Connect Google. Your browser opens Google's sign-in page.",
          "Choose your account and allow the access Nikxel asks for.",
          "Come back to the wizard: it turns green by itself. Click Next.",
        ],
        shot: "wiz-google",
        capture: "Setup wizard, Google: “Connect your Google account”, connected.",
      },
      {
        title: "Choose the AI Nikxel uses",
        line: "Required: Nikxel writes everything with an AI agent on your own account.",
        how: [
          "Wait a few seconds while Nikxel tests Claude Code, Codex, OpenCode and Antigravity CLI.",
          "Next to the one you use, click Log in to …. A window opens; sign in with your browser when it asks.",
          "It turns green on its own when it works. Select it and click Next.",
        ],
        tip: "Change it later in You → How I work → Coding agent.",
        shot: "wiz-agent",
        capture: "Setup wizard, Agent: “Choose the AI I use” with Claude Code ready.",
      },
      {
        title: "Allow the microphone",
        line: "macOS asks the first time Nikxel records. Say yes.",
        how: [
          "When macOS asks whether Nikxel may use the microphone, click Allow.",
          "Do the same for Screen & System Audio Recording, so Nikxel hears the other people on a call.",
          "Said no by mistake? Open System Settings → Privacy & Security → Microphone and turn Nikxel on. Then the same under Screen & System Audio Recording.",
        ],
        tip: "Nothing is recorded until a call starts or you press Start Recording.",
        shot: "start-permissions",
        capture: "System Settings → Privacy & Security → Microphone, with Nikxel switched on.",
      },
      {
        title: "You're all set",
        line: "Three ways to use Nikxel from now on.",
        how: [
          "Click the avatar to chat: ask about your mail, notes or day.",
          "Double-click the avatar to start or stop recording a meeting.",
          "Use the menu bar icon for every setting.",
          "Click Start using Nikxel.",
        ],
        shot: "wiz-ready",
        capture: "Setup wizard, Done: “You’re all set”.",
      },
      {
        title: "Open the Nikxel window",
        line: "The menu bar icon (Mac) or tray icon (Windows) is where everything starts.",
        how: [
          "Click Nikxel's icon in the menu bar.",
          "Choose Open Nikxel… (⌘,) for the window with every screen and setting.",
          "The same menu has Start/Stop Recording (⌘R), Mute Mic (⌘M), WhatsApp Auto-Replies, Show/Hide Nikxel and Quit Nikxel.",
        ],
        shot: "start-menubar",
        capture: "The menu bar menu, Open Nikxel… outlined.",
      },
      {
        title: "Take the tour again",
        line: "Arrows at the avatar, the menu bar icon and the window, any time.",
        how: ["In the Nikxel window, open Settings.", "Under Behind the scenes, click Show me around again.", "To run the whole setup again, click Open next to Setup wizard."],
        shot: "start-tour",
        capture: "Settings → Behind the scenes with Show me around outlined.",
      },
    ],
  },
  {
    slug: "avatar",
    title: "Nikxel on your screen",
    line: "Click it to ask anything. Its pose tells you what it's doing.",
    group: "Start",
    steps: [
      {
        title: "Click it to chat",
        line: "Ask from wherever you are, even in the middle of a call.",
        how: [
          "Click the avatar. A chat box opens beside it.",
          "Type your question (or click the mic and speak) and press Enter.",
          "It answers from your last two weeks of meetings, days, WhatsApp, Gmail, ERP tasks and any file you drop in.",
          "Double-click the avatar instead to start or stop recording.",
        ],
        tip: "Drag the avatar anywhere on your screen; it stays there.",
        shot: "avatar-chat",
        capture: "The avatar during a call, answering in its chat bubble.",
      },
      {
        title: "Read its pose",
        line: "You can tell what Nikxel is doing at a glance.",
        how: [
          "Headphones on: it's recording a call.",
          "Hand on chin: your AI is writing something.",
          "Holding a page: minutes are ready to read.",
          "Hand up with a red mark: something needs you.",
          "Jumping: done.",
        ],
        shot: "avatar-moods",
        capture: "Six of Nikxel's poses from its sprite sheet.",
      },
      {
        title: "Change its size",
        line: "Smaller suits a 13-inch screen.",
        how: ["Open the Nikxel window → You.", "Under How I work, set My size on screen to S, M, L or XL."],
        shot: "avatar-size",
        capture: "You → How I work, My size on screen outlined.",
      },
      {
        title: "Make it look like you",
        line: "Your own character, drawn from a photo.",
        how: [
          "Open You → How I work → How I look and click Open the avatar step.",
          "Click Make me from a photo… and pick a clear photo of your face. Gemini draws you in about a minute.",
          "Already have a sprite sheet? Use Use my own sprite sheet… (a PNG of 4 columns × 10 rows of 64px frames).",
        ],
        shot: "avatar-custom",
        capture: "You → How I work, How I look outlined.",
      },
      {
        title: "Hide it",
        line: "Out of sight, still working.",
        how: ["Click Nikxel's menu bar icon.", "Choose Show/Hide Nikxel. Choose it again to bring it back."],
        tip: "Hidden, Nikxel still records, replies and reminds you. Quit Nikxel stops all of that.",
        shot: "avatar-hide",
        capture: "The menu bar menu, Show/Hide Nikxel outlined.",
      },
    ],
  },
  {
    slug: "meetings",
    title: "Meetings and minutes",
    line: "Every call recorded on your computer and written up with owners and dates.",
    group: "Every day",
    steps: [
      {
        title: "Let Nikxel notice your calls",
        line: "It spots a call starting and offers to record.",
        how: [
          "Open the Nikxel window → Recording & notes.",
          "Under Recording, turn on Record calls without asking to start recording as soon as a Google Meet or WhatsApp call starts. Leave it off and Nikxel asks you first.",
        ],
        shot: "meet-detect",
        capture: "Recording & notes, Record calls without asking outlined.",
      },
      {
        title: "Start a recording yourself",
        line: "For any call, or a meeting in a room.",
        how: [
          "Click Nikxel's menu bar icon → Start/Stop Recording (⌘R), or double-click the avatar.",
          "Use Mute Mic (⌘M) to stop your own voice going into the recording.",
          "Choose Start/Stop Recording again when the meeting ends.",
        ],
        shot: "meet-record",
        capture: "The menu bar menu, Start/Stop Recording outlined.",
      },
      {
        title: "Choose how it records",
        line: "Meetings, lectures, and the language people speak.",
        how: [
          "Recording & notes → What I'm recording: Meetings (minutes per speaker) or Videos & lectures (key points and quotes).",
          "Meeting language: English (also transcribes Hindi, as Hinglish), Hindi or Auto.",
          "In-person meeting mode: turn on for meetings in a room, where there's no call for Nikxel to notice.",
        ],
        shot: "meet-settings",
        capture: "Recording & notes, the Recording group outlined.",
      },
      {
        title: "Read the minutes",
        line: "Ready minutes after the call ends.",
        how: [
          "When the call ends, Nikxel transcribes it on your computer and your AI writes the minutes. The avatar holds up a page when they're ready.",
          "Open them from Library → Meetings, or from Home → Recent summaries.",
          "You get the summary, Action Items (each with an owner and a date), Decisions, Blockers & Risks, Open Questions and People.",
          "Tick an action item here and it's ticked in Tasks too.",
        ],
        shot: "meet-minutes",
        capture: "An open meeting summary with its Action Items outlined.",
      },
      {
        title: "Shape the minutes with templates",
        line: "Different meetings need different notes.",
        how: [
          "Recording & notes → Templates → Summary template: Default (balanced), Developer, Project Manager, HR or Co-founder.",
          "Click Edit… to pick its sections, length and tone, or write it in your own words.",
          "Click New… under More templates to add one per kind of meeting: client calls, design reviews, the board.",
        ],
        shot: "meet-templates",
        capture: "Recording & notes → Templates, Summary template outlined.",
      },
      {
        title: "Write a summary again",
        line: "The transcript is saved first, so nothing is lost.",
        how: ["Recording & notes → Your files.", "Next to A summary that didn't finish, click Regenerate… and pick the meeting."],
        shot: "meet-regenerate",
        capture: "Recording & notes → Your files, Regenerate… outlined.",
      },
    ],
  },
  {
    slug: "library",
    title: "Library and summaries",
    line: "Every summary in one place: read, edit by asking, share.",
    group: "Every day",
    steps: [
      {
        title: "Find any summary",
        line: "Meetings, notes, days and weeks.",
        how: [
          "Open the Nikxel window → Library.",
          "Switch between Meetings, Notes, Days and Weeks, or type in Search every summary.",
          "Click one to open it in a tab at the top of the window.",
        ],
        shot: "lib-list",
        capture: "Library with its shelves and the search box.",
      },
      {
        title: "Edit by asking",
        line: "Change a summary in plain words.",
        how: [
          "Open the summary.",
          "In the box at the bottom (Tell Nikxel what to change…) type the change, like “make the summary three bullets” or “Mei owns the copy, not Sam”. Or click the mic and say it.",
          "Press Enter. Don't like the result? Click ↺ Undo.",
        ],
        shot: "lib-edit",
        capture: "An open summary with the Tell Nikxel what to change… box outlined.",
      },
      {
        title: "Share or copy",
        line: "Send a clean page, or take the file.",
        how: [
          "Share (bottom right) makes a page you can send to anyone.",
          "Copy file puts the summary file on your clipboard.",
          "The bar at the top has Open in browser, Show in Finder and Delete.",
        ],
        shot: "lib-share",
        capture: "An open summary with Share outlined.",
      },
      {
        title: "Pick the file type",
        line: "Page, Markdown, PDF or Word.",
        how: ["Recording & notes → What I write → Note format.", "Choose Page (.html), Markdown (.md), PDF (.pdf) or Word (.docx)."],
        shot: "lib-format",
        capture: "Recording & notes → What I write, Note format outlined.",
      },
    ],
  },
  {
    slug: "tasks",
    title: "Tasks and people",
    line: "Every action item and every ask, ticked once everywhere.",
    group: "Every day",
    steps: [
      {
        title: "See what's open",
        line: "From your meetings, notes and WhatsApp.",
        how: [
          "Open the Nikxel window → Tasks.",
          "Yours shows what you owe, Everyone's shows the whole meeting's list, Done shows what's ticked.",
          "Each task shows who owns it, when it's due and the meeting it came from.",
        ],
        shot: "tasks-list",
        capture: "Tasks with Yours, Everyone’s and Done.",
      },
      {
        title: "Tick it once",
        line: "Ticked here, ticked in the summary too.",
        how: ["Click the circle next to a task."],
        shot: "tasks-tick",
        capture: "Tasks with a task's tick circle outlined.",
      },
      {
        title: "Send tasks to Google Tasks",
        line: "Your action items in your Google Tasks.",
        how: [
          "Recording & notes → What I write → turn on Send meeting tasks to Google.",
          "After each meeting Nikxel shows the list first; nothing is added until you say OK.",
        ],
        tip: "Needs Google connected (Connections → Google account).",
        shot: "tasks-google",
        capture: "Recording & notes, Send meeting tasks to Google outlined.",
      },
      {
        title: "Know your people",
        line: "Who you meet with, and what's open between you.",
        how: ["Open People.", "Each card shows how many meetings you've had, the last one, and what they owe you and you owe them."],
        shot: "tasks-people",
        capture: "People with a card per person.",
      },
    ],
  },
  {
    slug: "days",
    title: "Your day and week",
    line: "Written up each night from your calls, code and chats. You decide what's shared.",
    group: "Every day",
    steps: [
      {
        title: "Pick when your day is written",
        line: "Later suits late nights.",
        how: ["Recording & notes → What I write → Day summary time.", "Choose 9 pm, 10 pm, 11 pm, Midnight, 1 am or 2 am."],
        shot: "days-time",
        capture: "Recording & notes, Day summary time outlined.",
      },
      {
        title: "Write it now",
        line: "No need to wait for the night.",
        how: ["Open Home.", "Under Do it now, click Summarize today, or Summarize this week for the week."],
        shot: "days-now",
        capture: "Home → Do it now, Summarize today and Summarize this week outlined.",
      },
      {
        title: "Read your day",
        line: "What you worked on, with the time it took.",
        how: [
          "Open it from Library → Days.",
          "What you worked on is a timeline with the time spent; then Meetings, ERP tasks and what you read.",
          "Edit it by asking in the box at the bottom, like any summary.",
        ],
        tip: "It's written from this computer only. Nothing in it has left your computer.",
        shot: "days-page",
        capture: "An open day summary.",
      },
      {
        title: "Send it to your team",
        line: "You choose every line that goes.",
        how: [
          "On the day summary, click Preview what's shared.",
          "Untick anything you'd rather keep. It moves to Not going. You can also click items on the page to cross them out.",
          "Click Send to dashboard. Your team sees the lines you left ticked.",
        ],
        shot: "days-send",
        capture: "Preview what’s shared, with one line moved to Not going.",
      },
    ],
  },
  {
    slug: "chat",
    title: "Ask Nikxel",
    line: "One chat over two weeks of meetings, days, WhatsApp, Gmail, ERP and your files.",
    group: "Every day",
    steps: [
      {
        title: "Ask a question",
        line: "Plain words, like asking a colleague.",
        how: [
          "Open Chat in the Nikxel window, or click the avatar.",
          "Type in Ask anything… and press Enter, or click the mic to speak.",
          "Try “what did we decide today?”, “what do I owe Ali?” or “who's waiting on me on WhatsApp?”.",
        ],
        shot: "chat-ask",
        capture: "Chat with a question and Nikxel's answer.",
      },
      {
        title: "Attach a file",
        line: "A document or image becomes part of the chat.",
        how: ["Click + next to the message box, or drop the file onto the chat.", "Ask about it. It stays in the chat's memory for the rest of the conversation."],
        shot: "chat-attach",
        capture: "Chat with the + (attach) button outlined.",
      },
      {
        title: "Draft an email",
        line: "Written for you, sent only when you say so.",
        how: [
          "Ask “draft the revised quote for Acme” or “reply to Ali about Friday”.",
          "The draft lands in your Gmail drafts. Nothing is sent.",
          "To send that draft, say “send it”.",
        ],
        tip: "Needs Google connected with Gmail (Connections → Google account).",
        shot: "chat-gmail",
        capture: "Chat answering that the draft is in Gmail.",
      },
      {
        title: "Make an ERP task",
        line: "From one sentence, with owner, project and date.",
        how: [
          "Ask “make a task to send Acme the revised quote by Friday”.",
          "Nikxel creates it in your ERP with the assignee, project and due date it can tell, and opens it so you can check.",
        ],
        tip: "Needs your ERP connected (Connections → Work apps).",
        shot: "chat-erp-task",
        capture: "Chat answering with the created ERP task.",
      },
      {
        title: "Move ERP tasks",
        line: "Change stages from the chat, after a yes.",
        how: ["Ask “move my Assigned tasks to In Progress”.", "Nikxel lists the tasks it means. Reply “yes” to move them, or “no”."],
        shot: "chat-erp-move",
        capture: "Chat listing the tasks it will move.",
      },
      {
        title: "When the ERP wants more",
        line: "Hours and an MR link, suggested for you.",
        how: [
          "Some stages (like Testing) need time logged or an MR link first. Nikxel tells you what's missing and suggests the hours and link.",
          "Reply “yes” to use them, or give your own, like “3h, https://…/merge_requests/12”.",
          "Nikxel logs the time, sets the link and moves the task.",
        ],
        shot: "chat-erp-moved",
        capture: "Chat confirming the tasks moved.",
      },
    ],
  },
  {
    slug: "whatsapp",
    title: "WhatsApp",
    line: "Replies in your voice, only when you want them.",
    group: "Connected",
    steps: [
      {
        title: "Connect WhatsApp",
        line: "Link Nikxel like any other device.",
        how: [
          "If you skipped it in setup: Connections → WhatsApp → Settings, then Open next to WhatsApp window.",
          "On your phone: WhatsApp → Settings → Linked devices → Link a device, and scan the code.",
          "Keep that browser window open (minimised is fine). Disconnect… signs this computer out.",
        ],
        shot: "wa-connect",
        capture: "WhatsApp → Connection, WhatsApp window and Disconnect outlined.",
      },
      {
        title: "Choose when Nikxel replies",
        line: "In meetings, after a wait, or right away.",
        how: [
          "Open WhatsApp in the Nikxel window.",
          "Auto-replies turns every reply on or off at once.",
          "When to reply: Only during meetings, Any time if unanswered for a while (set the minutes in Wait before replying), or Any time immediately.",
          "Group chats: replies only when someone @-mentions you.",
        ],
        shot: "wa-when",
        capture: "WhatsApp → Replies, Auto-replies and When to reply outlined.",
      },
      {
        title: "Draft only",
        line: "Nikxel types, you press send.",
        how: ["WhatsApp → Replies → turn on Draft only.", "Nikxel writes the reply into the chat and leaves it for you to send."],
        shot: "wa-draft",
        capture: "WhatsApp, Draft only outlined.",
      },
      {
        title: "Quiet hours and people",
        line: "No replies overnight, and rules per person.",
        how: [
          "Quiet hours: turn on and set From and Until.",
          "Personality & people → How I sound: click Edit personality… for the voice and rules Nikxel replies with.",
          "Trusted contacts (Edit list…): people Nikxel can say more to. Never reply to (Edit list…): people always left to you.",
        ],
        shot: "wa-people",
        capture: "WhatsApp, Quiet hours, Trusted contacts and Never reply to outlined.",
      },
      {
        title: "Tasks from chats",
        line: "A clear ask in a chat becomes a task.",
        how: [
          "WhatsApp → What I know when I reply → turn on Tasks from chats.",
          "“Send the deck by Friday” in any chat shows up in Tasks and goes to Google Tasks, with auto-replies on or off.",
          "What you're working on and Past days decide how much Nikxel knows when it replies.",
        ],
        shot: "wa-tasks",
        capture: "WhatsApp → What I know when I reply, Tasks from chats outlined.",
      },
    ],
  },
  {
    slug: "connections",
    title: "Google, ERP and work apps",
    line: "Connect the tools your company runs. Nothing is sent without your OK.",
    group: "Connected",
    steps: [
      {
        title: "Google",
        line: "Calendar heads-ups, Google Tasks and Gmail from the chat.",
        how: ["Open Connections → Accounts.", "Next to Google account, click Connect (or Manage once connected) and sign in with your browser."],
        shot: "conn-google",
        capture: "Connections → Accounts, Google account outlined.",
      },
      {
        title: "Your ERP",
        line: "Odoo or another ERP: people, tasks and projects.",
        how: [
          "Connections → Work apps → Connect your ERP.",
          "Type its web address (like erp.yourcompany.com) and click Open sign-in.",
          "Sign in in the window that opens, as you normally do. Keep it open until Nikxel says it's connected; then it closes.",
        ],
        tip: "Nikxel reads people and tasks, and only makes or moves tasks when you ask.",
        shot: "conn-erp",
        capture: "Connections → Work apps, Connect your ERP outlined.",
      },
      {
        title: "Any other work app",
        line: "A CRM, a tracker: any page you sign in to.",
        how: [
          "Connections → Work apps → Add a work app.",
          "Give it a name (like HubSpot deals) and paste the page to read (like app.hubspot.com/deals).",
          "Click Add and sign in, sign in, and close the window. Ask about it in the chat any time.",
        ],
        shot: "conn-workapp",
        capture: "Connections → Work apps, Add a work app outlined.",
      },
      {
        title: "Slack and Apple Reminders",
        line: "More of your day, in your day summary.",
        how: ["Slack → Connect: the day's messages go into your day summary.", "Apple Reminders → Manage: new reminders bubble up when you open your Mac."],
        shot: "conn-slack",
        capture: "Connections, Slack and Apple Reminders outlined.",
      },
      {
        title: "Profiles",
        line: "Work and a side project, kept apart.",
        how: [
          "A profile is one Google account, one ERP and one organization, switched together. Your meetings and days stay the same.",
          "Click the profile at the bottom of the sidebar to switch.",
          "Click Add profile…, name it (like Work or Side project) and connect its accounts.",
        ],
        shot: "conn-profiles",
        capture: "The profile switcher open at the bottom of the sidebar.",
      },
    ],
  },
  {
    slug: "automations",
    title: "Automations",
    line: "Say what should happen, and it happens every time. Nothing is sent without you.",
    group: "Connected",
    steps: [
      {
        title: "Describe one",
        line: "In plain words.",
        how: [
          "Open Automations.",
          "Type what you want, like “After every client call, draft a follow-up email with the next steps”.",
          "Click Make it. It shows up under Yours, where you can Run now, Edit, Delete or switch it off.",
        ],
        shot: "auto-make",
        capture: "Automations with a description typed and Make it outlined.",
      },
      {
        title: "Start from an idea",
        line: "Nikxel suggests some from how you work.",
        how: ["Under Suggested for you, click Suggest some.", "Under Ideas to start with, click Use this → on any idea.", "What I've suggested lists ideas it had; answer Yes, do it or No thanks."],
        shot: "auto-ideas",
        capture: "Automations, Suggested for you and Ideas to start with outlined.",
      },
      {
        title: "See what ran",
        line: "Every run and what it made.",
        how: ["Recent runs lists each run with its time.", "Click Open summary or Copy on a run to use what it made."],
        shot: "auto-runs",
        capture: "Automations, Recent runs outlined.",
      },
    ],
  },
  {
    slug: "organization",
    title: "Your organization",
    line: "Projects, roles and shared minutes for the whole team.",
    group: "Team",
    steps: [
      {
        title: "Start or join an organization",
        line: "Your team's shared space.",
        how: [
          "Open the Nikxel window → Organizations (top of the sidebar) → Add an organization.",
          "To start one: type the company name under Start a new one and click Start. You're its owner.",
          "To join one: paste the invite link your admin sent under Join one and click Join.",
        ],
        shot: "org-add",
        capture: "Add an organization, with Start a new one and Join one.",
      },
      {
        title: "Invite your team",
        line: "One link per role.",
        how: [
          "Open Org chart and click + Invite on the level the person should join (Admin, Member…).",
          "Click Copy and send them the link.",
          "When they open it, Nikxel opens, they sign in with Google, and they're in.",
        ],
        shot: "org-invite",
        capture: "Org chart with the invite link box outlined.",
      },
      {
        title: "Arrange your people",
        line: "Drag to change roles and projects.",
        how: [
          "Org chart: drag a person to another level to change their role.",
          "Drag a person onto a project on the right to add them to it.",
          "Click anyone to see their details.",
        ],
        shot: "org-chart",
        capture: "The Org chart with + Invite outlined.",
      },
      {
        title: "Decide what each role can do",
        line: "Only the owner changes roles.",
        how: [
          "Open Roles.",
          "Tick what each role can do: Invite people, Change roles and remove people, See every project, Manage projects, Read teammates' days, Every project in chat.",
          "Add your own role (like Project lead) at the bottom, then move people into it from the Org chart.",
        ],
        tip: "Nobody can give a role more than their own role has.",
        shot: "org-roles",
        capture: "The Roles table outlined.",
      },
      {
        title: "Make projects",
        line: "Where meetings and minutes are shared.",
        how: [
          "Open Projects. Type a name in New project and click Create.",
          "Or under From your ERP, click Find them: Nikxel lists the ERP projects where you have a task. Untick any to leave out, then add them.",
          "Open a project to see everything shared into it.",
        ],
        shot: "org-projects",
        capture: "Projects with the project tiles and From your ERP.",
      },
      {
        title: "Share a meeting's minutes",
        line: "To the right project, in one click.",
        how: [
          "Open the meeting summary.",
          "Click Share to project →, check the project Nikxel picked (choose another if it's wrong) and send.",
          "The client summary stays on your computer; only the minutes go.",
        ],
        shot: "org-share",
        capture: "An open meeting summary with Share to project → outlined.",
      },
      {
        title: "Unshare anything",
        line: "What you sent, you can take back.",
        how: ["Open Shared by me.", "Click Unshare on any minutes, or Delete on a day. It's deleted from the server for everyone."],
        shot: "org-shared",
        capture: "Shared by me with Unshare outlined.",
      },
      {
        title: "Switch organizations",
        line: "Like Slack workspaces.",
        how: [
          "Click Organizations at the top of the sidebar.",
          "Click the one you want; this computer switches to it.",
          "Back to my Nikxel returns to your own screens.",
        ],
        shot: "org-switch",
        capture: "The Organizations menu open in the sidebar.",
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy, files and help",
    line: "What stays on your computer, where it lives, and what to send us when something breaks.",
    group: "Reference",
    steps: [
      {
        title: "What can leave your computer",
        line: "What you send to your team, plus the sign-in check.",
        how: [
          "Open Organization → Overview. Under What can leave your computer:",
          "A meeting's minutes, without the client summary, to one project, when you click Send.",
          "Your day's work summary, after you cross out anything you'd rather keep.",
          "Never your recordings, transcripts, WhatsApp, email or what you do on this computer.",
          "Nikxel also sends the sign-in check: your Google account ID, name and email, a random ID for this copy of Nikxel, this computer's name and type, the Nikxel version and the time. Never anything you record, write or say.",
        ],
        tip: "Text is processed by the AI agent you chose, on your own account. Audio never leaves your computer.",
        shot: "priv-leave",
        capture: "Organization → Overview, What can leave your computer outlined.",
      },
      {
        title: "Where your files live",
        line: "Plain files on your computer.",
        how: [
          "Recording & notes → Your files → Open folder next to Meeting minutes, Notes or Day summaries.",
          "They're in Documents/nikxel: meetings, notes, daily and weekly. Each meeting's transcript sits beside its summary.",
          "Audio is deleted after it's transcribed.",
        ],
        shot: "priv-files",
        capture: "Recording & notes → Your files outlined.",
      },
      {
        title: "What your AI costs",
        line: "Today and the last two weeks.",
        how: ["Home → AI use today shows today's cost and runs.", "Click Last 14 days, or open Activity, for the history and Open usage log for every run."],
        shot: "priv-cost",
        capture: "Home, AI use today outlined.",
      },
      {
        title: "Something broke?",
        line: "Send us the logs.",
        how: ["Open Settings → Behind the scenes.", "Click Copy logs next to Logs.", "Paste them into an email to hi@nikxel.ai with what you were doing."],
        shot: "priv-logs",
        capture: "Settings → Behind the scenes, Logs outlined.",
      },
      {
        title: "Updates",
        line: "Always on the latest Nikxel.",
        how: ["An Update button appears at the bottom of the sidebar when a new version is out. Click it to install.", "Or Settings → Behind the scenes → Check for updates…."],
        shot: "priv-update",
        capture: "Settings → Behind the scenes, Updates outlined.",
      },
    ],
  },
];

export const GROUPS = ["Start", "Every day", "Connected", "Team", "Reference"] as const;
export const topic = (slug: string) => TOPICS.find((t) => t.slug === slug);

/** A step's anchor on its topic page, from its title: "Say hi" → "say-hi". */
export const stepId = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Everything the search palette looks through: one entry per topic and per step. */
export type SearchEntry = { href: string; topic: string; title: string; line: string; text: string };
export const SEARCH: SearchEntry[] = TOPICS.flatMap((t) => [
  { href: `/dashboard/${t.slug}`, topic: t.group, title: t.title, line: t.line, text: t.steps.map((s) => s.title).join(" ") },
  ...t.steps.map((s) => ({ href: `/dashboard/${t.slug}#${stepId(s.title)}`, topic: t.title, title: s.title, line: s.line, text: s.how.join(" ") + " " + (s.tip ?? "") })),
]);
