import { MonolythApp } from 'nesoi/lib/engine/apps/monolyth/monolyth.app';
import Nesoi from '$';

export default new MonolythApp('example-app', Nesoi)

  /**
   *  Package
   */

  .package({
    'author': 'nesoi community',
    'private': true
  })

  /**
   *  Modules
   */

  .modules([
    'example'
  ])

  
  /**
   *  Services
   */

  // Here you can declare a background services
  //.service(
    //...
  //)

  /**
   *  Authentication
   */

  .config.authn({
    // Here you declare authentication providers for the authentication users
    // declared on the space (nesoi.ts)
  })

  /**
   *  Buckets
   */

  .config.module('example', {
    buckets: {
      example: {
        // Here you can configure the `example` bucket for this app:
        // - adapter: The actual storage to use (default: memory, ephermeral)
        // - cache: How to cache this data on memory (default: undefined, no cache)
      }
    },
    trash: {
      // Here you can configure the soft-delete behavior of this module
    }
  })

  /**
   *  i18N
   */

  // A map of translations for error messages
  //.config.i18n(
  //)

  /**
   *  CLI & Compiler
   */

  .config.cli({
    adapters: {
      // You can use this to add custom features to the app's CLI
    }
  })

  .config.compiler({
    libPaths: [
      // Paths to be compiled by TypeScript and included on the final build (code)
    ],
    staticPaths: [
      // Paths to be included on the final build (static files)
    ],
    scripts: {
      // This allows running `npm run app` on the built app
      'app': 'bin/app.ts',
      'sandbox': 'bin/sandbox.ts'
    }
  } as any);

