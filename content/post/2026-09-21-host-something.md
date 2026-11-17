---
title: If You Make Software, You Should Self-Host Something
slug: self-host-something
summary: Self-hosting can teach you a lot about how software runs on the web. Knowledge that is essential to being an excellent engineer.
date: 2026-09-21T00:00:00+00:00
featured: true
tags:
  - self-hosting
  - career-growth
atUri: "at://did:plc:zxe32ewap4um43mnonba4fyx/site.standard.document/3mwo4ekbu3626"
---
If you write software for your job, you probably write software that runs "in the cloud" somewhere that users access it over the internet.

Do you know how all of this works?

Probably not.

I don't doubt your skills and knowledge as a developer. Software deployments are so complex, even small companies have teams dedicated to managing deployment and uptime.

Self-hosting something--anything--can teach you a lot about how software runs on the web. Knowledge that is essential to being an [excellent engineer](/excellent-engineers/).

While your company might deploy with Kubernetes triggered by your git workflow, the fundamentals of how software runs on a computer aren't that different between a small self-hosted VPS and a k8s deployment.
## What Should You Self Host?

There are plenty of open source projects you can self-host these days. You can deploy any of these just to try them out and then tear down your server. Here are a few ideas:

- Host your blog with a [Caddy](https://caddyserver.com) or NGINX server in front of it.
- Run a [kan](https://kan.bn) instance for your own todo list.
- Deploy a WordPress site on a VPS.
- Deploy a [MiniFlux RSS reader](https://miniflux.app) (you do use RSS, right?)
- Run your own [password manager with Vaultwarden](https://apps.yunohost.org/app/vaultwarden).
- Run [Trivabble](https://trivabble.org), a Scrabble-like game with no rules.

## Where Should You Host?
1. Your own computer.
	1. Start here. You already have this computer! Edit your local `/etc/hosts` file to give yourself a fun domain that you can access from your local system. But you write software for the web, right? So you should deploy to a virtual private server.
2. A Virtual Private Server
	1. Find a provider of your choosing and deploy a small VPS. Get this connected to the internet and deploy an app. Find a free subdomain provider and connect it to your VPS.
3. A Computer at Home
	1. If you have a spare computer you can keep running, set up a web server on it. This will require more tinkering and probably require a reverse proxy to expose it to the public internet.

## How To Host?
1. Manual! You'll learn the most this way. Follow the install instructions on the app you chose to get it up and running. Once you can log in, celebrate!
2. Automated(ish). [YunoHost](https://yunohost.org) is a software for managing your server. Once you've done it manually, you'll appreciate all the work that's gone int to YunoHost. The docs help you understand how user roles work on the operating system and how applications are protected from reading one another's data.

## Self Host for Fun
You really don't need to keep apps up and running. Remember that the point is to get something out here, break it, and learn to fix it. Along the way you'll learn about unix systems, application processes, resource management, backups, downtime and application resiliance.

Try self-host something and have some fun.


