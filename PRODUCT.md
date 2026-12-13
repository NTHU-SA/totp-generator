# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Users who need to recreate or view a time-based one-time password in a desktop browser.

## Product Purpose

Generate a TOTP entirely in the browser from a Base32 secret. Success means the current code is correct, visibly refreshes on schedule, and can be copied quickly.

## Operating Context

The tool can be opened directly in a browser, configured with URL parameters, and bookmarked or shared with the current settings.

## Capabilities and Constraints

- Generate TOTP codes locally in the browser with SHA1, SHA256, or SHA512.
- Configure the application name, Base32 secret, digit count, and refresh period.
- Keep generator settings synchronized with the URL.
- Preserve the existing TOTP generation and interaction logic during visual redesign.
- Never alter or reinterpret the user's TOTP secret as part of the redesign.

## Brand Commitments

- Preserve the NTHU Student Association brand.
- Follow the supplied `Neutral Tool UI` design specification as the replacement visual system.

## Evidence on Hand

- The existing static Vue application and public assets are available under `public/`.
- The repository README documents URL configuration and the browser-only TOTP workflow.
- No independent visual research or validation data is available; do not invent usage claims, endorsements, or security guarantees.

## Product Principles

- Make the current code immediately scannable and actionable.
- Keep settings explicit and secondary to the primary task.
- Preserve browser-only behavior and shareable configuration.
- Use clear, accessible states without changing the generator's core logic.

## Accessibility & Inclusion

Maintain keyboard-operable controls, visible labels, clear focus indicators, sufficient contrast, and readable Traditional Chinese/English UI text.
