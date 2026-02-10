# Doodle - Meeting Time Picker

## Problem & Context
Scheduling a meeting across a group of people is a pain. Everyone has different availability, and coordinating over chat or email turns into an endless back-and-forth. Users need a simple way to propose a few time slots, share a link, and see where everyone overlaps -- just like Doodle, but stripped to the essentials.

## User Persona
Anyone who needs to schedule a meeting with 2 or more people -- team leads, friends planning a dinner, club organizers. They want something fast that doesn't require anyone to create an account.

## User Stories

1. As an organizer, I want to create a new meeting poll with a title and optional description so that participants know what the meeting is about.
2. As an organizer, I want to add several proposed date/time slots to the poll so that participants can indicate their availability.
3. As an organizer, I want to get a shareable link after creating the poll so that I can send it to participants via any channel (email, chat, etc.).
4. As a participant, I want to open the shared link, enter my name, and check which time slots work for me so that the organizer can see my availability.
5. As an organizer or participant, I want to see a summary grid showing all participants' responses so that I can quickly identify the best time slot (the one with the most votes).

## MVP Scope Notes

### In scope
- Create a poll: title, optional description, one or more date/time slots
- Shareable link (unique URL per poll)
- Respond to a poll: enter name, check available slots
- View results: grid/table of all responses with vote counts per slot
- No login or accounts required -- anyone with the link can respond

### Out of scope
- User authentication / accounts
- Editing or deleting responses after submission
- Organizer-only admin controls (closing poll, deleting poll)
- Calendar integrations
- Email/notification system
- Time zone handling (all times displayed as entered)
- Comments or chat on polls

## Tech Constraints
- Web app, responsive for mobile web
- No authentication -- fully anonymous, link-based access
- Needs a lightweight backend or serverless function to persist polls and responses (data cannot be local-storage-only since multiple users access the same poll)
