# LABORATORY REPORT
## Introduction to Software Engineering and Computing

**Institution:** Addis Ababa Science and Technology University  
**Course:** Introduction to Software Engineering and Computing  
**Laboratory Topics:** Version Control Systems, Software Engineering Tools and SDLC, and Agile Methodology  
**Date:** December 2026

---

# 1. Introduction

Software engineering involves applying systematic methods, tools, and principles to the development, maintenance, and management of software systems. Understanding software engineering requires both theoretical knowledge and practical experience with development tools, project organization, system design, and collaboration.

This laboratory work focuses on three important areas of software engineering: Version Control Systems, Software Engineering Tools and the Software Development Life Cycle (SDLC), and Agile Methodology.

The exercises provide practical experience in using Git and GitHub for version control, designing software systems using Unified Modeling Language (UML), working with modern code editors and linters, and applying Agile principles through sprint planning and task management.

The laboratory activities aim to develop technical skills, improve problem-solving abilities, and establish a better understanding of the processes involved in developing and managing software projects.

# 2. Objectives

The general objectives of the laboratory exercises are:

1. To understand the fundamental concepts and importance of software engineering.
2. To gain practical experience using Git and GitHub for version control and project management.
3. To learn how to create repositories, track changes, manage branches, and collaborate through pull requests.
4. To understand the major phases of the Software Development Life Cycle.
5. To develop skills in representing software systems using UML diagrams.
6. To explore modern code editors and understand the importance of code quality tools.
7. To understand the principles and practices of Agile software development.
8. To gain experience in writing user stories, prioritizing tasks, estimating effort, and planning sprints.
9. To identify common challenges in software development and develop appropriate solutions.

# 3. Laboratory Activities and Practical Implementation

## 3.1. Version Control Systems: Introduction to Git and GitHub

### 3.1.1. Overview

Version control is an essential part of software development because it allows developers to record changes, maintain project history, and manage different versions of files.

Git is a distributed version control system that enables developers to track changes in source code and work with different branches. GitHub is a web-based platform that hosts Git repositories and provides collaboration features.

### 3.1.2. Activities Performed

The following activities were completed:

- Configuring Git with a username and email address.
- Verifying Git configuration using terminal commands.
- Creating and initializing a local repository.
- Creating and editing README files.
- Checking repository status.
- Staging files using Git commands.
- Committing changes with meaningful commit messages.
- Creating a GitHub repository.
- Connecting a local repository to a remote GitHub repository.
- Pushing local changes to GitHub.
- Creating and switching between branches.
- Making changes within feature branches.
- Creating pull requests.
- Reviewing and merging pull requests.
- Exploring the process of identifying and resolving merge conflicts.

### 3.1.3. Challenges Encountered

Several challenges were experienced while working with Git and GitHub.

**Understanding Git commands:** Learning the correct sequence of commands such as `git add`, `git commit`, `git push`, and `git pull` required practice. Some commands perform similar-looking operations but have different purposes.

**Repository configuration:** Connecting local repositories to remote GitHub repositories required attention to repository URLs, branch names, and authentication.

**Branch management:** Understanding how branches work and how changes move between branches was initially challenging.

**Pull requests and merging:** Reviewing changes and understanding the merging process required familiarity with GitHub's collaboration interface.

**Merge conflicts:** Conflicts can occur when different changes affect the same section of a file. Understanding how to identify and resolve such conflicts is an important part of version control.

### 3.1.4. Solutions and Lessons Learned

These challenges were addressed through practical command execution, careful verification of repository status, and repeated interaction with GitHub.

The exercise demonstrated that version control is important for maintaining project history, preventing accidental loss of changes, and supporting organized software development.

It also highlighted the importance of meaningful commit messages, proper branch management, and reviewing changes before merging them into the main development branch.

---

## 3.2. Software Engineering Tools and Software Development Life Cycle (SDLC)

### 3.2.1. Overview

The Software Development Life Cycle is a structured process used to develop and maintain software systems. It provides a systematic approach to understanding requirements, designing solutions, implementing software, testing functionality, deploying applications, and maintaining them.

The laboratory also introduced Unified Modeling Language (UML), which provides graphical representations of software systems and their behavior.

### 3.2.2. Understanding UML

Three major UML diagrams were explored.

**A. Use Case Diagram**

A use case diagram represents the interactions between users (actors) and the functions provided by a system.

A Library Management System was used as the scenario.

The diagram included:

- Actors: Librarian and Member.
- Use cases: Borrow Book, Return Book, Search Catalog, and Add Book.

The main challenge was understanding how actors interact with system functions and how to establish the correct relationships between them.

**B. Class Diagram**

A class diagram represents the structural organization of a software system through classes, attributes, methods, and relationships.

A To-Do List Application was used as the scenario.

The diagram included:

- Task class:
  - Attributes: id, description, isCompleted.
  - Method: markComplete().
- User class:
  - Attributes: id, name, email.
  - Methods: addTask(), removeTask().

The main challenge was organizing attributes and methods correctly and representing the relationship between the classes.

**C. Activity Diagram**

An activity diagram represents the sequence and flow of activities within a process.

A User Login Process was used as the scenario.

The process included:

1. Entering login credentials.
2. Validating the credentials.
3. Making a decision based on the validation result.
4. Accessing the dashboard if the credentials are valid.
5. Displaying an error if the credentials are invalid.

The main challenge was understanding the appropriate use of initial nodes, actions, decision nodes, connectors, and final nodes.

### 3.2.3. Code Editors and Linters

The laboratory introduced modern code editors such as Visual Studio Code and Sublime Text.

Important code editor features explored included:

- Syntax highlighting.
- Code completion.
- Extensions.
- Debugging support.
- Integrated terminal.
- Version control integration.

The laboratory also introduced linters, which are tools used to analyze source code and identify potential errors, coding style problems, and inconsistencies.

Examples include:

- ESLint for JavaScript.
- Pylint for Python.
- Checkstyle for Java.

The JavaScript exercise demonstrated how poorly formatted code can be improved using consistent naming conventions, spacing, indentation, and formatting.

### 3.2.4. Challenges Encountered

**Understanding UML symbols:** Identifying the correct symbols and understanding their purposes required additional attention.

**Diagram organization:** Positioning diagram elements and connecting them correctly was sometimes challenging, particularly when working with multiple actors, classes, and activities.

**Relationships between elements:** Understanding how different system components interact required careful analysis of the given scenarios.

**Code quality:** Identifying coding style problems and understanding the feedback provided by linters required familiarity with programming conventions.

**Tool usage:** Learning the features of diagramming applications and code editors required practical exploration.

### 3.2.5. Solutions and Lessons Learned

The challenges were addressed by reviewing UML concepts, practicing diagram creation, and using diagramming tools such as Draw.io.

The exercises demonstrated that UML diagrams help developers understand system requirements and structure before implementation.

The code editor and linter exercises also demonstrated that software quality depends not only on functionality but also on readability, consistency, and maintainability.

---

## 3.3. Agile Methodology: User Stories and Sprint Planning

### 3.3.1. Overview

Agile is an approach to software development that emphasizes flexibility, continuous improvement, customer collaboration, and incremental delivery.

The laboratory introduced Agile principles and frameworks, including Scrum and Kanban.

The practical exercise focused on conducting a mock Agile sprint using a hypothetical E-Commerce Website project.

### 3.3.2. Writing User Stories

User stories are short descriptions of system features written from the perspective of the user.

The standard format is:

"As a [user], I want [goal], so that [benefit]."

Examples included:

1. As a customer, I want to create an account so that I can save my preferences.
2. As a customer, I want to search for products by name so that I can quickly find what I need.
3. As a customer, I want to add items to my shopping cart so that I can review my purchases before checkout.

These user stories helped translate general project requirements into understandable features.

### 3.3.3. Sprint Planning

Sprint planning involves determining what work should be completed during a particular sprint and organizing the selected tasks.

The practical activities included:

- Identifying and organizing user stories.
- Creating a product backlog.
- Prioritizing tasks according to importance.
- Breaking user stories into smaller tasks.
- Estimating effort using story points or hours.
- Assigning responsibilities.
- Selecting tasks for the sprint.

The E-Commerce Website scenario included features such as user authentication, product listing, product search, shopping cart functionality, and order placement.

### 3.3.4. Trello Project Management

Trello was explored as a project management tool for organizing and monitoring tasks.

The board was structured using the following columns:

- Backlog.
- To Do.
- In Progress.
- Done.

Each task was represented by a card that could be moved between columns as its progress changed.

This approach provided a clear overview of project activities and made task progress easier to monitor.

### 3.3.5. Sprint Review and Retrospective

The sprint review focuses on examining completed work and evaluating progress toward the sprint goal.

The sprint retrospective focuses on identifying what went well, what could be improved, and what actions should be taken in future sprints.

The retrospective discussion considered:

- Successful activities.
- Challenges encountered during planning.
- Improvements in task estimation.
- Better task organization.
- Communication and coordination.
- Time management.

### 3.3.6. Challenges Encountered

**Writing effective user stories:** Converting general requirements into clear user-focused descriptions required careful consideration of the user's needs and expected benefits.

**Task prioritization:** Determining which features should receive higher priority required considering their importance and complexity.

**Story-point estimation:** Estimating the effort required for different tasks was challenging because some activities involved more complexity than others.

**Task organization:** Organizing tasks into appropriate categories and monitoring their progress required familiarity with Trello.

**Understanding Agile events:** Distinguishing between sprint planning, sprint review, daily stand-up, and sprint retrospective required understanding the purpose of each activity.

### 3.3.7. Solutions and Lessons Learned

These challenges were addressed through practical user story writing, task breakdown, prioritization, and the use of Trello.

The exercise demonstrated that effective project management requires clear requirements, realistic estimation, organized tasks, and continuous communication.

It also highlighted the importance of reviewing progress and using feedback to improve future development activities.

---

# 4. Overall Challenges and Solutions

The three laboratory topics introduced different technical and organizational challenges.

| Area | Main Challenge | Approach to Improvement |
|---|---|---|
| Git and GitHub | Understanding commands and branches | Repeated command practice and repository verification |
| Repository management | Organizing and tracking files | Using meaningful names and structured folders |
| UML diagrams | Understanding symbols and relationships | Practicing diagram creation with examples |
| Code editors | Understanding available features | Exploring editor tools and extensions |
| Linters | Identifying coding problems | Reviewing warnings and improving code formatting |
| Agile methodology | Writing clear user stories | Applying the standard user story format |
| Sprint planning | Prioritizing and estimating tasks | Breaking work into smaller activities |
| Trello | Organizing and tracking progress | Using lists and task cards |

# 5. Skills and Knowledge Acquired

The laboratory activities contributed to the development of several important software engineering skills.

**Technical skills:**
- Basic Git command usage.
- GitHub repository management.
- Branching and pull request workflows.
- UML diagram creation.
- Code editor usage.
- Understanding code quality tools.

**Software development skills:**
- Understanding software requirements.
- Representing system structures and processes.
- Recognizing the phases of the SDLC.
- Improving code readability and maintainability.

**Project management skills:**
- Writing user stories.
- Organizing product backlogs.
- Estimating task effort.
- Prioritizing development activities.
- Planning and reviewing sprints.
- Monitoring task progress using Trello.

**Problem-solving skills:**

The exercises strengthened the ability to identify technical problems, investigate possible causes, and apply appropriate solutions.

# 6. Recommendations

Based on the practical experience gained, the following recommendations are suggested:

1. More practical exercises should be provided to strengthen understanding of Git and GitHub workflows.
2. Additional UML examples should be practiced to improve understanding of system modeling.
3. Code editors and linters should be integrated into regular programming exercises.
4. Software development scenarios should be used to improve requirements analysis and system design skills.
5. More practice should be provided in writing user stories and estimating story points.
6. Project management tools such as Trello should be used regularly to improve task organization and progress tracking.
7. Practical exercises should include testing, documentation, and review activities to strengthen the overall software development process.

# 7. Conclusion

The Introduction to Software Engineering and Computing laboratory provided practical exposure to essential software engineering concepts, tools, and methodologies.

The Version Control Systems exercises demonstrated how Git and GitHub support version management, collaboration, and project organization. The Software Engineering Tools and SDLC exercises provided experience in system modeling through UML diagrams and introduced the importance of modern code editors and linters. The Agile Methodology exercises demonstrated how user stories, backlog prioritization, sprint planning, and retrospectives support organized software development.

Although several challenges were encountered during the exercises, practical implementation and repeated practice helped improve understanding of the tools and concepts involved.

Overall, the laboratory strengthened technical knowledge, problem-solving abilities, system design skills, and project management understanding. These experiences provide a useful foundation for more advanced software engineering activities and future software development projects.

---

**End of Report**
