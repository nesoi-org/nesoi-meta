# Nesoi Template

This is a base template with a minimal nesoi application.
The following commands are available out of the box:

- `compile`: Builds the element types into the `.nesoi` folder.
- `sandbox`: Runs the `bin/sandbox.ts` script, which shows how to import and use the app in a NodeJS environment
- `app`: Runs the application. If no background service is registered on the app, it closes immediately.
- `cli`: Runs the application CLI. It also runs all background services.
- `bundle`: Builds the elements and an application

After building the application, you can test the built version:

```
cd build/example-app
npm i

npm run sandbox
npm run app
npm run cli
```