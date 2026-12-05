# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are people participating in collaborative events—especially students and makers at game jams, hackathons, and creative build events—who want to find a team or discover projects. Event organizers are a secondary audience who share event details and coordinate participants.

## Product Purpose

Huddle helps people meet collaborators through events. Participants join an event, create a lightweight profile, browse open projects and people, and invite or request to join a team.

## Positioning

Collaboration is organized around each event. Profiles and team-seeking status are scoped to that event, while projects clearly show the roles and skills they still need.

## Operating Context

Participants may arrive from an event invite link or code, scan projects and people before choosing a team, and need to understand availability and deadlines quickly. Organizers share announcements and event links.

## Capabilities and Constraints

- Email and Google authentication use Supabase Auth.
- Event participants can maintain a short profile with roles, skills, interests, availability, experience, and a project link.
- Projects include a description, deadline, team size, roles or skills needed, and recruiting/full status.
- A person's status is per event: Looking for a team, Just browsing, or On a team. Proposed behavior to confirm before backend implementation: default new participants to Just browsing and derive On a team from active project membership.
- Project status is separate: Recruiting or Full.
- The current implementation has no event/project database schema. Signed-in collaboration screens are a front-end prototype and sample content/actions are not persisted.

## Brand Commitments

- Product name: Huddle.
- Product references: Discord, Reddit, and Twitch as community, discovery, and live-event collaboration platforms. Borrow interaction patterns that support collaboration; do not copy their visual identities.
- The interface should feel clear, clean, and easy on the eyes.

## Evidence on Hand

- User-provided prototype requirements and event/project examples in the conversation.
- Current React/Vite app and Supabase email/Google authentication setup.
- No user testimonials, usage metrics, or production event data were provided.

## Product Principles

1. Make event context and current status obvious.
2. Show real open roles and team capacity before asking someone to apply.
3. Keep browsing, inviting, and applying lightweight and reversible.
4. Make sample or incomplete functionality honest rather than implying it has been saved.

