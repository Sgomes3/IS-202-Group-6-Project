# IS-202 Group 6 Project

This repository contains the Group 6 project website, course deliverables, and deployment configuration.

## Start the website locally

The root `index.html` is the NGINX homepage. To build and run it with Docker:

```sh
docker build -t is-202-group-6-project .
docker run --rm -p 8080:80 --name is202-project is-202-group-6-project
```

Open [http://localhost:8080](http://localhost:8080). The login prototype is a separate page at [`login-prototype.html`](deliverables/2/login-prototype.html).

Deliverable 5 can also be opened directly at [`deliverable5.html`](deliverables/5/deliverable5.html). Its JavaScript stores demo data in the browser's local storage; it does not connect to a server-side database.

## Repository guide

| Area | Files | Purpose |
| --- | --- | --- |
| Project website | [`index.html`](index.html), [`about.html`](about.html), [`projects.html`](projects.html), [`skills.html`](skills.html), [`contact.html`](contact.html), [`style.css`](style.css), [`portfolio.js`](portfolio.js), [`assets/`](assets/) | Main website and its styling, behavior, and visual assets |
| Task 2 | [`login-prototype.html`](deliverables/2/login-prototype.html), [`login_use_case_diagram.svg`](deliverables/2/login_use_case_diagram.svg) | Login prototype and use-case diagram |
| Task 3 | [`database-design.html`](deliverables/3/database-design.html) | Database table definitions and sample SQL data |
| Deliverable 4 | [`report (PDF)`](deliverables/4/deliverable4-report.pdf), [`report (Word)`](deliverables/4/deliverable4-report.docx), [`project plan`](deliverables/4/Deliverable4_Updated_Project_Plan.md), [`team deliverable`](deliverables/4/TEAM_DELIVERABLE.md), [`architecture (SVG)`](deliverables/4/system-architecture.svg), [`architecture (PNG)`](deliverables/4/system-architecture.png) | Data modeling, architecture, and project planning |
| Deliverable 5 | [`deliverable5.html`](deliverables/5/deliverable5.html), [`deliverable5.css`](deliverables/5/deliverable5.css), [`deliverable5.js`](deliverables/5/deliverable5.js), [`report (PDF)`](deliverables/5/Deliverable5_Report.pdf), [`report (Word)`](deliverables/5/Deliverable5_Report.docx), [`presentation`](deliverables/5/Deliverable5_Presentation.pptx) | Inventory/order demo and its final report and presentation |
| Deployment | [`Dockerfile`](Dockerfile), [`.github/workflows/docker.yml`](.github/workflows/docker.yml), [`.dockerignore`](.dockerignore) | NGINX container and GitHub Actions image publishing |
| Other course files | [`Deliverable 1 (PDF)`](deliverables/1/IS202_Deliverable1.docx.pdf), [`Lab 5 (PDF)`](labs/5/Lab_5_Agentic_Inventory_Solution.pdf), [`users_story.md`](users_story.md) | Earlier submission, lab, and user-story material |
| Team/reference files | [`Diagram.drawio (Abhi).drawio.png`](Diagram.drawio%20%28Abhi%29.drawio.png), [`Git.log`](Git.log), [`abhi_chandu.html`](abhi_chandu.html), [`chandana.html`](chandana.html), [`harsh_danayak.html`](harsh_danayak.html), [`Shruti_Gomes.html`](Shruti_Gomes.html), [`group_task5`](group_task5), [`user_story_abhi`](user_story_abhi) | Additional diagrams, team pages, and project reference files |

## Docker image publishing

The GitHub Actions workflow builds the Docker image on pushes to `main` and on manual runs. Publishing to Docker Hub requires the repository Actions secrets `DOCKER_USERNAME` and `DOCKER_PASSWORD` to be configured.

The workflow publishes both a run-number tag and `latest`. After a successful workflow run, use:

```sh
docker pull <dockerhub-username>/is-202-group-6-project:latest
docker run --rm -p 8080:80 <dockerhub-username>/is-202-group-6-project:latest
```

## Team

- Abhi Chandu
- Harsh Danayak
- Shruti Gomes
- Cheta Greg Obi
- Chandana Malla

## Project links

- GitHub repository: [IS-202-Group-6-Project](https://github.com/Sgomes3/IS-202-Group-6-Project)
- Project board: [Group 6 project board](https://github.com/users/achandu4/projects/2/views/1)
