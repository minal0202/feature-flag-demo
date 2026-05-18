# Feature Flag Demo Repository

This repository demonstrates a simple feature flag architecture with a React frontend and an Express backend.

## Project Structure

- `client/feature-flags/` - React application that fetches feature flags from the backend and toggles UI behavior.
- `server/` - Express API that serves feature flag configuration based on environment and project.

## Startup Instructions

### 1. Start the backend server

1. Open a terminal in `server/`.
2. Install dependencies if needed:
   ```powershell
   npm install
   ```
3. Start the Express server:
   ```powershell
   node server.js
   ```
4. The backend will run on `http://localhost:3001` by default.

### 2. Start the frontend app

1. Open a terminal in `client/feature-flags/`.
2. Install dependencies if needed:
   ```powershell
   npm install
   ```
3. Set environment variables and start the app.

For development, create a `.env` file in `client/feature-flags/` with:

```text
REACT_APP_ENVIRONMENT=development
REACT_APP_PROJECT=projectA
```

4. Start the React app:
   ```powershell
   npm start
   ```
5. The frontend will typically run on `http://localhost:3000`.

## Feature Flag Functionality

The backend exposes a simple endpoint with this pattern:

```
GET /api/feature-flags/:env/:project
```

It returns configuration values from `server/featureFlagConfig.js` for the requested environment and project.

Example supported environments and projects:

- `development` / `projectA`
- `development` / `projectB`
- `development` / `projectC`
- `production` / `projectA`
- `production` / `projectB`
- `production` / `projectC`

Example flags in the demo:

- `newUi` - toggles whether the new UI is enabled
- `betaFeature` - toggles a beta feature message

The React app fetches flags from the backend and uses them to render different UI states.

## Usage in Enterprise Applications

This demo illustrates a common enterprise pattern for managing runtime behavior with feature flags:

- Centralized configuration: feature flags are stored centrally and served by an API, so multiple clients can share the same rules.
- Environment-aware rollout: the backend supports separate configurations for `development`, `production`, and other environments.
- Project-specific targeting: different projects or application modules can have distinct flag sets.
- Fast rollout and rollback: feature flags allow teams to enable or disable functionality without redeploying code.

Enterprise usage benefits:

- Gradual feature rollout: enable features for specific customers, projects, or environments before full release.
- A/B testing and experimentation: flag values can be changed dynamically to measure impact.
- Safe deployments: disable problematic functionality immediately if issues arise in production.
- Compliance and canary releases: separate configurations for environments makes it easier to validate behavior before global release.

## Extending this Demo

To expand this repository for enterprise use, consider:

- Replacing the static `featureFlagConfig.js` with a database or configuration service.
- Adding authentication and authorization around the feature flag API.
- Supporting rules such as user segments, percentage rollouts, or tenant-specific flags.
- Caching or CDN layers for performance.
- A management UI for non-developers to toggle flags safely.

## Notes

- The app currently expects the backend at `http://localhost:3001`.
- The frontend uses `REACT_APP_ENVIRONMENT` and `REACT_APP_PROJECT` to request the right flag set.
