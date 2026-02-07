# OpenClaw Custom Dashboard

This is a custom dashboard for OpenClaw that integrates all the installed skills into a modern interface.

## Deployment to Render

To deploy this dashboard to Render:

1. Create a new GitHub repository with these files
2. Connect your GitHub repository to Render
3. Choose "Web Service" as the environment
4. Set the following settings:
   - Environment: Docker
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Auto Deploy: Off (recommended for initial deployment)

5. Set environment variables:
   - `NODE_ENV`: production
   - `PORT`: 10000 (Render will provide this automatically)

## Manual Deployment Steps

If you prefer to deploy manually:

1. Create a new repository on GitHub with these files
2. Go to https://render.com and sign in
3. Click "New +" and select "Web Service"
4. Connect your GitHub account and select the repository
5. Configure the service with the settings above
6. Click "Create Web Service"

## Local Development

To run locally:

```bash
npm install
npm start
```

The dashboard will be available at http://localhost:18789

## Features

- Modern responsive design
- Integration with all installed OpenClaw skills
- Real-time status indicators
- Quick action controls
- Skill category organization