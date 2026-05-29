# 🚀 Learn Run

![Learn Run Dashboard](./README-img.png)

**Are you tired of staring at dry, flat documentation?** Stop reading and start driving. **Learn Run** is your elite personal workspace that transforms your study materials into high-octane 3D arcade tracks. Mastery isn't about memorization; it's about reflexes. Jump into the driver's seat and race through your curriculum.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/) [![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://reactjs.org/) [![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-38B2AC?logo=tailwind-css)](https://tailwindcss.com/) [![Three.js](https://img.shields.io/badge/Three.js-0.183-black?logo=three.js)](https://threejs.org/) [![AI](https://img.shields.io/badge/AI-Groq_Llama_3.3-orange)](https://groq.com/)

---

## ✨ Why Choose Learn Run?

### 🏎️ High-Octane Learning
- **Study-as-you-Race**: Every turn you take is a concept you master.
- **Physical Memory**: Engage your motor skills and cognitive focus simultaneously for 2x retention.
- **Split-Second Decisions**: Answer concept-check questions mid-simulation to keep your speed up.
- **Dynamic Challenges**: No two tracks are the same; the environment builds itself around your data.
- **Visual Immersion**: Experience your study notes as a glowing, neon-lit procedural city.
- **Instant Feedback**: Know exactly where you're struggling the moment you hit a data-gate.
- **Adrenaline-Fueled Mastery**: High-speed racing keeps your brain in a state of "flow," making learning effortless.
- **Gamified Progression**: Unlock higher speeds and more complex tracks as you demonstrate mastery.

### 🧠 Intelligent Brain-Sync
- **AI-Driven Curriculum**: Powered by **Groq Llama-3.3** for lightning-fast material analysis.
- **Multi-Format Support**: Drop in your markdown, PDFs, or raw text and watch the track assemble.
- **Automated Summaries**: Complex blocks are distilled into punchy, race-ready evaluation nodes.
- **Procedural City-Gen**: Buildings and roads are generated mathematically—no bloated models.
- **Smart Token Buffers**: We clip your long streams to ensure the AI focus stays sharp.
- **Schema-Validated Logic**: Every question you see is strictly parsed for zero-error gameplay.
- **Cognitive Load Management**: The system dynamically adjusts racing difficulty based on your question accuracy.
- **Structural Mapping**: AI maps the hierarchical relationship of your notes into the physical layout of the city.

---

## 🛠️ Tech Stack

### 💻 Frontend & Simulation
- **Framework**: Next.js 16.2+ (App Router & Server Actions)
- **UI Engine**: React 19 (Concurrent Rendering & Server Components)
- **3D Graphics**: Three.js (Hardware-accelerated WebGL viewport)
- **Physics Engine**: Custom 60Hz Euler Integration (Vehicular position & rigid-body handling)
- **State Management**: Zustand (Global telemetry & engine frame tracking)
- **Styling**: Tailwind CSS v4 (Zero-runtime, custom high-energy neon design system)
- **Type Safety**: TypeScript 5 (Strict Mode configuration)
- **Animations**: Framer Motion & CSS Keyframes for smooth UI transitions

### ⚙️ Backend & Infrastructure
- **API Runtime**: Next.js Serverless Functions (Edge-compatible runtime)
- **Database**: Supabase (PostgreSQL with Realtime subscriptions)
- **Authentication**: Supabase Auth (Secure JWT-based session handling & middleware gates)
- **AI Engine**: Groq SDK (Llama 3.3 70B Versatile for JSON-to-Schema serialization)
- **Storage**: Supabase Storage (Asset & metadata persistence)
- **Hosting**: Vercel Edge Architecture (Globally distributed caching & routing)
- **Inference**: High-speed LLM processing via Groq's LPUs

---

## 📂 Project Structure

```text
learnrun/
├── public/                           # Static assets, icons, and branding
│   ├── ads/                          # Procedural building advertisements
│   ├── github.svg                    # Brand icons
│   └── icon.png                      # App favicon/icon
├── src/
│   ├── app/                          # Next.js App Router Core
│   │   ├── (app)/                    # Authenticated Main Route Group
│   │   │   ├── explore/              # Community notebooks overview
│   │   │   ├── workspace/[id]/       # Dynamic procedural simulation workspace
│   │   │   │   ├── game/             # Workspace-specific game logic
│   │   │   │   └── page.tsx          # Workspace entry point
│   │   │   ├── [username]/           # Public user profiles
│   │   │   ├── layout.tsx            # Main application shell
│   │   │   └── page.tsx              # Dashboard home
│   │   ├── api/                      # Remote System Edge Routing
│   │   │   ├── generate/             # AI processing (Groq/Llama)
│   │   │   ├── notebooks/            # Metadata list indexing
│   │   │   └── profile/              # Account summary handler
│   │   ├── game/[id]/                # Isolated sandbox loop processing
│   │   │   ├── actions.ts            # Server-side game actions
│   │   │   ├── game-utils.ts         # Simulation helper functions
│   │   │   ├── page.tsx              # Full-screen game view
│   │   │   └── use-game-session.ts   # Local session state hook
│   │   ├── globals.css               # Global theme tokens & keyframes
│   │   └── layout.tsx                # Context providers shell root
│   ├── components/                   # Visually Contained Interface Layer
│   │   ├── auth/                     # Session dialogs and login verification
│   │   ├── explore/                  # Search tools & track browsers
│   │   ├── game/                     # WebGL viewports, canvases, and HUDs
│   │   │   ├── hooks/                # Engine routines
│   │   │   │   ├── use-game-loop.ts  # The 60Hz heartbeat
│   │   │   │   ├── use-keyboard.ts   # Input binding system
│   │   │   │   ├── use-scene-sync.ts # Physics-to-WebGL bridge
│   │   │   │   └── use-three-setup.ts# Renderer & Camera config
│   │   │   ├── FeedbackToast.tsx     # Correct/Incorrect indicators
│   │   │   ├── ProgressHUD.tsx       # Velocity & Score overlay
│   │   │   ├── QuestionBar.tsx       # Cognitive interface
│   │   │   ├── ThreeCanvas.tsx       # Renderer container
│   │   │   └── TutorialDialog.tsx    # Onboarding instructions
│   │   ├── home/                     # Bento cards and data upload boxes
│   │   │   ├── hooks/                # File handlers and prompt interpolators
│   │   │   ├── Hero.tsx              # Landing hero section
│   │   │   ├── NotebookPreview.tsx   # Interactive card previews
│   │   │   ├── PromptBox.tsx         # AI input field
│   │   │   └── Shockwave.tsx         # Aesthetic background effects
│   │   ├── sidebar/                  # Responsive navigation rails
│   │   └── ui/                       # Strict structural primitives & tokens
│   │       ├── Card.tsx              # Glassmorphic containers
│   │       ├── Modal.tsx             # Animated overlays
│   │       ├── Notebook.tsx          # Study material views
│   │       └── Toast.tsx             # Notification system
│   ├── lib/                          # Execution Logic Drivers
│   │   ├── api/                      # Data transformation & session rules
│   │   ├── game/                     # Rigid body dynamics, worlds, and spaces
│   │   │   ├── three/                # Vehicular force & mesh paths
│   │   │   │   ├── building.ts       # Building generation logic
│   │   │   │   ├── car.ts            # Vehicle mesh assembly
│   │   │   │   ├── physics.ts        # Collision & Euler integration
│   │   │   │   ├── road.ts           # Grid matrix generation
│   │   │   │   └── scene.ts          # Environment assembly
│   │   │   ├── types.ts              # Game-specific domain types
│   │   │   └── world.ts              # Spatial coordinate logic
│   │   ├── constants/                # System base prompts & badges
│   │   ├── supabase/                 # Client/Server storage initializers
│   │   └── types.ts                  # Central domain dataset parameters
│   └── providers/                    # Global state slice providers
├── .env.example                      # Template for environment variables
├── package.json                      # Operational manifest metadata
├── tailwind.config.ts                # Tailwind design utility configurations
└── tsconfig.json                     # TypeScript compiler configuration
```

---

## 🚀 Jump In

### Prerequisites
- **Node.js**: v18.x or higher (LTS recommended)
- **Git**: For source control and cloning
- **Supabase Account**: A free project for your data and auth ([supabase.com](https://supabase.com/))
- **Groq API Key**: For lightning-fast Llama-powered track generation ([groq.com](https://console.groq.com/))

### Installation

1. **Clone the track**:
   ```bash
   git clone https://github.com/yashthorat7/learnrun.git
   cd learnrun
   ```

2. **Fuel up**:
   ```bash
   npm install
   ```

3. **Ignition (Environment)**: Create a `.env.local` file in the root directory and add your credentials:
   ```env
   # Supabase Setup
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_public_token
   SUPABASE_SERVICE_ROLE_KEY=your_secure_service_role_key

   # AI Intelligence
   GROQ_API_KEY=gsk_your_groq_api_key_here
   ```

### Start Racing

1. **Launch the development server**:
   ```bash
   npm run dev
   ```

2. **Access the application**:
   Open `http://localhost:3000` in your secure browser interface.

3. **Begin Mastery**:
   Upload your first Markdown or PDF study file to the dashboard to watch your curriculum transform into a 3D city.

---

## 🧩 The Core Loop: Study-as-you-Race

### 💡 1. Upload & Neural Analysis
You drop your study material (Markdown, PDF, or Text) into the **Neural Intake**. The **Groq-powered engine** immediately performs a deep semantic scan, breaking your material into high-priority learning nodes and evaluation checkpoints. It doesn't just summarize; it architecturally maps the data for spatial conversion.

### 🏗️ 2. Procedural City Assembly
Our engine doesn't wait for manual level design. It mathematically generates a 3D city track using custom $O(N)$ algorithms. Every building, window layout, and road matrix is derived from the complexity of your data. The track is built on the fly—zero loading times for even the most massive curricula.

### 🏎️ 3. High-Speed Simulation
Drive your high-performance vehicle through the urban environment using a custom 60Hz physics engine. As you hit **Data-Gates**, the simulation triggers "Cognitive Pit Stops." The game slows, a concept evaluation appears, and you must answer correctly to maintain your speed. Drift through modules and blast through correct answers to achieve "Mastery State."

### 📈 4. Mastery Telemetry
Your performance is tracked with millisecond precision. We don't just show you a raw score; we show you your "Cognitive Velocity"—exactly which sections of your curriculum you're "drifting" through and where you're stalling. Use this telemetry to refine your racing line and your brain's retention.

---

## 🏗️ Detailed Component Breakdown

### 🎮 The Simulation Sandbox
- **`ThreeCanvas.tsx`**: The WebGL portal. It handles responsive viewport scaling, lighting rigs, and camera state transitions between driving and evaluation modes.
- **`useGameLoop.ts`**: The heartbeat of the engine. It runs at a fixed operational tick to ensure physics consistency regardless of frame rate.
- **`car-physics.ts`**: Handles tire traction, suspension dampening, and velocity forces using Euler integration for a realistic arcade feel.
- **`road.ts`**: Procedurally generates the road network, ensuring that "Data-Gates" are placed at optimal intervals for learning retention.

### 🧠 The Intelligence Layer
- **`generate/route.ts`**: The AI proxy. It orchestrates the flow between user data and the Groq inference engine, ensuring that questions are challenging and contextually accurate.
- **`transformers.ts`**: Handles the heavy lifting of turning raw character streams into the structured JSON nodes that the game engine expects.
- **`QuestionBar.tsx`**: A high-speed UI overlay designed for minimal distraction while providing maximum clarity during cognitive pit stops.

### 🎨 The Interface Shell
- **`BentoGrid`**: An irregular dashboard layout that draws focus intuitively toward primary prompt configurations and text generation fields.
- **`ProgressHUD.tsx`**: A fixed-position overlay that renders your "Cognitive Speed," score multipliers, and session progression in real-time.
- **`Shockwave.tsx`**: Provides atmospheric depth using CSS-driven background effects that react to your racing performance.

---

## 📡 API Reference

### 🧠 Core Creation Engine

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/generate` | Transforms source payloads and multi-format document streams into clean, validated structural curriculum trees using Groq Llama-3.3. | **Yes** |

### 📂 Workspace Registry

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/notebooks` | Pulls meta indices and curriculum block components owned by the authenticated account profile. | **Yes** |

### 📊 Telemetry Management

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/profile` | Yields compiled operational logs, activity matrices, and unlocked milestone rewards. | **Yes** |

---

## 🛡️ Security & Privacy
- **Stateless Edge Execution**: Backend calls are processed concurrently within stateless Vercel Edge nodes, ensuring your IP and sensitive data are never exposed to external platform protective layers.
- **JWT Session Isolation**: Every database query is strictly gated by Supabase RLS (Row-Level Security), ensuring you only ever see your own learning data.
- **Token Sanitization**: AI inputs are stripped of sensitive metadata and buffered to protect the LLM context window from corruption.

---

### ❤️ Developed By
### 👨‍💻 **Yash Thorat**

Feel free to suggest improvements, or report issues!

⭐ **Don't forget to star this repository if you find it useful!**
