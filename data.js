// Single source of truth for your Portfolio + DevOps Learning Tracker.
// Note: Safe privacy defaults are enabled (phone hidden, client anonymized).
// Because this repo is private, customize any fields below as needed before exporting.

window.SITE_DATA = {
  profile: {
    name: "Nandyala Prashanth",
    initials: "NP",
    headline: "App Ops & DevOps Tooling Engineer",
    targetRole: "Transitioning into Cloud / Platform / DevOps Engineering",
    location: "Hyderabad, India",
    email: "",
    linkedin: "https://www.linkedin.com/in/prashanthnandyala-a6b725181",
    github: "https://github.com/prashanthdevlab-hub",
    experienceYears: "4.5 yrs",
    summary:
      "DevOps and developer-tooling engineer with 4.5 years at Cognizant administering enterprise GitHub (EMU), Okta/AD provisioning, JFrog Artifactory & Xray, Octopus Deploy, and GitHub Actions pipelines. Focused on root-cause CI/CD debugging, multi-organization platform onboarding, and building hands-on depth across Linux, AWS, Terraform, and Kubernetes.",
    languages: ["English", "Hindi", "Telugu"]
  },

  metrics: {
    startedDate: "2026-12-29",
    latestQuizLabel: "12 / 16",
    latestQuizNote: "75% · Total Mastery Quiz (Bonus attempted)",
    dailyGoal: 10
  },

  experience: [
    {
      company: "Cognizant",
      location: "Hyderabad, India",
      roles: [
        {
          title: "App Ops Engineer & Programmer Analyst",
          clientNote: "Enterprise client: Global management consulting firm",
          period: "Oct 2024 – Present (App Ops Engineer since Nov 2026)",
          bullets: [
            "Deliver L2 developer-tooling support across GitHub Enterprise Managed Users (EMU), Okta/Active Directory group synchronization, and user onboarding.",
            "Create and govern GitHub organizations following internal naming conventions and SDLC approval gates.",
            "Configure and manage JFrog Artifactory repositories (PyPI, Docker, Helm, npm, generic), including a Docker remote repository proxying a private Google Artifact Registry — replacing manual image pushes with cached, Xray-scanned pulls.",
            "Grant and verify Octopus Deploy space access and coordinate shared-space reuse across multiple GitHub organizations, alongside onboarding onto a common AWS EKS pipeline setup.",
            "Decommission SonarQube, JFrog, Docker, and Helm resources for retired organizations following written owner sign-off.",
            "Diagnose GitHub Actions CI/CD failures (JFrog 401/404 errors, Twine uploads, generic artifact pushes), tracing root causes to missing virtual-repo deployment targets, wrong repository keys, expired tokens, and unencoded secrets.",
            "Manage ServiceNow requests and escalations across Identity, Cloud Infrastructure, and Tooling teams to minimize hand-offs and resolution delays.",
            "Audited a stalled AD service-account ServiceNow request that crossed six support groups, identifying intake/routing/ownership gaps and proposing a streamlined escalation sequence."
          ]
        },
        {
          title: "Junior Software Engineer",
          period: "Jul 2023 – Oct 2024",
          bullets: [
            "Provisioned and managed user access across enterprise developer tools and platforms.",
            "Supported CI/CD pipelines and resolved build and deployment failures involving permissions and API keys.",
            "Assisted with JFrog Artifactory and Octopus Deploy administration.",
            "Validated API endpoints and integrations using Postman."
          ]
        },
        {
          title: "System Engineer",
          period: "Jun 2022 – Jul 2023",
          bullets: [
            "Supported infrastructure and access management for developer tooling.",
            "Assisted with troubleshooting CI/CD, build, and release deployment issues."
          ]
        }
      ]
    }
  ],

  skills: [
    {
      group: "Source Control & Identity",
      items: ["GitHub Enterprise (EMU)", "GitHub Orgs & RBAC", "Okta", "Active Directory (AD)", "SCIM Provisioning"]
    },
    {
      group: "Artifacts & Supply Chain",
      items: ["JFrog Artifactory (Local/Remote/Virtual)", "JFrog Xray", "Google Artifact Registry", "PyPI & Twine", "Docker", "Helm", "npm", "SonarQube"]
    },
    {
      group: "CI/CD, Cloud & IaC",
      items: ["GitHub Actions", "Octopus Deploy", "AWS EKS (supporting)", "Azure Key Vault", "Terraform (learning deeply)"]
    },
    {
      group: "Scripting, ITSM & APIs",
      items: ["Linux (WSL Ubuntu — active)", "Python", "Bash", "PowerShell", "ServiceNow", "Postman", "MuleSoft Anypoint Platform", "n8n"]
    },
    {
      group: "Tool Access Admin",
      items: ["GitHub Copilot", "Cursor", "Lovable", "IntelliJ", "Zephyr"]
    }
  ],

  projects: [
    {
      status: "Completed",
      title: "Local Laptop Usage Dashboard",
      stack: ["Python", "Local Dashboard", "Privacy-first"],
      description:
        "Built a local-only Python utility with a live dashboard tracking daily laptop usage by application, with zero external data sharing."
    },
    {
      status: "Completed",
      title: "GAR Proxy with Automated Xray Scanning",
      stack: ["JFrog Artifactory", "Docker", "Google Artifact Registry", "Xray"],
      description:
        "Configured a Docker remote repository proxying a vendor's private Google Artifact Registry, shifting teams from manual pushes to cached, security-scanned pulls."
    },
    {
      status: "Planned · Stage 5–7",
      title: "End-to-End AWS + EKS Platform via Terraform",
      stack: ["Terraform", "AWS", "GitHub Actions", "Helm", "Trivy"],
      description:
        "Upcoming portfolio build: VPC, IAM (GitHub OIDC), S3 remote state, reusable workflows, multi-stage Docker build, vulnerability scan, and Helm deploy."
    },
    {
      status: "Planned · Stage 2–4",
      title: "Self-Service Repo & Org Onboarding Automation",
      stack: ["Python", "GitHub REST API", "Terraform", "YAML"],
      description:
        "Upcoming DevEx showcase: PR-driven repo provisioning (branch rules, CODEOWNERS, secrets, starter CI workflow) replacing manual ticket workflows."
    }
  ],

  education: [
    {
      degree: "Master of Computer Science",
      institution: "Bankatlal Badruka College for Information Technology",
      period: "Completed June 2023"
    },
    {
      degree: "Bachelor of Computer Science",
      institution: "Government City College Nayapul",
      period: "March 2018 – October 2021"
    }
  ],

  certifications: [
    { name: "Learning GitHub", status: "Completed" },
    { name: "HashiCorp Terraform Associate OR GitHub Actions (GH-200)", status: "Target" }
  ],

  catalog: [
    {
      id: "all",
      label: "All Domains",
      items: [
        { tag: "Source Control", badge: "Production", tone: "learned", title: "GitHub Enterprise (EMU)", desc: "Organization governance, repository RBAC, naming conventions, and SDLC approval gates.", actionLabel: "View experience", jump: "portfolio" },
        { tag: "Artifacts", badge: "Production", tone: "learned", title: "JFrog Artifactory & Xray", desc: "Local/remote/virtual repos (PyPI, Docker, Helm, npm), GAR remote proxy, and automated security scans.", actionLabel: "View case study", jump: "portfolio" },
        { tag: "CI/CD", badge: "Production", tone: "learned", title: "GitHub Actions & Octopus", desc: "End-to-end 401/404 build troubleshooting, Twine uploads, and shared Octopus space governance.", actionLabel: "Open roadmap", jump: "tracker" },
        { tag: "Linux", badge: "61% · Active", tone: "review", title: "Linux CLI & Shell Scripts", desc: "WSL Ubuntu hands-on labs: navigation, df -h, nproc, vim (:wq/:q!), chmod +x, and script execution.", actionLabel: "Open Command Lab", jump: "commands" },
        { tag: "Cloud & IaC", badge: "Planned · Stage 5–6", tone: "next", title: "AWS Core & Terraform", desc: "Upcoming build: VPC, IAM with GitHub OIDC, S3 remote state with locking, and reusable modules.", actionLabel: "Track progress", jump: "tracker" },
        { tag: "Containers", badge: "Planned · Stage 3 & 7", tone: "next", title: "Docker, EKS & Helm", desc: "Multi-stage non-root Dockerfiles, Trivy scans, kind/EKS deployments, probes, and Helm rollbacks.", actionLabel: "Track progress", jump: "tracker" }
      ]
    },
    {
      id: "identity",
      label: "Identity & Security",
      items: [
        { tag: "SSO & Provisioning", badge: "Production", tone: "learned", title: "Okta, Active Directory & SCIM", desc: "Group synchronization, user onboarding, and stalled AD service-account escalation analysis.", actionLabel: "View experience", jump: "portfolio" },
        { tag: "Supply Chain", badge: "Production", tone: "learned", title: "Xray & SonarQube", desc: "Automated Docker proxy scanning and safe decommissioning with written owner approvals.", actionLabel: "View case study", jump: "portfolio" },
        { tag: "Secrets", badge: "Supported", tone: "next", title: "Azure Key Vault & OIDC", desc: "Secrets management fundamentals and transition toward keyless CI/CD cloud authentication.", actionLabel: "Open roadmap", jump: "tracker" }
      ]
    },
    {
      id: "cicd",
      label: "CI/CD & Artifacts",
      items: [
        { tag: "Pipelines", badge: "Production", tone: "learned", title: "GitHub Actions Debugging", desc: "Root-cause fixes for missing virtual-repo deploy targets, wrong repo keys, expired tokens, and encoding.", actionLabel: "View experience", jump: "portfolio" },
        { tag: "Releases", badge: "Production", tone: "learned", title: "Octopus Deploy Spaces", desc: "Space access verification and multi-org reuse across enterprise engineering teams.", actionLabel: "View experience", jump: "portfolio" },
        { tag: "Registries", badge: "Production", tone: "learned", title: "Docker / PyPI / Helm / npm", desc: "Managing shared artifact repositories and Google Artifact Registry proxy caching.", actionLabel: "View case study", jump: "portfolio" }
      ]
    },
    {
      id: "cloud",
      label: "Cloud & IaC",
      items: [
        { tag: "Kubernetes", badge: "Supporting", tone: "next", title: "AWS EKS Onboarding", desc: "Onboarded organizations onto a common AWS EKS pipeline setup; expanding into hands-on kubectl.", actionLabel: "Open roadmap", jump: "tracker" },
        { tag: "IaC", badge: "Learning", tone: "review", title: "Terraform Foundations", desc: "Moving from working knowledge to modules, remote state backends, and PR-driven plan workflows.", actionLabel: "Open roadmap", jump: "tracker" },
        { tag: "Observability", badge: "Planned · Stage 7", tone: "next", title: "Metrics, Logs & Alerts", desc: "Prometheus/Grafana or CloudWatch dashboards, Golden Signals, and incident debugging drills.", actionLabel: "Open roadmap", jump: "tracker" }
      ]
    },
    {
      id: "scripting",
      label: "Linux & Automation",
      items: [
        { tag: "Operating System", badge: "61% · Active", tone: "review", title: "WSL Ubuntu & Vim", desc: "Daily terminal practice resolving E492/E212, script permissions, and system diagnostics.", actionLabel: "Open Command Lab", jump: "commands" },
        { tag: "Automation", badge: "Active", tone: "learned", title: "Python Tooling", desc: "Built a local-only laptop usage dashboard with zero external data sharing; adding REST API scripts.", actionLabel: "View projects", jump: "portfolio" },
        { tag: "Service Ops", badge: "Production", tone: "learned", title: "ServiceNow, Postman & n8n", desc: "Cross-team incident/request resolution, API testing, and developer tool access workflows.", actionLabel: "View experience", jump: "portfolio" }
      ]
    }
  ],

  roadmap: [
    {
      id: "stage-1",
      number: 1,
      title: "Linux (+ Networking & Git)",
      status: "in_progress",
      subtitle: "WSL Ubuntu active · Learning from scratch via YouTube + hands-on labs",
      tasks: [
        { id: "s1-fs", label: "Filesystem & navigation (pwd, ls -la, cd, mkdir, cp, mv, rm)", done: true, doneDate: "2026-12-31" },
        { id: "s1-view", label: "Viewing & writing files (cat, less, head, tail -f, >, >>)", done: false },
        { id: "s1-perm", label: "Users, groups, permissions & sudo (chmod, chown, rwx, 644/755/600)", done: false },
        { id: "s1-pipes", label: "Pipes, redirection & text tools (|, grep, awk, sed, cut, sort, wc, find)", done: false },
        { id: "s1-proc", label: "Processes, services & resources (ps, top/htop, kill, df -h, free -h, systemctl, journalctl)", done: false },
        { id: "s1-pkg", label: "Package management (apt), cron jobs & environment variables (export, PATH)", done: false },
        { id: "s1-ssh", label: "SSH & basic networking (ssh, scp, curl -v, ss -tulnp, dig, ping, /etc/hosts)", done: false },
        { id: "s1-net", label: "IP/CIDR/subnets, DNS, HTTP/HTTPS, TLS, reverse proxies & OAuth/OIDC/SAML", done: false },
        { id: "s1-git", label: "Git workflows beyond admin (branching, merge vs rebase, conflicts, tags, cherry-pick)", done: false },
        { id: "s1-quiz", label: "Stage 1 check-in quiz + hands-on verification passed", done: false }
      ]
    },
    {
      id: "stage-2",
      number: 2,
      title: "Bash + Python Automation",
      status: "not_started",
      subtitle: "REST APIs, JSON/YAML parsing, jq, error handling",
      tasks: [
        { id: "s2-bash", label: "Bash scripts (variables, loops, set -euo pipefail, exit codes, jq)", done: false },
        { id: "s2-py", label: "Python automation (requests, JSON/YAML, subprocess, CLI tools, error handling)", done: false },
        { id: "s2-lab", label: "Script calling GitHub REST API with filtering & non-zero failure exit", done: false }
      ]
    },
    {
      id: "stage-3",
      number: 3,
      title: "Docker & Docker Compose",
      status: "not_started",
      subtitle: "Multi-stage Dockerfile, non-root user, Trivy scan",
      tasks: [
        { id: "s3-df", label: "Write a multi-stage, non-root Dockerfile with .dockerignore", done: false },
        { id: "s3-comp", label: "Run app + database via Docker Compose with volumes & networks", done: false },
        { id: "s3-dbg", label: "Scan image with Trivy and debug exited containers (logs, exec, inspect)", done: false }
      ]
    },
    {
      id: "stage-4",
      number: 4,
      title: "CI/CD (GitHub Actions)",
      status: "not_started",
      subtitle: "Reusable workflows, composite actions, keyless OIDC",
      tasks: [
        { id: "s4-wf", label: "Build lint -> test -> Docker build -> scan -> push workflow", done: false },
        { id: "s4-reuse", label: "Extract reusable workflow and composite action", done: false },
        { id: "s4-oidc", label: "Configure environments, approvals, and keyless OIDC auth", done: false }
      ]
    },
    {
      id: "stage-5",
      number: 5,
      title: "AWS Core",
      status: "not_started",
      subtitle: "IAM, VPC, EC2, S3, ALB, ECR, CloudWatch, $5 billing alarm",
      tasks: [
        { id: "s5-alarm", label: "Set up IAM (no root daily use) + $5 billing alarm on Day 1", done: false },
        { id: "s5-net", label: "Build VPC (public/private subnets, route tables, IGW, NAT, SGs)", done: false },
        { id: "s5-app", label: "Deploy Docker app using EC2/ALB/ECR/S3/Secrets Manager + CloudWatch logs", done: false }
      ]
    },
    {
      id: "stage-6",
      number: 6,
      title: "Terraform (IaC)",
      status: "not_started",
      subtitle: "Remote state + locking, modules, for_each, CI plan/apply",
      tasks: [
        { id: "s6-state", label: "Configure S3 remote state backend with locking", done: false },
        { id: "s6-mod", label: "Rebuild AWS setup using reusable modules & for_each", done: false },
        { id: "s6-ci", label: "Run terraform plan on PRs via GitHub Actions with OIDC", done: false }
      ]
    },
    {
      id: "stage-7",
      number: 7,
      title: "Kubernetes, Helm & Observability",
      status: "not_started",
      subtitle: "kind/EKS, Helm charts, kubectl debugging, Prometheus & Grafana",
      tasks: [
        { id: "s7-k8s", label: "Deploy app on kind/k3d (Deployment, Service, Ingress, ConfigMap, Secret, Probes)", done: false },
        { id: "s7-helm", label: "Package app as a Helm chart and practice upgrades/rollbacks", done: false },
        { id: "s7-dbg", label: "Diagnose CrashLoopBackOff, ImagePullBackOff & OOMKilled via kubectl", done: false },
        { id: "s7-obs", label: "Set up metrics/logs/alerts (Prometheus/Grafana or CloudWatch) + Golden Signals", done: false }
      ]
    }
  ],

  commands: [
    { id: "cmd-pwd", cmd: "pwd", desc: "Show current working directory", category: "Navigation", status: "learned", learnedDate: "2026-12-29", note: "Solid — Session 1 (2026-12-29)" },
    { id: "cmd-ls", cmd: "ls", desc: "List files and folders in the current directory", category: "Navigation", status: "learned", learnedDate: "2026-12-29", note: "Solid — Session 1 (2026-12-29)" },
    { id: "cmd-lsltr", cmd: "ls -ltr", desc: "Detailed list (permissions, owner, size, timestamp), newest at bottom", category: "Navigation", status: "learned", learnedDate: "2026-12-29", note: "Keep a space after ls — Session 1" },
    { id: "cmd-mkdir", cmd: "mkdir", desc: "Create directories", category: "Files", status: "learned", learnedDate: "2026-12-29", note: "Solid — Session 1 (2026-12-29)" },
    { id: "cmd-rm", cmd: "rm", desc: "Delete files (no Recycle Bin!)", category: "Files", status: "learned", learnedDate: "2026-12-29", note: "Solid — Session 1 (2026-12-29)" },
    { id: "cmd-rmr", cmd: "rm -r", desc: "Delete directories and contents recursively", category: "Files", status: "learned", learnedDate: "2026-12-29", note: "Always check pwd first — Session 1" },
    { id: "cmd-nproc", cmd: "nproc", desc: "Show total CPU cores available (not currently used)", category: "System Info", status: "learned", learnedDate: "2026-12-29", note: "Solid — Session 1 (2026-12-29)" },
    { id: "cmd-dfh", cmd: "df -h", desc: "Check disk space in human-readable format (GB/MB)", category: "System Info", status: "learned", learnedDate: "2026-12-29", note: "Solid — Session 1 (2026-12-29)" },
    { id: "cmd-cat", cmd: "cat <filename>", desc: "Display file contents in the terminal", category: "Files", status: "learned", learnedDate: "2026-12-29", note: "Solid — Session 1 (2026-12-29)" },

    { id: "rev-lspwd", cmd: "ls vs pwd", desc: "ls lists contents inside a folder; pwd prints which folder you are currently in", category: "Navigation", status: "learned", learnedDate: "2026-12-31", note: "Upgraded to Completed — nailed Q2 on Total Mastery Quiz (2026-12-31)" },
    { id: "rev-cdup", cmd: "cd ../..", desc: "Move up 2 directories (keep space after cd! cd../.. fails)", category: "Review", status: "review", note: "Needs Review — missing space in quiz Q4" },
    { id: "rev-top", cmd: "top (press q)", desc: "Shows live CPU/memory/processes — press lowercase q (NOT Esc/Enter) to quit", category: "Review", status: "review", note: "Needs Review — missed twice (answered Esc in Q10)" },
    { id: "rev-vi", cmd: "vi <file> -> i -> Esc -> :wq", desc: "Write inside a file, Esc, lowercase :wq, Enter (exits to terminal)", category: "Vim / Files", status: "learned", learnedDate: "2026-12-31", note: "Upgraded from Needs Review — Session 2 (2026-12-31)" },
    { id: "cmd-vi-qbang", cmd: ":q!", desc: "Exit vi/vim without saving changes", category: "Vim / Files", status: "learned", learnedDate: "2026-12-31", note: "Learned — Session 2 (2026-12-31)" },
    { id: "cmd-run-sh", cmd: "./script.sh", desc: "Execute a shell script after granting execute permission (chmod +x)", category: "Scripting", status: "learned", learnedDate: "2026-12-31", note: "Learned — Session 2 (2026-12-31)" },
    { id: "rev-tilde", cmd: "~ (e.g. :w ~/file)", desc: "Home folder shortcut — writes to /home/prashanth without touching /home perms", category: "Review", status: "review", note: "Needs Review — do NOT use chmod 444 home (Q15)" },
    { id: "rev-e492-e212", cmd: "E492 vs E212", desc: "E492 = uppercase :WQ typo (fix: :wq); E212 = permission error in /home", category: "Review", status: "review", note: "Needs Review — mixed up in quiz Q14" },
    { id: "rev-chmod-777", cmd: "chmod +x (never 777)", desc: "Use chmod +x deploy.sh (or 755/700), then ./deploy.sh — never 777", category: "Review", status: "review", note: "Needs Review — security risk flagged in quiz Q16" },

    { id: "nxt-cp", cmd: "cp", desc: "Copy files or directories (use -r for folders)", category: "Up Next", status: "next", note: "Confirm individually with quick lab" },
    { id: "nxt-mv", cmd: "mv", desc: "Move or rename files and directories", category: "Up Next", status: "next", note: "Confirm individually with quick lab" },
    { id: "nxt-free", cmd: "free -h", desc: "Check total, used, and available RAM in human-readable units", category: "Up Next", status: "next", note: "Next topic to learn" },
    { id: "nxt-grep", cmd: "grep", desc: "Search text patterns inside files or piped command output", category: "Up Next", status: "next", note: "Next topic to learn" },
    { id: "nxt-chmod", cmd: "chmod", desc: "Change file/directory read, write, and execute permissions (prefer +x / 755 over 777)", category: "Permissions", status: "learned", learnedDate: "2026-12-31", note: "Learned — Session 2 (2026-12-31)" }
  ],

  practiceHighlights: [
    "Session 2 (2026-12-31): Practiced chmod permissions, writing/saving in a file (:wq), quitting without saving (:q!), executing a shell script, plus mkdir and cat",
    "Session 1 (2026-12-29): Practiced creating and editing a file in vi/vim (nandyala) inside WSL Ubuntu",
    "Resolved Vim error E492 (uppercase :WQ instead of lowercase :wq)",
    "Resolved permission error E212 (\"Can't open file for writing\") caused by being in /home instead of home folder (~ / /home/prashanth)"
  ],

  checkInLog: [
    {
      date: "2026-12-31",
      title: "Total Mastery Quiz (Sessions 1 + 2) & Filesystem Milestone",
      score: "12 / 16 (75%)",
      summary:
        "Scored 12/16 (75%) + bonus attempted. Marked Filesystem & navigation completed (1/29 = 3%). Upgraded ls vs pwd to Completed. Review flags: cd ../.. (space), top (press q, not Esc), E492 vs E212, ~ shortcut (not chmod 444 home), and chmod +x (never 777)."
    },
    {
      date: "2026-12-31",
      title: "Session 2 — Permissions (chmod), Vim Save/Exit & Shell Script Execution",
      score: "Quiz completed (12 / 16)",
      summary:
        "Learned chmod, writing/saving inside a file (vi :wq — upgraded from Needs Review), exiting without saving (:q!), and executing shell scripts (./script.sh). Reinforced mkdir and cat."
    },
    {
      date: "2026-12-29",
      title: "Session 1 — Linux Basics, Navigation, System Info & Vim (WSL Ubuntu)",
      score: "9.5 / 12 (Bonus skipped)",
      summary:
        "Marked 9 solid commands as Completed/Learned (pwd, ls, ls -ltr, mkdir, rm, rm -r, nproc, df -h, cat <filename>), practiced vi/vim (nandyala) in WSL Ubuntu resolving E492 and E212, flagged 5 items as Needs Review, and queued cp, mv, free -h, grep, chmod + quick re-quiz."
    },
    {
      date: "2026-12-29",
      title: "Kickoff — Resume Review & Career Transition Audit",
      score: "Baseline",
      summary:
        "Completed resume review, defined transition target (Cloud / Platform / DevOps), audited skill gaps from scratch, and started Stage 1A (Linux) via YouTube."
    }
  ],

  quizQuestions: [
    {
      id: "q1",
      reviewId: "rev-cdup",
      prompt: "You are in /home/prashanth/projects/linux. Which command moves you UP two directories to /home/prashanth?",
      options: ["cd ../", "cd ../..", "cd /home", "pwd ../.."],
      answer: 1,
      explain: "Each '..' represents one parent directory. 'cd ../' goes up 1 level; 'cd ../..' goes up 2 levels."
    },
    {
      id: "q2",
      reviewId: "rev-top",
      prompt: "You opened `top` to monitor live CPU and memory usage. How do you exit it cleanly?",
      options: ["Press Enter", "Type :wq and press Enter", "Press q", "Press Esc twice"],
      answer: 2,
      explain: "`top` stays open continuously — pressing lowercase `q` exits immediately."
    },
    {
      id: "q3",
      reviewId: "rev-vi",
      prompt: "You finished editing a file in Vim insert mode. Which exact sequence saves and exits without triggering E492?",
      options: ["Esc -> :WQ -> Enter", "Esc -> :wq -> Enter", "Ctrl+S -> :quit", "Enter -> :w! -> q"],
      answer: 1,
      explain: "Vim commands are case-sensitive. Always press Esc first, then lowercase `:wq`, then Enter."
    },
    {
      id: "q4",
      reviewId: "rev-tilde",
      prompt: "You see Vim error E212 (\"Can't open file for writing\") while inside /home. Which shortcut writes safely inside your own home folder?",
      options: [":w /file", ":w ../file", ":w ~/file", ":save home/file"],
      answer: 2,
      explain: "`~` expands to your user's home directory (e.g., `/home/prashanth`), where you have write permission."
    },
    {
      id: "q5",
      reviewId: "rev-lspwd",
      prompt: "Which pair correctly distinguishes `ls` from `pwd`?",
      options: [
        "ls shows your current path; pwd lists files inside it",
        "ls lists files/folders inside a directory; pwd prints your current directory path",
        "Both do the exact same thing",
        "pwd deletes empty directories; ls creates them"
      ],
      answer: 1,
      explain: "`pwd` = Print Working Directory (where you are); `ls` = List (what's inside)."
    }
  ]
};
