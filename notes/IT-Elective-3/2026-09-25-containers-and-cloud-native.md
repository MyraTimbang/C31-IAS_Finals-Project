---
subject: IT Elective 3
date: 2026-09-25
type: discussion
tags: [elective3, docker, kubernetes, containers]
---

# Container and Cloud-Native Computing

## The problem
The *"it only works on my machine"* curse.

## Docker, as a meal
| Docker concept | Meal analogy |
|---|---|
| Dockerfile | The recipe |
| Docker image | A frozen meal made from that recipe |
| Container | The actual live app; running, live, hot meal |
| Image registry | The fridge, ig |

## Docker Compose vs Kubernetes
Both are container orchestration tools, but at entirely different scales.

| Tool | Scope | Best for |
|---|---|---|
| Docker Compose | Multiple containers on a **single host** | Local development |
| Kubernetes | Containers across a **cluster of multiple machines** | Production scaling |

Source: https://www.theserverside.com/blog/Coffee-Talk-Java-News-Stories-and-Opinions/What-is-Kubernetes-vs-Docker-Compose-How-these-DevOps-tools-compare/