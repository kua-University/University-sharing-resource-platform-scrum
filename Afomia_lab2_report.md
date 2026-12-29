# Technical Laboratory Reflection: Version Control, SDLC Modeling, and Agile Execution

* **Student Name:** Afomia Simenew  
* **Student ID:** ETS0107/18   
* **Course:** Introduction to Software Engineering and Computing  
* **Institution:** Addis Ababa Science and Technology University (`kua-University`)  
* **Repository:** `University-sharing-resource-platform-scrum`  
* **Submission Date:** December 29, 2026  

---

## 1. Lab Scope & Personal Implementation Overview
This document captures my independent hands-on execution across the three core modules of Laboratory 02. Rather than treating each topic in isolation, I approached the exercises as an integrated software delivery pipeline moving from local source control and remote collaboration to system architecture modeling, automated static analysis, and iterative Agile backlog planning.

---

## 2. Detailed Breakdown of Executed Modules

### Module I: Distributed Version Control (Git & GitHub)
* **Environment & Identity Setup:** Configured global Git author metadata (`git config --global user.name` and `user.email`) and verified active settings via `git config --list` to ensure commit attribution matched my GitHub profile.
* **Repository Lifecycle & Feature Branching:** Initialized a clean local workspace (`mkdir my-first-repo && git init`), created baseline documentation (`README.md`), and linked it to a remote origin. To isolate changes safely, I branched off `main` using `git checkout -b feature-add-content`, pushed the branch remotely, and executed a full Pull Request (PR) review and merge cycle.
* **Conflict Simulation:** Intentionally created divergent edits to `README.md` across `main` and `feature-add-content` to practice diagnosing and resolving `<<<<<<< HEAD` merge conflict blocks locally.

### Module II: SDLC Visual Modeling & Static Code Analysis
* **UML Architecture Diagrams:** Using Draw.io, I translated three distinct system requirements into standardized Unified Modeling Language (UML) specifications:
  * *Use Case Diagram (Library Management System):* Mapped system boundaries separating external actors (`Member` and `Librarian`) from core operations (`Search Catalog`, `Borrow Book`, `Return Book`, and `Add Book`).
  * *Class Diagram (To-Do List Application):* Modeled `User` (`id`, `name`, `email`, `addTask()`, `removeTask()`) and `Task` (`id`, `description`, `isCompleted`, `markComplete()`) entities with a `1` to `0..*` ownership association.
  * *Activity Diagram (User Login Process):* Constructed a conditional control flow featuring start/end nodes, credential validation diamond logic, dashboard routing, and an error-handling feedback loop.
* **Automated Linting with ESLint:** Initialized a Node.js project (`npm init -y`), installed ESLint locally (`npm install eslint --save-dev`), and configured rules via `npx eslint --init`. I audited a poorly formatted JavaScript snippet (`sayhello`), resolved spacing, string concatenation, and camelCase naming violations using `npx eslint --fix`, and refactored it into clean production syntax (`sayHello`).

#### UML Diagram Artifacts
![Use Case Diagram](use_case_diagram.png)
![Class Diagram](class_diagram.png)
![Activity Diagram](activity_diagram.png)

### Module III: Agile Scrum Simulation & Sprint Planning
* **User Story Authoring:** Translated functional e-commerce requirements (authentication, catalog search, shopping cart, and order confirmation) into six granular user stories following the *"As a [role], I want [capability], so that [value]"* structure—for example: *"As a customer, I want to filter and search products by name, so that I can locate specific items without browsing the entire catalog."*
* **Backlog Prioritization & Task Decomposition:** Applied MoSCoW prioritization to rank high-value features, decomposed stories into technical subtasks (UI form layout, server-side input validation, database persistence, and unit testing), assigned story-point estimates, and tracked workflow states across a four-column board (`Backlog`, `To Do`, `In Progress`, `Done`).

---

## 3. Troubleshooting Log: Bottlenecks & Engineering Solutions

1. **GitHub Organization Access & File Upload Locks**
   * *Obstacle:* When attempting to push deliverables directly to the shared organization workspace (`kua-University`), GitHub blocked file creation and pushes with repository permission errors.
   * *Resolution:* Audited collaborator invitation states, confirmed write-level repository privileges, and verified that the target filename was explicitly defined prior to committing.
2. **Branch Divergence & Merge Marker Collisions**
   * *Obstacle:* Pulling remote updates while holding uncommitted or unmerged local edits on `feature-add-content` triggered non-fast-forward rejection errors and inline conflict markers.
   * *Resolution:* Adopted a strict pre-branch sync routine (`git checkout main` followed by `git pull origin main`) before creating new branches, and manually reconciled conflicting lines before staging (`git add`) and finalizing the merge commit.
3. **ESLint CLI Initialization & Environment Dependencies**
   * *Obstacle:* Running `npx eslint --init` in an empty directory failed due to a missing `package.json` manifest and unconfigured module resolution settings.
   * *Resolution:* Bootstrapped the workspace with `npm init -y` first, selected CommonJS/browser environment presets during interactive setup, and verified rule enforcement on a standalone test script.
4. **Over-Scoped User Stories & Effort Estimation Variance**
   * *Obstacle:* Initial user stories combined multiple user flows (such as registration, login, and password recovery) into a single card, making time estimation unreliable.
   * *Resolution:* Split compound stories into single-responsibility deliverables and estimated subtasks individually by technical layer (frontend vs. validation vs. database).

---

## 4. Reflection & Synthesis
Working through all three modules sequentially highlighted how modern software engineering controls risk at every stage: UML diagrams prevent architectural misunderstandings before code is written, linters enforce consistent syntax automatically, Git feature branches protect stable releases from broken code, and Agile sprints break complex systems into predictable, testable increments.
