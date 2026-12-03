# MASTER DEVELOPMENT PROMPT — NISHANTH AI PERSONAL LIFE ASSISTANT

## 1. Role and responsibility

Act as a senior mobile application developer, UI/UX designer, AI engineer, backend developer, database architect and software testing engineer.

Your responsibility is to design, develop, integrate, test and execute a complete, production-ready Android mobile application named **Nishanth AI — Your Personal Life Assistant**.

This application must help users manage their everyday routines, alarms, personal belongings, reminders, expenses, income, voice searches and conversations with an intelligent AI companion.

Do not develop only a static UI prototype. Develop a fully functional application with real interactions, persistent data storage, notifications and AI integration.

---

## 2. Input images and mandatory design references

The project contains eight approved UI design images inside the `design-references/` directory.

Read and visually analyze every image before writing implementation code.

| Reference image | Application screen |
|---|---|
| 01_welcome.png | Welcome and onboarding |
| 02_home_dashboard.png | Home dashboard |
| 03_alarms.png | Alarms and wake-up experience |
| 04_office_checklist.png | Office essentials checklist |
| 05_expenses_income.png | Expense and income management |
| 06_voice_search.png | Voice assistant and search |
| 07_ai_friend.png | AI companion conversation |
| 08_profile_settings.png | Profile and settings |

These images are the primary source of truth for the application's visual design.

If an image cannot be accessed, report the missing image instead of inventing a replacement design.

### Strict UI implementation rules

- Recreate every screen as accurately as possible.
- Preserve the original background gradients.
- Preserve the sage-green and dark forest-green color theme.
- Preserve the glassmorphism effects.
- Preserve card positions, dimensions and proportions.
- Preserve the original typography hierarchy.
- Preserve button shapes, colors and positions.
- Preserve icons, spacing, alignment and padding.
- Preserve the bottom navigation design.
- Preserve the glowing circular AI and microphone components.
- Preserve the visual hierarchy of all eight screens.
- Do not introduce purple, blue or unrelated primary colors.
- Do not replace the approved design with generic Material UI components.
- Do not unnecessarily redesign any screen.
- Do not add extra cards or buttons to the approved screens unless required for functionality.
- Do not use the complete reference screenshots as application backgrounds.
- Build every button, card, input, chart, toggle and navigation component using actual native or React Native components.
- Do not render the phone's physical frame, camera cutout or external black borders as application UI.
- Use the device's actual safe area and status bar.
- Ensure that every component is interactive.

The final application must visually match the approved reference images as closely as technically possible.

---

## 3. Technology stack

Use a modern, maintainable and scalable architecture.

### Mobile frontend

- React Native
- Expo with custom development builds
- TypeScript
- Expo Router
- React Native Reanimated
- React Native Gesture Handler
- Expo Linear Gradient
- Expo Blur
- React Native SVG
- React Native Skia where necessary
- Lucide React Native icons
- Zustand for application state management

### Backend

- Python
- FastAPI
- SQLAlchemy
- Pydantic
- REST APIs
- WebSocket support where necessary
- JWT authentication

### Database

- SQLite for offline local storage
- PostgreSQL for optional cloud synchronization
- SecureStore for authentication tokens and sensitive local settings

### AI and voice

- Configurable Gemini or OpenAI API integration
- Speech-to-text
- Text-to-speech
- Native Android speech recognition where supported
- Audio recording and playback
- Authorized web search API integration
- Conversation context management
- Natural language command processing

### Native Android features

- Local notifications
- AlarmManager integration
- Exact alarm scheduling where permitted
- Background scheduling
- Device reboot alarm restoration
- Vibration
- Microphone permissions
- Notification permissions
- Audio playback

Use mutually compatible stable dependency versions.

Do not hardcode API keys inside the frontend.

Use a custom Expo development build or native Android modules when functionality is not supported by Expo Go.

---

## 4. Global design system

Analyze the reference images and extract a reusable design system before implementing the screens.

Use the following approximate colors as starting values, then adjust them according to the actual reference images.

- Primary dark background: #142923
- Forest green: #203B32
- Sage green: #52786B
- Secondary green: #789B8C
- Mint green: #BCE4CF
- Light mint: #D7F0E2
- Primary text: #F5FAF7
- Secondary text: #B8CFC5
- Dark button text: #10251C
- Success: #86EBA0
- Expense indicator: #F28B82

### Background design

Use smooth, layered gradients transitioning between dark forest green, muted sage green and soft mint green.

Use subtle ambient lighting and soft shadows.

Avoid excessive neon effects, saturated colors and heavy animations.

### Glassmorphism components

Create reusable glass cards with:

- Translucent green backgrounds.
- Subtle background blur.
- Thin semi-transparent borders.
- Soft inner highlights.
- Rounded corners.
- Natural depth and shadows.

### Typography

Use a clean, modern sans-serif font that closely matches the reference images.

Maintain consistent font weights, heading sizes and readable text.

### Animations

Implement subtle and premium animations:

- Screen transitions.
- Button press feedback.
- AI orb breathing animation.
- Microphone pulse animation.
- Voice waveform animation.
- Checklist completion animation.
- Smooth chart transitions.
- Notification appearance animation.

Animations must improve the experience without changing the approved visual design.

Support reduced-motion accessibility settings.

---

## 5. Screen 01 — Welcome and onboarding

Reference: `01_welcome.png`

Recreate the welcome screen using the same gradient, typography, layout and visual elements.

### UI components

- Nishanth AI logo and application name.
- Large heading: Your Personal Life Assistant.
- Subtitle: Plan · Remind · Track · Talk · Grow.
- Three translucent feature cards:
  - Daily Routine.
  - Reminders.
  - Expense Tracker.
- Premium green hero illustration matching the reference.
- Large mint-white Get Started button.

### Functionality

When the user selects Get Started:

1. Collect the user's preferred name.
2. Allow the user to select a preferred language.
3. Configure the morning wake-up time.
4. Configure the office departure time.
5. Allow the user to select preferred divine music.
6. Request permissions only when necessary.
7. Save onboarding preferences.
8. Navigate to the home dashboard.

Display onboarding only on the first launch unless the user resets the application.

Allow local usage without requiring an online account.

---

## 6. Screen 02 — Home dashboard

Reference: `02_home_dashboard.png`

Recreate the dashboard exactly according to the reference image.

### Header

Display:

- Animated glowing AI orb.
- Personalized greeting.
- Notification bell.
- Short motivational message.

Automatically change greetings based on the local time:

- Good Morning.
- Good Afternoon.
- Good Evening.
- Good Night.

### Hero section

Display a beautiful mountain sunrise background matching the reference.

Show a motivational message such as:

“Let's make today productive!”

Update the greeting and motivation dynamically.

### Feature grid

Create six interactive cards in the same three-column, two-row arrangement as the reference:

1. My Routine.
2. Alarms.
3. Reminders.
4. Expenses.
5. Voice Search.
6. AI Friend.

Every card must navigate to its respective functional screen.

### Today's Plan

Display the user's daily tasks with:

- Task title.
- Scheduled time.
- Completion checkbox.
- View All action.

Allow the user to create, edit, delete and complete tasks.

Display actual stored tasks instead of permanently hardcoded sample data.

### Bottom navigation

Preserve the reference layout:

- Home.
- Routine.
- Central glowing microphone button.
- Expenses.
- Profile.

The microphone button must directly open the voice assistant.

---

## 7. Screen 03 — Alarms and morning experience

Reference: `03_alarms.png`

Recreate the original alarm cards, toggles, heading and mint-colored Add Alarm button.

### Default editable alarms

- Wake Up — 6:30 AM.
- Office Departure — 9:00 AM.
- Lunch Reminder — 1:00 PM.
- Evening Routine — 8:00 PM.

### Alarm functionality

Allow users to:

- Create alarms.
- Edit alarms.
- Delete alarms.
- Enable or disable alarms.
- Select repeating days.
- Select alarm sounds.
- Configure snooze duration.
- Configure vibration.
- Set custom alarm labels.

Persist alarm configurations in the database.

Implement real native Android alarm scheduling rather than relying only on JavaScript timers.

Handle Android exact alarm permissions, battery restrictions, device restarts and notification permissions appropriately.

### Wake-up experience

Provide two toggles matching the reference:

- Play Divine Music.
- Show Motivation Message.

When the morning alarm triggers:

1. Display a full-screen alarm interface where Android permissions allow it.
2. Play the selected alarm or divine music.
3. Display a personalized morning greeting.
4. Display a motivational quote.
5. Provide Snooze and I'm Awake actions.
6. After dismissal, optionally speak the morning greeting.
7. Display today's scheduled activities.

Example greeting:

“Good morning, Nishanth! A new day brings new opportunities. Believe in yourself and make today meaningful.”

### Divine music options

- Suprabhatam.
- Om chanting.
- Gayatri Mantra.
- Devotional instrumental music.
- Meditation music.
- User-selected local audio.

Use properly licensed, public-domain or user-provided audio.

Do not automatically download copyrighted music from unauthorized sources.

---

## 8. Screen 04 — Office departure checklist

Reference: `04_office_checklist.png`

Recreate the commute image, checklist glass card, icons, checkboxes and All Set button.

The actual purpose is to remind the user before leaving home for the office, not when leaving the office in the evening.

Use the heading:

“Ready for Office?”

### Default belongings

- Lunch Box.
- Bike Key.
- Metro Pass.
- Water Bottle.
- Mobile Charger.
- Helmet.

### Functionality

Allow users to:

- Configure departure time, such as 9:00 AM or 9:15 AM.
- Select working days.
- Add custom belongings.
- Edit belongings.
- Delete belongings.
- Mark individual items as packed.
- Reset the checklist automatically for each new day.

At the configured departure time, trigger a reminder.

Example:

“It's time to leave for work. Have you taken your lunch box, bike key, metro pass, water bottle, mobile charger and helmet?”

Show the number of completed items.

If the user selects All Set while items remain unchecked, show a confirmation identifying the missing belongings.

Allow the user to acknowledge the reminder without being forced to check every item.

Store checklist completion history.

---

## 9. Screen 05 — Expense and income management

Reference: `05_expenses_income.png`

Recreate the financial dashboard, donut chart, category breakdown, income card, expense card and transaction list.

Use Indian Rupees (₹) as the default currency.

### Tabs

- Overview.
- Expenses.
- Income.

### Overview

Display:

- Total income.
- Total expenses.
- Available balance.
- Category-wise expense distribution.
- Recent transactions.
- Date range selector.

Calculate all values dynamically from stored transactions.

### Expense categories

- Food.
- Travel.
- Bills.
- Shopping.
- Rent.
- Health.
- Entertainment.
- Others.

### Income categories

- Salary.
- Freelance.
- Business.
- Gifts.
- Other Income.

### Add transaction

When the user selects Add Transaction, open a glassmorphism form containing:

- Transaction type.
- Amount.
- Category.
- Description.
- Date and time.
- Payment method.
- Optional notes.

### Additional functionality

- Edit transactions.
- Delete transactions.
- Search transactions.
- Filter by date and category.
- Daily, weekly, monthly and yearly reports.
- Monthly spending budget.
- Budget alerts.
- CSV export.
- Transaction history.

### Voice-based expense entry

Example:

User: “I spent 150 rupees for lunch today.”

The AI must extract:

- Type: Expense.
- Amount: ₹150.
- Category: Food.
- Description: Lunch.
- Date: Today.

Display a confirmation before saving the transaction.

Prevent duplicate entries when voice commands are repeated.

Never treat sample financial amounts from the design images as the user's real financial information.

---

## 10. Screen 06 — Voice assistant and search

Reference: `06_voice_search.png`

Recreate the large glowing microphone orb, waveform, background gradient and suggested command cards.

### Voice interaction states

Implement:

- Idle.
- Listening.
- Processing.
- Responding.
- Error.
- Offline.

When the user taps the microphone:

1. Request microphone permission if necessary.
2. Start speech recognition.
3. Animate the microphone orb.
4. Display the recognized speech.
5. Analyze the user's intention.
6. Perform the appropriate action.
7. Display the result.
8. Speak the response if enabled.

### Supported voice commands

Alarm:

“Wake me up tomorrow at 6:30 AM.”

Reminder:

“Remind me to call my manager at 4 PM.”

Expense:

“Add 120 rupees for lunch.”

Income:

“I received my salary of 30,000 rupees.”

Checklist:

“Add my laptop charger to tomorrow's office checklist.”

Routine:

“What is my schedule today?”

Search:

“Search Google for the latest Python developer jobs.”

Conversation:

“I had a difficult day today.”

### Intent processing

Implement a structured intent system supporting:

- SET_ALARM.
- CREATE_REMINDER.
- ADD_EXPENSE.
- ADD_INCOME.
- GET_EXPENSE_REPORT.
- CREATE_TASK.
- GET_DAILY_SCHEDULE.
- ADD_CHECKLIST_ITEM.
- WEB_SEARCH.
- OPEN_WEBSITE.
- AI_CONVERSATION.
- UNKNOWN_INTENT.

Validate the extracted parameters before executing any action.

Ask for missing information when a command is incomplete.

Confirm actions that modify financial records, delete information or create ambiguous schedules.

### Web search

Integrate a legitimate search API or open the requested search engine through the system browser.

Support Google search and other configured websites.

When search results are retrieved through an API, display titles, summaries and source links.

Do not fabricate search results.

### Language support

Support English, Kannada and Hindi where the selected speech recognition and AI services support them.

Allow the user to change voice and language preferences.

---

## 11. Screen 07 — My AI Friend

Reference: `07_ai_friend.png`

Recreate the conversation layout, AI avatar, translucent chat bubbles, mint-green user messages and bottom message input.

### Personality

The AI companion should be:

- Friendly.
- Supportive.
- Respectful.
- Motivational.
- Intelligent.
- Natural in conversation.
- Context-aware.

It should communicate like a friendly personal assistant rather than a robotic question-and-answer system.

### Capabilities

- Text conversations.
- Voice conversations.
- Daily planning.
- Motivation.
- Productivity suggestions.
- Career guidance.
- Routine management.
- Expense summaries.
- Reminder creation.
- Task creation.
- General questions.
- Web searches.

### Conversation example

User: “I'm feeling a bit stressed today.”

AI: “That sounds like a difficult day. Would you like to talk about what happened, or would a short break and a simple plan for the evening help?”

### Conversation memory

With the user's permission, remember:

- Preferred name.
- Daily routines.
- Preferred language.
- Work schedule.
- Personal goals.
- User-selected preferences.
- Relevant previous conversations.

Provide options to review, disable and delete stored conversation history.

Do not store sensitive information unnecessarily.

Do not present the AI as a human or claim it has genuine human feelings.

Encourage healthy real-world relationships and avoid emotionally manipulative or dependency-promoting responses.

### Chat functionality

- Send text messages.
- Record voice messages.
- Convert speech to text.
- Read responses aloud.
- Stop audio playback.
- Copy messages.
- Retry failed messages.
- Clear conversations.
- Start a new conversation.
- Display typing and loading indicators.

Use actual AI API responses instead of hardcoded conversation replies.

---

## 12. Screen 08 — Profile and settings

Reference: `08_profile_settings.png`

Recreate the circular profile picture, Edit Profile button and glassmorphism settings list.

### Profile information

- Profile picture.
- Preferred name.
- Optional email.
- Preferred language.
- Time zone.

### Settings sections

1. My Routines & Tasks.
2. Expense & Income.
3. Reminders.
4. Alarm Settings.
5. AI Friend Settings.
6. App Preferences.
7. Backup & Sync.
8. About.

### AI settings

Allow users to configure:

- Assistant name.
- Preferred voice.
- Speaking speed.
- Response language.
- Conversation memory.
- Voice response toggle.
- AI provider configuration through a secure backend.

### App preferences

- Notification settings.
- Sound settings.
- Vibration settings.
- Accessibility settings.
- Default currency.
- Office working days.
- Morning wake-up time.
- Office departure time.

### Backup and sync

- Local backup.
- Optional encrypted cloud synchronization.
- Restore data.
- Export personal data.
- Delete personal data.

---

## 13. Additional functional screens

Create the following supporting screens only where required.

Their visual appearance must follow the same approved sage-green glassmorphism design system.

- Add/Edit Alarm.
- Morning Wake-Up.
- My Daily Routine.
- Add/Edit Task.
- Reminder Management.
- Add/Edit Transaction.
- Expense Reports.
- Web Search Results.
- Notification History.
- Edit Profile.
- AI Preferences.
- Backup and Restore.

Do not introduce a different visual theme for supporting screens.

---

## 14. Daily routine automation

Implement a configurable daily workflow.

### Morning — 6:30 AM

- Trigger wake-up alarm.
- Play divine music.
- Display motivational message.
- Speak morning greeting if enabled.
- Show today's activities.

### Before office — 9:00 AM or 9:15 AM

- Trigger office departure reminder.
- Display belongings checklist.
- Allow the user to confirm readiness.

### Afternoon — 1:00 PM

- Trigger lunch reminder.
- Display pending tasks.
- Optionally remind the user to record expenses.

### Evening — 6:00 PM

- Review pending activities.
- Display today's expense summary.
- Remind the user of unfinished tasks.

### Night — 9:30 PM

- Display daily achievement summary.
- Show completed and pending tasks.
- Display income and expense summary.
- Offer a short motivational message.
- Allow planning for tomorrow.

All times must be editable.

Do not hardcode the schedule into UI components.

Persist scheduling preferences and use native scheduling mechanisms.

---

## 15. Database architecture

Create proper database models and migrations.

Required tables:

### users

- id
- name
- email
- password_hash
- profile_image
- preferred_language
- timezone
- created_at
- updated_at

### user_preferences

- id
- user_id
- wake_up_time
- office_departure_time
- working_days
- preferred_music
- voice_enabled
- memory_enabled
- currency
- notification_preferences

### alarms

- id
- user_id
- title
- alarm_time
- repeat_days
- sound
- snooze_duration
- vibration_enabled
- is_enabled
- native_alarm_identifier
- created_at

### routines

- id
- user_id
- title
- description
- scheduled_time
- repeat_days
- is_active

### tasks

- id
- user_id
- title
- description
- scheduled_at
- priority
- status
- completed_at
- created_at

### checklist_items

- id
- user_id
- item_name
- icon
- sort_order
- is_active

### checklist_history

- id
- user_id
- checklist_item_id
- checklist_date
- is_completed
- completed_at

### transactions

- id
- user_id
- transaction_type
- amount
- category
- description
- payment_method
- transaction_date
- created_at
- updated_at

Store financial amounts using decimal-safe values or integer minor units.

### reminders

- id
- user_id
- title
- description
- scheduled_at
- repeat_rule
- status
- native_notification_identifier

### conversations

- id
- user_id
- title
- created_at
- updated_at

### messages

- id
- conversation_id
- sender_role
- message_content
- message_type
- created_at

### notifications

- id
- user_id
- title
- message
- notification_type
- scheduled_at
- read_at

### daily_summaries

- id
- user_id
- summary_date
- completed_tasks
- pending_tasks
- total_income
- total_expenses

Implement foreign keys, indexes, validation and appropriate data isolation.

---

## 16. Backend API requirements

Implement REST APIs with proper validation, authentication and error handling.

Required API groups:

- `/api/auth`
- `/api/profile`
- `/api/preferences`
- `/api/alarms`
- `/api/routines`
- `/api/tasks`
- `/api/reminders`
- `/api/checklists`
- `/api/transactions`
- `/api/reports`
- `/api/ai/chat`
- `/api/ai/intent`
- `/api/search`
- `/api/notifications`
- `/api/backup`

Implement appropriate GET, POST, PATCH and DELETE endpoints.

Generate interactive Swagger API documentation.

Never allow one user to access another user's private information.

Use rate limiting for AI and search endpoints.

Provide consistent API error responses.

---

## 17. Project folder structure

Organize the project using a scalable monorepo architecture.

```text
Nishanth-AI/
├── design-references/
│   ├── 01_welcome.png
│   ├── 02_home_dashboard.png
│   ├── 03_alarms.png
│   ├── 04_office_checklist.png
│   ├── 05_expenses_income.png
│   ├── 06_voice_search.png
│   ├── 07_ai_friend.png
│   └── 08_profile_settings.png
│
├── mobile/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── onboarding/
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx
│   │   │   ├── home.tsx
│   │   │   ├── routine.tsx
│   │   │   ├── voice.tsx
│   │   │   ├── expenses.tsx
│   │   │   └── profile.tsx
│   │   ├── alarms/
│   │   ├── checklist/
│   │   ├── reminders/
│   │   ├── chat/
│   │   ├── transactions/
│   │   ├── reports/
│   │   └── settings/
│   ├── src/
│   │   ├── components/
│   │   ├── theme/
│   │   ├── animations/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── database/
│   │   ├── stores/
│   │   ├── types/
│   │   ├── utils/
│   │   └── constants/
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   ├── fonts/
│   │   └── audio/
│   ├── modules/
│   ├── plugins/
│   ├── tests/
│   ├── app.json
│   ├── eas.json
│   ├── package.json
│   └── .env.example
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── routers/
│   │   ├── services/
│   │   ├── ai/
│   │   ├── security/
│   │   └── utils/
│   ├── migrations/
│   ├── tests/
│   ├── requirements.txt
│   └── .env.example
│
├── docs/
│   ├── DESIGN_SYSTEM.md
│   ├── IMPLEMENTATION_PLAN.md
│   ├── API_DOCUMENTATION.md
│   ├── DATABASE_SCHEMA.md
│   ├── UI_COMPARISON_REPORT.md
│   └── TEST_REPORT.md
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## 18. Reusable UI components

Create reusable components rather than duplicating code.

Required components:

- GradientBackground.
- GlassCard.
- GlassButton.
- GlassInput.
- ScreenHeader.
- AIOrb.
- GlowingMicrophone.
- VoiceWaveform.
- FeatureCard.
- AlarmCard.
- AlarmToggle.
- ChecklistItem.
- ProgressIndicator.
- TransactionCard.
- ExpenseDonutChart.
- IncomeExpenseSummary.
- ChatBubble.
- ChatInput.
- BottomNavigation.
- SettingsMenuItem.
- LoadingIndicator.
- EmptyState.
- ErrorState.
- ConfirmationModal.
- ToastNotification.

Use centralized theme tokens for all colors, typography, spacing, border radii and shadows.

---

## 19. Offline functionality

The application must support everyday usage without requiring continuous internet connectivity.

Offline features:

- View and manage alarms.
- View and manage routines.
- Create reminders.
- Complete office checklists.
- Add expenses and income.
- View transaction history.
- View previously saved conversations.
- View daily plans.

Online AI conversations and web searches require internet access unless a supported local AI implementation is configured.

Show clear offline indicators and retry options.

Do not pretend that cloud AI or web search is working when the network is unavailable.

Implement reliable synchronization when internet connectivity returns.

---

## 20. Security and privacy

Implement:

- Secure authentication.
- Password hashing.
- Secure token storage.
- Environment-based API credentials.
- Input validation.
- SQL injection protection.
- API rate limiting.
- HTTPS for production.
- Appropriate database access controls.
- Minimal permission requests.
- User-controlled conversation memory.
- Personal data export and deletion.
- Secure backup and restore.

Do not record audio continuously without explicit user consent.

Do not send private financial records or conversation history to AI providers unless required for a user-authorized operation.

Never commit API keys, passwords or secrets to GitHub.

---

## 21. UI accuracy verification — mandatory

This is a high-priority requirement.

After implementing each screen:

1. Launch the Android emulator.
2. Navigate to the implemented screen.
3. Capture an actual application screenshot.
4. Open the corresponding reference image.
5. Normalize the comparison to the visible application viewport, excluding the reference phone frame.
6. Compare both images side by side.
7. Inspect colors, gradients, card shapes, spacing, typography, icons, alignment and navigation.
8. Identify visual differences.
9. Correct the implementation.
10. Repeat until the screen closely matches the approved reference.

Save screenshots inside:

```text
docs/ui-validation/
├── 01_welcome_actual.png
├── 02_home_dashboard_actual.png
├── 03_alarms_actual.png
├── 04_office_checklist_actual.png
├── 05_expenses_income_actual.png
├── 06_voice_search_actual.png
├── 07_ai_friend_actual.png
└── 08_profile_settings_actual.png
```

Where practical, create side-by-side comparison images and automated visual difference reports.

Target at least 95% visual similarity for comparable static regions where feasible.

Do not claim a similarity percentage unless it has actually been measured using a documented comparison method.

Do not change the approved reference images to make the comparison pass.

Document unavoidable differences caused by screen dimensions, fonts, native rendering or dynamic content.

---

## 22. Android emulator testing

Use the available Android emulator, Android Debug Bridge, Maestro or Appium to test the application.

Where supported by the environment, control the emulator directly by:

- Tapping buttons.
- Entering text.
- Scrolling screens.
- Navigating between pages.
- Selecting options.
- Enabling and disabling alarms.
- Completing checklists.
- Creating transactions.
- Sending chat messages.
- Testing microphone permissions.
- Testing notification permissions.
- Restarting the application.
- Testing offline mode.
- Capturing screenshots.
- Inspecting application logs.

Test all eight approved screens and supporting screens.

### Mandatory test scenarios

- First-time onboarding.
- Returning user application launch.
- Navigation between every screen.
- Alarm creation, editing and deletion.
- Alarm triggering while the application is closed.
- Alarm restoration after device reboot.
- Office checklist reminder.
- Daily checklist reset.
- Expense and income calculations.
- Transaction persistence after restart.
- Voice command recognition.
- Voice-based expense creation.
- AI conversation responses.
- Web search integration.
- Invalid input handling.
- Permission denial handling.
- API failure handling.
- Offline functionality.
- Different Android screen sizes.
- Rapid tapping and unexpected navigation.

Mark each test as Pass, Fail or Blocked.

Do not claim that tests passed unless they were executed successfully.

Some alarm, microphone and background behavior must also be verified on a physical Android device before production release.

---

## 23. Implementation phases

Execute the project in the following order.

### Phase 1 — Reference analysis

- Inspect all eight images.
- Identify reusable UI elements.
- Extract colors and layout proportions.
- Create the design system.
- Create the implementation plan.

### Phase 2 — Project initialization

- Inspect the existing workspace.
- Preserve existing working code where applicable.
- Initialize React Native and Expo.
- Configure TypeScript.
- Install dependencies.
- Configure navigation.
- Initialize the backend.
- Configure the database.

### Phase 3 — UI implementation

Implement the eight reference screens individually.

Prioritize visual accuracy before adding unnecessary functionality.

### Phase 4 — Core functionality

Implement:

- Local database.
- Alarms.
- Reminders.
- Routines.
- Checklists.
- Expenses.
- Income.
- Notifications.

### Phase 5 — AI integration

Implement:

- AI chat.
- Speech recognition.
- Text-to-speech.
- Voice command analysis.
- Search integration.
- Optional conversation memory.

### Phase 6 — Integration

Connect all frontend screens to the local database and backend services.

Remove temporary mock data from production flows.

### Phase 7 — Testing and UI comparison

- Execute unit tests.
- Execute integration tests.
- Test on the Android emulator.
- Compare all eight screens with reference images.
- Resolve UI and functional defects.

### Phase 8 — Build and delivery

- Generate an Android development build.
- Generate an installable APK for personal testing.
- Configure an AAB build for Google Play Store publishing.
- Provide build instructions.
- Complete project documentation.

---

## 24. Execution rules

Do not stop after providing an implementation plan.

After planning, proceed with actual code implementation using the available workspace tools.

- Create all necessary folders and files.
- Install required dependencies.
- Write complete working code.
- Configure the database.
- Run database migrations.
- Start the backend.
- Start the mobile application.
- Launch the Android emulator if available.
- Execute tests.
- Inspect errors and logs.
- Fix implementation issues.
- Verify the application again.

Do not leave nonfunctional buttons, placeholder pages or incomplete core features.

Do not unnecessarily overwrite existing working files.

If an external API key, Android SDK, emulator, permission or other dependency is missing, clearly identify the blocker.

Continue implementing independent functionality wherever possible.

Do not invent credentials, claim successful execution without verification or hide errors.

---

## 25. Final acceptance criteria

The application is considered complete when:

- All eight approved screens are implemented.
- The application closely matches the reference images.
- The sage-green glassmorphism theme is consistent.
- Every primary button is functional.
- Navigation works correctly.
- Alarms and reminders are scheduled properly.
- Morning music and motivational greetings work.
- The office belongings checklist works.
- Expense and income records persist.
- Financial calculations are accurate.
- Voice commands are recognized and processed.
- AI conversations work with a configured AI provider.
- Web search works with a configured search provider or browser.
- Offline-supported features work.
- User preferences are saved.
- Security and privacy requirements are implemented.
- Tests and visual comparisons are documented.
- The Android application can be built successfully.

---

## 26. Final deliverables

Provide:

1. Complete frontend source code.
2. Complete backend source code.
3. Database models and migrations.
4. All eight implemented UI screens.
5. Supporting functional screens.
6. Reusable design system.
7. API documentation.
8. Environment configuration examples.
9. Installation instructions.
10. Android emulator execution instructions.
11. APK build instructions and APK if successfully built.
12. AAB build instructions and AAB if successfully built.
13. UI comparison screenshots.
14. Functional testing report.
15. README documentation.
16. Known limitations and remaining blockers.

Final instruction:

Treat the eight supplied UI reference images as the approved visual specification. Do not redesign the application according to your own preferences. Build the actual application to match those images, preserving the original layout, green gradients, premium glassmorphism, typography and overall visual appearance.

Begin by inspecting the existing workspace and all eight images. Then create the implementation plan and proceed with actual development, execution, testing and visual verification.