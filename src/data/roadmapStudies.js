import {
  EyeIcon,
  GlobeAltIcon,
  KeyIcon,
  ServerStackIcon,
  ShieldExclamationIcon,
} from '@heroicons/react/24/outline'

const ROADMAP_CATEGORY = 'cybersecurity-roadmap-projects'

export const howSystemsTalkStudy = {
  slug: 'how-systems-talk',
  category: ROADMAP_CATEGORY,
  title: 'How Systems Talk',
  shortTitle: 'How Systems Talk',
  order: 5,
  repoUrl: 'https://github.com/asadyare/how-systems-talk',
  repos: [
    {
      label: 'GitHub',
      url: 'https://github.com/asadyare/how-systems-talk',
      badgeUrl: 'https://github.com/asadyare/how-systems-talk/actions/workflows/ci.yml/badge.svg',
    },
  ],
  createdAt: '2026-11-07T21:02:49Z',
  badgeUrl: 'https://github.com/asadyare/how-systems-talk/actions/workflows/ci.yml/badge.svg',
  tags: ['Linux', 'TCP/IP', 'DNS', 'TLS', 'Wireshark', 'Burp Suite', 'Python'],
  featured: true,
  icon: GlobeAltIcon,
  accent: 'primary',
  goal:
    'Stage 1 of the hands-on roadmap: Linux networking, DNS, TCP, HTTP, TLS, cookies and sessions, captured with Wireshark and Burp Suite, plus an offline Python pcap summary.',
  tech: ['Ubuntu WSL2', 'Docker', 'Wireshark', 'Burp Suite Community', 'Python', 'Scapy', 'pytest', 'Gitleaks'],
  concepts: [
    'Six lab checkpoints with notes, screenshots, and packet captures',
    'Offline `scripts/pcap_summary.py` reads captures; it does not sniff or decrypt TLS',
    'CI: Gitleaks on full Git history, pytest, and a screenshot metadata check',
  ],
  caseStudy: {
    summary:
      'Stage 1 networking and web-authentication lab by Asad Ali Hassan. Six checkpoints cover interfaces, routes, DNS, TCP handshake and teardown, TLS, a localhost login flow, and cookie attributes versus Local Storage. Evidence is Wireshark captures, Burp Suite notes, and redacted screenshots. `scripts/pcap_summary.py` summarises the committed pcaps offline. Follow-up hardening on 22 November 2026 added handshake timeouts, omitted-path counts, byte counters, `scripts/tls_check.py`, Gitleaks, and a screenshot metadata check.',
    context: [
      'Labs ran on Ubuntu WSL2, Docker Desktop, a local OWASP Juice Shop, Windows Wireshark, and Burp Suite Community. The localhost login used HTTP; a separate example.com test used TLS.',
      'The packet summary lists DNS queries, handshake candidates, and plaintext HTTP/1.x request lines for known lab routes. It does not reassemble TCP streams or decrypt TLS. Other paths, queries, headers, and bodies are suppressed.',
      'Publication copies of authentication screenshots use opaque redaction. Original authentication screenshots stay out of Git via `.gitignore`. The README treats that review as bounded, not as proof that every secret is absent.',
    ],
    securityRequirements: [
      'Packet analysis stays offline: no live sniffing, no packets sent, no TLS keys, and no elevated privileges for `pcap_summary.py`.',
      '`tls_check.py` uses `ssl.create_default_context()` with TLS 1.2 as the minimum, verifies the chain and hostname, and has no option to turn verification off.',
      'Committed screenshots must carry no EXIF or PNG text chunks (`scripts/check_metadata.py`). Gitleaks scans staged changes locally and the full Git history in CI, with `--redact`.',
      'CI uses a read-only token. The Gitleaks image is pinned by version and digest.',
    ],
    pipeline: [
      {
        title: 'Lab evidence',
        items: [
          'Notes `notes/01-network.md` through `notes/06-cookies-and-sessions.md`, plus `burp/login-flow.md`.',
          'Captures under `captures/`: DNS, TCP handshake and teardown, TLS encrypted and decrypted views, and cookie or login headers.',
        ],
      },
      {
        title: 'Offline scripts',
        items: [
          '`scripts/pcap_summary.py` against `captures/dns.pcap`, `tcp.pcap`, and `tls.pcap`.',
          '`scripts/tls_check.py`, `scripts/check_metadata.py`, and `scripts/strip_metadata.py`.',
          'pytest under `tests/` for the scripts; certificates for TLS tests are created in a temporary folder.',
        ],
      },
      {
        title: 'CI (ci.yml)',
        items: [
          '`secret-scan`: Gitleaks in git mode on the full history, official image pinned by version and digest.',
          '`tests`: Python 3.12, pytest, and the screenshot metadata check.',
        ],
      },
    ],
    controls: [
      '`SAFE_ROUTES` allowlist; omitted HTTP paths increment `http_paths_omitted`. Query strings and fragments are cut before the match.',
      'Pending SYNs expire after `--handshake-timeout` seconds of capture time (default 10). FIN or RST already cleared pending entries.',
      'Byte counters record TCP payload length and TLS port 443 bytes in each direction. Lengths only, never content. Ethernet padding is not counted.',
      'A `PASS` from `tls_check.py` means the server presented a valid certificate for that name. It does not mean the site is trustworthy.',
    ],
    evidence: [
      'Public repository: https://github.com/asadyare/how-systems-talk',
      'Packet summary: https://github.com/asadyare/how-systems-talk/blob/main/scripts/pcap_summary.py',
      'Lab notes: https://github.com/asadyare/how-systems-talk/tree/main/notes',
      'CI workflow: https://github.com/asadyare/how-systems-talk/blob/main/.github/workflows/ci.yml',
    ],
    diagramUrl: null,
    diagramCaption: null,
  },
}

export const jwtAuthLabStudy = {
  slug: 'jwt-auth-lab',
  category: ROADMAP_CATEGORY,
  title: 'Identity and JWT Auth Lab',
  shortTitle: 'JWT Auth Lab',
  order: 6,
  repoUrl: 'https://github.com/asadyare/jwt-auth-lab',
  repos: [
    {
      label: 'GitHub',
      url: 'https://github.com/asadyare/jwt-auth-lab',
      badgeUrl: 'https://github.com/asadyare/jwt-auth-lab/actions/workflows/tests.yml/badge.svg',
    },
  ],
  createdAt: '2026-11-21T18:34:37Z',
  badgeUrl: 'https://github.com/asadyare/jwt-auth-lab/actions/workflows/tests.yml/badge.svg',
  tags: ['FastAPI', 'JWT', 'OAuth', 'OIDC', 'Keycloak', 'Argon2id', 'pytest'],
  featured: true,
  icon: KeyIcon,
  accent: 'secondary',
  goal:
    'Stage 2: a FastAPI login service that was attacked and then hardened — JWT checks, stolen-token replay, BOLA and BFLA, refresh rotation, and a local Keycloak OAuth/OIDC flow.',
  tech: ['Python', 'FastAPI', 'JWT (HS256)', 'Argon2id', 'Keycloak', 'pytest', 'Gitleaks', 'pip-audit'],
  concepts: [
    'Least privilege on the server: ownership checks and an admin role, not a hidden UI',
    'Stolen access tokens die after logout (`jti` deny-list) and `/logout-all` (`ver`)',
    'Refresh tokens are single-use; reuse revokes the family and raises a server-side alert',
  ],
  caseStudy: {
    summary:
      'Stage 2 identity lab: a small FastAPI service with register, login, notes, admin user listing, refresh, and logout. Access tokens are HS256 JWTs. The server accepts only HS256 and requires `sub`, `role`, `iss`, `aud`, `iat`, `exp`, `jti`, `ver`, and `fam`. Passwords use Argon2id. Attacks covered tampered roles, `alg: none`, wrong issuer or audience, expired tokens, BOLA, BFLA, username enumeration, stolen tokens after logout, and refresh-token reuse. Lab 7 ran the authorisation code flow with PKCE against a local Keycloak 26 realm, including MFA. All attacks targeted the author’s own code on a local machine.',
    context: [
      'Authentication proves identity. Authorisation decides what that identity may do. Hiding an admin menu in the UI is not authorisation; the server checks role and ownership on the request.',
      'Login returns the same message for a wrong password and an unknown user, and hashes a dummy Argon2 value so the work matches. Refresh tokens are random strings; only their SHA-256 hash is stored.',
      'Against Keycloak, a reused authorisation code, a wrong PKCE verifier, and an unregistered redirect URI were rejected. After MFA, a token stolen after login still worked until the session was ended server-side.',
    ],
    securityRequirements: [
      'JWT signature, algorithm, issuer, audience, expiry, `jti`, and token version are checked. A normal user cannot list users or read another user’s note.',
      'Logout revokes the access token `jti` and its refresh family. `/logout-all` bumps the user’s token version so other sessions die.',
      'Refresh reuse returns the same 401 as any bad refresh token and logs `ALERT refresh token reuse` with username and family id, never the token.',
      'Users, token versions, revoked `jti`s, revoked families, and refresh fingerprints persist to a local state file. An unreadable state file stops startup. `.env` stays out of Git.',
    ],
    pipeline: [
      {
        title: 'Service',
        items: [
          '`POST /register`, `POST /login`, `GET /me`, notes endpoints, `GET /admin/users`, `POST /refresh`, `POST /logout`, `POST /logout-all`.',
          'Access JWT lifetime 15 minutes; refresh token 7 days and single-use, with rotation.',
        ],
      },
      {
        title: 'Security tests',
        items: [
          '`tests/test_security.py` holds 30 pytest cases. Most assert that an attack fails.',
          'Each run makes its own random `JWT_SECRET`. Selected fixes were removed on purpose to confirm the matching test failed.',
        ],
      },
      {
        title: 'CI (tests.yml)',
        items: [
          'Read-only token. Gitleaks git-mode scan of the full history, image pinned by version and digest, `--redact`.',
          'pytest security tests and `pip-audit` on `requirements.txt`. Local pre-commit runs Gitleaks on staged changes.',
        ],
      },
    ],
    controls: [
      'Owner check on notes returns 404 so identifiers are not confirmed. Admin listing requires `role == admin`.',
      'Revocation and token version survive restart. Admin is seeded only if missing, and seed never lowers `token_version`.',
      'State file mode 0600. It stores Argon2 hashes and refresh fingerprints, not raw tokens or passwords.',
      'Known limits in the README: single-process JSON state, notes still in memory, no `/login` rate limit, HS256 shared secret.',
    ],
    evidence: [
      'Public repository: https://github.com/asadyare/jwt-auth-lab',
      'Attack and fix table: repository README',
      'OAuth, OIDC, and MFA notes: https://github.com/asadyare/jwt-auth-lab/blob/main/notes/07-oauth-oidc-mfa.md',
      'CI workflow: https://github.com/asadyare/jwt-auth-lab/blob/main/.github/workflows/tests.yml',
    ],
    diagramUrl: null,
    diagramCaption: null,
  },
}

export const owaspBreakFixLabStudy = {
  slug: 'owasp-break-fix-lab',
  category: ROADMAP_CATEGORY,
  title: 'OWASP Break-and-Fix Lab',
  shortTitle: 'OWASP Break-Fix Lab',
  order: 7,
  repoUrl: 'https://github.com/asadyare/owasp-break-fix-lab',
  repos: [
    {
      label: 'GitHub',
      url: 'https://github.com/asadyare/owasp-break-fix-lab',
      badgeUrl: 'https://github.com/asadyare/owasp-break-fix-lab/actions/workflows/security.yml/badge.svg',
    },
  ],
  createdAt: '2026-12-09T16:44:53Z',
  badgeUrl: 'https://github.com/asadyare/owasp-break-fix-lab/actions/workflows/security.yml/badge.svg',
  tags: ['OWASP Top 10', 'FastAPI', 'SQLi', 'XSS', 'SSRF', 'IDOR', 'Semgrep'],
  featured: true,
  icon: ShieldExclamationIcon,
  accent: 'primary',
  goal:
    'Stage 3: four OWASP Top 10 bugs planted, exploited, tested, and fixed in a FastAPI app, then compared with Semgrep and OWASP ZAP, with SHA-pinned CI gates.',
  tech: ['Python', 'FastAPI', 'pytest', 'Semgrep', 'OWASP ZAP', 'Gitleaks', 'pip-audit', 'GitHub Actions'],
  concepts: [
    'SQL injection, stored XSS, IDOR, and SSRF each have a failing test, a fix, and notes',
    'Lab 6: Semgrep and ZAP each caught one of the four planted bugs',
    'CI pins Actions to commit SHAs; Semgrep runs with `--error` and two pinned SQL rules',
  ],
  caseStudy: {
    summary:
      'Stage 3 AppSec lab. A small FastAPI app carried four planted bugs: SQL injection in `/search`, stored XSS in `/notes`, IDOR in `/orders`, and SSRF in `/fetch`. Each bug was exploited, proved with a test, and fixed: a parameterised query, `html.escape` plus CSP, an ownership check that returns 404, and a scheme and host allowlist. Lab 6 ran Semgrep and OWASP ZAP against the plant commits. Lab 7 added a SHA-pinned security workflow and broke each fix on purpose to see which job failed. Tokens and secrets in the repository are fake lab values. Testing stayed on a local machine and PortSwigger Web Security Academy labs.',
    context: [
      'The README maps earlier findings to the OWASP Top 10 2025 list in `notes/01-owasp-map.md`. Write-ups for each bug live under `notes/`.',
      'Semgrep 1.188 with `--config=auto` caught the SQL injection. It missed stored XSS and IDOR, and flagged SSRF only as a generic `urlopen` warning that still fires after the allowlist fix. ZAP’s API scan reported SQL injection as a warning and missed the other three bugs. The baseline scan found three URLs, all 404s, because the app has no links to crawl.',
      'IDOR and SSRF were found by manual testing. A passing scan did not mean the application was secure. ZAP is documented as a local comparison and as a planned preview scan; the current CI workflow does not run ZAP.',
    ],
    securityRequirements: [
      'Every fix has a regression test. pytest is a CI job, because Semgrep missed XSS, IDOR, and the SSRF allowlist in the Lab 7 break exercises.',
      'Semgrep must fail the job on findings (`--error`). Configs are `p/python`, `p/owasp-top-ten`, and two pinned SQL rules so CI stays repeatable.',
      'Gitleaks checks the full Git history. `permissions` on the workflow are `contents: read`.',
      'GitHub Actions are pinned to full commit SHAs after the first Semgrep run treated mutable `@v4` tags as a supply-chain finding.',
    ],
    pipeline: [
      {
        title: 'Break and fix',
        items: [
          'SQLi: `Gifts\' OR 1=1--` leaked an unreleased product; fix is a parameterised query.',
          'Stored XSS: a payload stored by alice ran in bob’s browser; fix is `html.escape` and CSP.',
          'IDOR: alice read bob’s order 2; fix is an ownership check and 404.',
          'SSRF: `/fetch` reached `/internal/admin` and its token; fix is a scheme and host allowlist. The allowlist checks the host name, not the resolved IP, and `urlopen` follows redirects.',
        ],
      },
      {
        title: 'Scanner comparison (Lab 6)',
        items: [
          'Each plant commit was scanned on its own port with Semgrep and ZAP API scan against `/openapi.json`.',
          'On the fixed app, ZAP reported 0 FAIL and 6 WARN, all missing security headers.',
        ],
      },
      {
        title: 'CI (security.yml)',
        items: [
          '`tests`: Python 3.14, install `requirements.txt`, `pytest -q`.',
          '`semgrep`: container `semgrep/semgrep`, `--error`, OWASP and Python configs plus the two SQL rules.',
          '`gitleaks` on full history; `pip-audit` on `requirements.txt`.',
        ],
      },
    ],
    controls: [
      '`.semgrepignore` excludes `evidence/` after ZAP HTML reports produced `plaintext-http-link` noise.',
      'The surviving `dynamic-urllib-use-detected` finding is accepted in-code with a `# nosemgrep` comment that states the scheme and host allowlist.',
      'Lab 7 break branches showed pytest catching SQLi, XSS, IDOR, and SSRF regressions, and Gitleaks catching a fake secret. Semgrep did not fail those four code breaks with the configs then in CI; the SQL rules were added afterwards.',
    ],
    evidence: [
      'Public repository: https://github.com/asadyare/owasp-break-fix-lab',
      'Scanner comparison: https://github.com/asadyare/owasp-break-fix-lab/blob/main/notes/06-scanners.md',
      'CI regression notes: https://github.com/asadyare/owasp-break-fix-lab/blob/main/notes/07-ci-regression.md',
      'CI workflow: https://github.com/asadyare/owasp-break-fix-lab/blob/main/.github/workflows/security.yml',
    ],
    diagramUrl: null,
    diagramCaption: null,
  },
}

export const k8sCloudHardeningLabStudy = {
  slug: 'k8s-cloud-hardening-lab',
  category: ROADMAP_CATEGORY,
  title: 'Kubernetes and Cloud Hardening Lab',
  shortTitle: 'K8s Cloud Hardening',
  order: 8,
  repoUrl: 'https://github.com/asadyare/k8s-cloud-hardening-lab',
  repos: [
    {
      label: 'GitHub',
      url: 'https://github.com/asadyare/k8s-cloud-hardening-lab',
      badgeUrl: 'https://github.com/asadyare/k8s-cloud-hardening-lab/actions/workflows/security.yml/badge.svg',
    },
  ],
  createdAt: '2026-12-26T10:56:35Z',
  badgeUrl: 'https://github.com/asadyare/k8s-cloud-hardening-lab/actions/workflows/security.yml/badge.svg',
  tags: ['Kubernetes', 'Calico', 'Terraform', 'AWS', 'Trivy', 'Checkov', 'IRSA'],
  featured: true,
  icon: ServerStackIcon,
  accent: 'secondary',
  goal:
    'Stage 4: Kubernetes Goat on local Minikube, then non-root hardening, RBAC, Secrets Manager with IRSA, Calico default-deny, and AWS Terraform controls, gated by SHA-pinned CI.',
  tech: ['Minikube', 'Calico', 'Kubernetes Goat', 'Chainguard', 'Terraform', 'AWS', 'Trivy', 'Checkov', 'Gitleaks'],
  concepts: [
    'Vulnerable and hardened manifests sit side by side under `k8s/` and `terraform/`',
    'Container escape path closed with non-root uid 10001, read-only rootfs, and a SHA256-pinned image',
    'Active `protect-main` ruleset requires the four security checks before merge',
  ],
  caseStudy: {
    summary:
      'Stage 4 lab on a disposable local Minikube cluster named `k8s-goat`, with Calico, bound to `127.0.0.1`. Kubernetes Goat was used to show a container escape, cluster-admin RBAC, plaintext secrets, a flat network, and weak AWS Terraform. Hardened counterparts set a non-root Chainguard image pinned by SHA256, a namespace Role, AWS Secrets Manager with IRSA and External Secrets Operator, Calico default-deny ingress, and least-privilege IAM, S3, security groups, and KMS. CI scans the hardened trees with Trivy, Checkov, and Gitleaks. The README warns never to deploy the vulnerable manifests to a shared or internet-facing cluster.',
    context: [
      'Lab 1 mapped the control plane and bound the dashboard to `127.0.0.1` only. Later labs keep before and after command output under `evidence/`.',
      'The escape lab started from `privileged: true`, `hostPath: /`, host PID and IPC, and 12 HIGH CVEs. The hardened workload runs as uid 10001, drops all capabilities, uses a read-only root filesystem, and reports 0 HIGH or CRITICAL on the pinned image.',
      'AWS work is Terraform in this repository: wildcard IAM, public S3, world-open security groups, and unencrypted EBS on the vulnerable side; least privilege, S3 Public Access Block, KMS, security-group-to-security-group Postgres, and encrypted EBS on the hardened side.',
    ],
    securityRequirements: [
      'Exploits stay on the local Minikube lab. Vulnerable manifests are for comparison, not for a shared cluster.',
      'Hardened Kubernetes: no privileged escape settings; RBAC limited to `configmaps/app-config` `get`; `automountServiceAccountToken: false`.',
      'Secrets are not left as Base64 Kubernetes Secrets, plaintext env, or image layers. The documented pattern is AWS Secrets Manager, IRSA, and External Secrets Operator, with no secrets in Git.',
      'Calico `default-deny-ingress` plus an explicit allow. CI fails closed on HIGH or CRITICAL Trivy findings and on Checkov, with no `|| true`.',
    ],
    pipeline: [
      {
        title: 'Cluster labs',
        items: [
          'Container escape before and after: `evidence/02-escape-before.txt` and `evidence/02-escape-after.txt`.',
          'RBAC wildcard and `cluster-admin` replaced; after evidence is `evidence/03-rbac-after.txt` (`403 Forbidden`).',
          'Network: `big-monolith` to `default` succeeded before default-deny and timed out after (`exit 28`).',
        ],
      },
      {
        title: 'Secrets and Terraform',
        items: [
          'Secrets before and after: `evidence/04-secrets-before.txt` and the Secrets Manager, IRSA, and ESO pattern.',
          'Terraform Trivy: `evidence/06-terraform-trivy.txt` records 8 fails on the vulnerable tree and 0 HIGH or CRITICAL after hardening.',
        ],
      },
      {
        title: 'CI (security.yml) and protect-main',
        items: [
          '`trivy-k8s` and `trivy-terraform` scan `k8s/hardened` and `terraform/hardened` at HIGH and CRITICAL.',
          '`checkov` on `terraform/hardened` with `soft_fail: false`. `gitleaks` on full history.',
          'Actions pinned to commit SHAs. The active `protect-main` ruleset requires a pull request and those four checks. A test pull request that restored a privileged pod was blocked when `trivy-k8s` failed.',
        ],
      },
    ],
    controls: [
      'Namespace-scoped Role instead of wildcard `resources: ["*"]` and a cluster-admin service account.',
      'Checkov findings on first CI: explicit KMS key policy (`CKV2_AWS_64`) and S3 lifecycle (`CKV2_AWS_61`); four lab-only skips documented inline.',
      'NetworkPolicy mapped in the notes to an AWS VPC boundary. Dashboard and lab stay on localhost.',
    ],
    evidence: [
      'Public repository: https://github.com/asadyare/k8s-cloud-hardening-lab',
      'Attack versus hardening matrix: repository README',
      'CI gate notes: https://github.com/asadyare/k8s-cloud-hardening-lab/blob/main/notes/07-ci-gate.md',
      'CI workflow: https://github.com/asadyare/k8s-cloud-hardening-lab/blob/main/.github/workflows/security.yml',
    ],
    diagramUrl: null,
    diagramCaption: null,
  },
}

export const detectionResponseLabStudy = {
  slug: 'detection-response-lab',
  category: ROADMAP_CATEGORY,
  title: 'Detection and Response Lab',
  shortTitle: 'Detection Response Lab',
  order: 9,
  repoUrl: 'https://github.com/asadyare/detection-response-lab',
  repos: [
    {
      label: 'GitHub',
      url: 'https://github.com/asadyare/detection-response-lab',
      badgeUrl:
        'https://github.com/asadyare/detection-response-lab/actions/workflows/detection-ci.yml/badge.svg',
    },
  ],
  createdAt: '2026-12-26T13:09:07Z',
  badgeUrl:
    'https://github.com/asadyare/detection-response-lab/actions/workflows/detection-ci.yml/badge.svg',
  tags: ['Sigma', 'Loki', 'Grafana', 'Falco', 'MITRE ATT&CK', 'CloudTrail', 'NIST SP 800-61'],
  featured: true,
  icon: EyeIcon,
  accent: 'primary',
  goal:
    'Stage 5: a localhost Docker Compose SIEM, four-stage attack fixtures, Sigma and LogQL detections, Falco runtime rules, CloudTrail IAM detections, and a NIST SP 800-61 runbook.',
  tech: ['Docker Compose', 'Nginx', 'Promtail', 'Loki', 'Grafana', 'Sigma', 'Falco', 'Python', 'Gitleaks'],
  concepts: [
    'Benign and attack JSON fixtures so rules can show true positives and false positives',
    'Six Sigma rules plus LogQL alerts, mapped to MITRE ATT&CK',
    'CI replays fixtures, validates Falco rules, and runs Gitleaks; `protect-main` is active',
  ],
  caseStudy: {
    summary:
      'Stage 5 detection and response lab. A local SIEM on `127.0.0.1` runs a Python JSON app, Nginx, Promtail, Loki, and Grafana. Controlled traffic and a four-stage attack against `127.0.0.1:8080` produced benign and attack fixtures. Six Sigma rules and Loki LogQL alerts cover brute force, web exploit probes, sensitive-path reconnaissance, bulk export, CloudTrail access-key creation, AdministratorAccess attachment, and `StopLogging`. Falco `modern_ebpf` detected a shell and an `/etc/shadow` read in `lab-app-1`. `scripts/build_incident_timeline.py` builds a UTC timeline, and `runbooks/ir-01-compromised-account-and-iam.md` follows NIST SP 800-61. Attacks stayed on the local lab or on sanitised JSON fixtures.',
    context: [
      'Lab 1 confirmed five containers bound to localhost, Loki labels for app and nginx, and Grafana Explore queries on JSON logs.',
      'The four app attack stages are brute force then compromise (`T1110`), web exploit probes (`T1190`), sensitive path reconnaissance (`T1595`), and bulk export (`T1048`, 2,500 rows and 126,420 bytes versus 5 rows in normal traffic).',
      'CloudTrail fixtures cover `CreateAccessKey` on `prod-admin` (`T1098.001`), `AttachUserPolicy` of `AdministratorAccess` (`T1098`), and `StopLogging` on `org-security-trail` (`T1562.008`). Replay scripts reported 4/4 app stages and 3/3 CloudTrail steps with 0 false positives on those fixtures.',
    ],
    securityRequirements: [
      'Detection rules are code: Sigma under `rules/sigma/`, LogQL under `rules/logql/`, Falco under `rules/falco/`.',
      'Benign fixtures exist so a rule that fires on normal traffic is visible. Behaviour and thresholds are preferred to user-agent matching, which is easy to spoof.',
      'Falco rules are validated in CI before they are trusted. Live Falco used `engine.kind=modern_ebpf`.',
      'Incident handling preserves raw logs before containment. The runbook disables keys and attaches Deny rather than deleting the IAM user, so forensic evidence remains.',
    ],
    pipeline: [
      {
        title: 'Local SIEM and fixtures',
        items: [
          '`lab/` Compose stack; `attacks/` scripts against localhost; `fixtures/` for benign and attack JSONL or JSON.',
          'Promtail ships file logs to Loki; Grafana Explore queries `{job=~"app|nginx"} | json`.',
        ],
      },
      {
        title: 'Runtime and cloud detections',
        items: [
          'Custom Falco rules: unexpected shell in a container, and a sensitive credential file read. The `/etc/shadow` alert fired even when uid 10001 received Permission denied.',
          'False-positive note: Docker Desktop `kind-registry-mirror` healthchecks (`sh -c wget`) triggered Falco warnings, which is why production rules need container or image exceptions.',
        ],
      },
      {
        title: 'CI (detection-ci.yml) and protect-main',
        items: [
          '`replay-detections`: `validate_sigma.py`, `test_detections.py`, and `test_cloudtrail_detections.py`.',
          '`validate-falco`: `falcosecurity/falco:0.39.2 --validate` on the custom rules file.',
          '`gitleaks` on full history. `actions/checkout` and `gitleaks-action` are pinned to commit SHAs. The repository has an active `protect-main` ruleset.',
        ],
      },
      {
        title: 'Incident timeline and runbook',
        items: [
          '`build_incident_timeline.py` merged 20 demo-app attack events and 4 CloudTrail attack events into a 24-event UTC timeline.',
          'NIST SP 800-61 phases in the runbook: preparation, detection and analysis, containment, eradication, recovery, and post-incident activity.',
        ],
      },
    ],
    controls: [
      'App detections: `01-brute-force-login`, `02-web-exploit-probes`, `03-sensitive-path-recon`, `04-bulk-data-exfil`, each with a matching LogQL alert.',
      'CloudTrail detections: access-key persistence, AdministratorAccess attachment, and `StopLogging`.',
      'Containment guidance: revoke app sessions, disable keys for `dev-contractor` and the new `prod-admin` key, quarantine with Deny, and start CloudTrail logging again.',
    ],
    evidence: [
      'Public repository: https://github.com/asadyare/detection-response-lab',
      'MITRE coverage table: repository README',
      'Falco notes: https://github.com/asadyare/detection-response-lab/blob/main/notes/04-falco-runtime.md',
      'Runbook: https://github.com/asadyare/detection-response-lab/blob/main/runbooks/ir-01-compromised-account-and-iam.md',
      'CI workflow: https://github.com/asadyare/detection-response-lab/blob/main/.github/workflows/detection-ci.yml',
    ],
    diagramUrl: null,
    diagramCaption: null,
  },
}

export const roadmapStudies = [
  howSystemsTalkStudy,
  jwtAuthLabStudy,
  owaspBreakFixLabStudy,
  k8sCloudHardeningLabStudy,
  detectionResponseLabStudy,
]
