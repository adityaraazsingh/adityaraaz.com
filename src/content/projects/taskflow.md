---
title: 'TaskFlow'
tag: 'Full Stack · SaaS'
summary: >-
  Project and task management tool where users create projects, add tasks and
  collaborate via comments. Architected end-to-end with an AI coding agent for
  requirement breakdown and design decisions, while independently validating
  logic, testing and code quality.
stack: ['Angular', 'Spring Boot', 'Java', 'Redis', 'Liquibase', 'RabbitMQ', 'Docker']
website: 'https://taskflow-adityaraazsinghs-projects.vercel.app'
websiteLabel: 'taskflow.vercel.app'
github: 'https://github.com/adityaraazsingh/taskflow'
order: 1
highlights:
  - Built a multi-tenant data model with per-tenant schema generation via Liquibase and tenant-aware caching using Redis.
  - Implemented JWT-based authentication that embeds tenant ID in the token for request-level tenant isolation, with refresh tokens for automatic session renewal.
  - Used RabbitMQ for asynchronous, event-driven communication between services.
---
