# Team Incident Dashboard

A React + TypeScript application built as part of a coding challenge.

It focuses on a clean incident management flow: listing, filtering, creating, and updating incidents with predictable loading, error, and validation states.

---

## Tech Stack

- **React**
- **TypeScript**
- **Vite**
- **React Query (TanStack Query)** for server-state management
- **Tailwind CSS**
- **Vitest + Testing Library**

---

## Getting Started

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

### The application will be available at:

```bash
http://localhost:5173
```

### Running Tests
#### Running All Tests
```bash
npm test
```

#### Run tests once (CI-style)
```bash
npm test:run
```

## Features

- List incidents with title, status, severity, assignee, and timestamps
- Filter incidents by status, severity, assignee (including **Unassigned**), and title search
- Create incidents with required field validation and user feedback
- Update incidents (edit) including **re-assigning / unassigning** assignees and changing status/severity
- Delete incidents with success feedback
- View incident status history
- Pagination for larger datasets
- Clear loading, error, and success states
- Responsive layout for common screen sizes

---

## Architecture & Design Notes

- Server-side state (incidents and users) is managed using **React Query**, providing caching, loading, error handling, and query invalidation.
- UI-specific state such as filters, pagination, and modal visibility is handled locally with React hooks.
- A feature-based folder structure is used to keep related logic and components close together.
- Incident creation and editing are handled in a modal to keep the user flow focused and avoid unnecessary routing complexity.
- Styling is implemented with **Tailwind CSS** to enable fast iteration and consistent UI patterns.

---

## Testing Approach

Tests focus on core behavior and edge cases rather than exhaustive coverage.

- Domain-level tests for filtering and option generation
- Model tests for form validation and patch generation
- Component tests for filters and modal behavior
- API client tests to verify request and error handling

---

## Accessibility Considerations

- Semantic HTML elements are used throughout
- All form controls are labeled
- Keyboard interaction is supported for core flows
- Modals include appropriate ARIA roles and attributes
- Disabled and loading states are clearly communicated

---

## Trade-offs & Limitations

- Routing was intentionally kept out of scope; incident details are displayed in a modal.
- Optimistic updates are limited to explicit loading and success feedback.
- Accessibility considerations focus on core flows rather than a full audit.

---

## Use of AI

AI tools were used as a productivity and learning aid during development.

- AI was used to speed up repetitive tasks such as test scaffolding and generating Tailwind CSS utility classes.
- React Query was intentionally chosen to explore a different server-state management approach.
- During this process, AI tools were used to validate concepts and clarify best practices related to React Query.
- All generated code was reviewed, adapted, and refined manually. Architectural decisions and final implementation choices were made by the developer.

## Screenshots

![Desktop view](docs/screenshot-4.png)

![Desktop view](docs/screenshot-7.png)

![Mobile view](docs/screenshot-1.png)

![Tablet view](docs/screenshot-8.png)