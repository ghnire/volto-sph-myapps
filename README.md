# volto-sph-myapps

Personalized application launcher for Plone 6 and Volto 18.

## Overview

`@sphnl/volto-sph-myapps` provides a personalized My Apps listing
for the Sparknet intranet.

Employees can select their preferred applications, change their
display order, and save their preferences across browsers and devices.

Preferences are stored in Plone through the `sph-myapps` backend add-on.

## Features

- Personalized My Apps Listing Block variation
- Persistent application selection and ordering
- Drag-and-drop reordering
- Move Up and Move Down controls
- Add and remove applications
- Save and Cancel functionality
- Reset to centrally managed defaults
- Application icons and external links
- Permission-aware application selection
- Responsive configuration dialog

## Requirements

- Plone 6.0.x
- Volto 18.7.0
- React 18.2.0
- sph-myapps backend add-on
- apps.contenttype backend add-on

## Architecture

The solution consists of three independent components:

1. `apps.contenttype` manages application definitions.
2. `sph-myapps` stores personal preferences and central defaults.
3. `volto-sph-myapps` provides the frontend interface.

## Backend API

The frontend uses:

- `GET /++api++/@my-apps`
- `PATCH /++api++/@my-apps`

The backend returns an ordered `effective_app_uids` array containing
the applications available to the authenticated employee.

## Configuration

Register the add-on in `volto.config.js`:

```javascript
const addons = [
  '@sphnl/volto-sph-myapps',
];
```

Add a Listing Block and select the **My Apps** variation.

Configure the Listing Block to query App content objects.

The current implementation requires the Listing Block query to
include the available applications.

## Development

The add-on is developed against the existing Sparknet Volto 18.7.0
workspace on `ploneclone`.

Development source:

`/opt/plone/volto-sph-myapps`

The repository uses Git SHA-256 object identifiers.

## Status

Version 0.1.0 is under development.

The add-on has been tested with the development Plone backend.
It has not yet been released or deployed to production.

## License

MIT