# How I Built LearnForge — Claude Code Workflow

## What I was building

LearnForge is an LMS prototype built specifically to mirror the TeachersAI domain. The core problem: teachers waste time manually structuring training projects, defining courses, lessons, quizzes from scratch. The goal was to let AI handle the scaffolding so teachers focus on content, not structure.

The app has two role flows: Teacher (creates and assigns projects) and Learner (completes courses, takes quizzes, tracks progress). Same conceptual model as TeachersAI — Teacher = assessor, Learner = student.

## How I scoped it

Before writing any code I defined the domain types first — Teacher, Student, AssessmentProject, Course, Enrollment, QuizAttempt. This forced clarity on what the system actually does before Claude Code touched a component.

I wrote a CLAUDE.md at the start with non-negotiable rules:

- TypeScript strict, no any
- Server components by default, "use client" only when justified
- No component over 150 lines
- No business logic in components because logic goes in lib/ or server actions
- One task at a time, typecheck passes before next task

This meant Claude Code had constraints from the first prompt, not after things went wrong.

## How I kept quality high

After every Claude Code task: npm run typecheck && npm run lint before moving on. Nothing got committed with errors.

I caught Claude Code's mistakes at the boundaries not in the middle of generation. For example, the quiz engine initially had no resume functionality. A student who closed mid-quiz lost all progress. I caught this during manual testing, scoped a specific fix ("save progress after every answered question, resume from last unanswered index"), and sent that as a targeted prompt rather than "fix the quiz."

Hydration errors from localStorage/SSR mismatch — classic Next.js issue that Claude Code introduced by reading localStorage outside useEffect. Caught it, fixed it with a scoped prompt.

The pattern: **let Claude Code generate the structure, review the boundaries, fix with precision.**

## What I'd do differently on a production project

The UI works but needs a complete redesign pass to be more intuitive for teachers who aren't technical, better mobile experience, clearer progress indicators for learners.

More importantly: Right now the mock returns a fixed structure. With a real Anthropic API integration, I'd want to test that generated courses are pedagogically sound with correct number of lessons per duration, learning objectives that match the topic, quiz questions that actually test the right things. That's where the quality bar matters most for TeachersAI.

I'd also replace localStorage with Postgres from day one. The useProjects hook abstracts the data layer cleanly, so the swap is straightforward but in production you need persistence, multi-device sync, and school-level data isolation from the start.

## Stack

Next.js 15 App Router · TypeScript strict · Tailwind v3 · localStorage (mock persistence) · Anthropic API ready (mock responses, real integration next)
