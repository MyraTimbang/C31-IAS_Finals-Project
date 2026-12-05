---
subject: Information Assurance and Security 1
date: 2026-08-22
type: discussion
tags: [ias1, cybersecurity, fundamentals]
---

# Intro to Cybersecurity

Cybersecurity terms are usually derived from military terminology (think ARPANET).

## Industry and career notes
- Actual demand: there are a lot of people, pero not qualified for entry-level cybersec (paraphrased from the discussion).
- Entry role to aim for: junior-level penetration tester.
- Middle East daw kapag mukha kang pera.
- **GitHub Student**: register with an edu email for free cloud credits; good way to familiarize yourself with cloud.
- **RootCon**: puwede makabuo ng connections.

## Three pillars of cybersecurity
| Pillar | Notes |
|---|---|
| People | The weakest link; the path of least resistance |
| Process | – |
| Technology | – |

## Terminology

### Testing and teams
| Term | Meaning |
|---|---|
| Black / gray / white box | Penetration testing by how much the tester knows beforehand |
| Pentest | Penetration testing (red team) |
| Red vs blue team | Attackers (ethical hacking) vs defenders |
| Rules of Engagement | The agreed limits of a security test |
| Active Directory | Microsoft directory service for managing users and devices in a network *(added)* |
| Cybersecurity retainer | Ongoing service agreement with a security provider *(added)* |

Red teams emulate the methods of real threat groups.

### Detection and response
| Term | Meaning |
|---|---|
| SIEM | Security Information and Event Management |
| EDR | Endpoint Detection and Response |
| DFIR | Digital forensics / incident response |
| C2 / C&C | Command and control: the methods and communication networks attackers use to remotely manage malware and compromised devices inside a target network |

- DFIR life cycle reference: https://www.ibm.com/think/topics/dfir

### Attacker tooling and services
| Term | Meaning |
|---|---|
| Cobalt Strike | Adversary-simulation tool, commonly abused as a C2 framework *(added)* |
| RDP | Remote Desktop Protocol; a Microsoft tool for controlling a computer remotely. Used by workers and IT for support and WFH, but also targeted by hackers to steal data or break into networks |
| Infostealer | Malware that steals credentials and data (ex. Vidar, RedLine, Raccoon) |
| MaaS | Malware as a Service |
| RaaS | Ransomware as a Service |
| IAB | Initial Access Broker |

### Vulnerabilities and attacks
- Binary exploitation
- Buffer overflow
- Man-in-the-middle attack
- DDoS

## Core security concepts
- **CIA Triad**: confidentiality, integrity, availability
- **Principle of least privilege (PoLP)**
- Data encryption at rest and in transit
- Digital signature
- SHA-256
- Risk acceptance
- Antivirus is a list (database) of patterns (files), always updating

## How attackers gain a foothold
**Phishing email**
- Invokes emotion (people are the weakest link)
- Social engineering
- Triggers the danger response (fight or flight)

## Introduction to security models
| Term | Nickname | Meaning |
|---|---|---|
| Assets | "The What" | What organizations protect (iniingatan) |
| Vulnerabilities | "The weakness" | – |
| Threats | "The Danger" | – |
| Risk | "The calculation" | Probability of a threat resulting in business impact |

## Frameworks
- MITRE ATT&CK: https://attack.mitre.org/
- **TTP**: Tactics, Techniques, and Procedures
- Tip: map out the crimes whenever sir discusses them, lol

> [!note] Philippines
> Mahina ang batas about this; see the National Privacy Commission.

## To look into
- [ ] Assembly code
- [ ] Penetration testing life cycle
- [ ] Dark patterns in HCI
- [ ] DevSecOps lifecycle
- [ ] Cloudflare shutdown