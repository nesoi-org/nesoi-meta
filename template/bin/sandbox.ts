import 'nesoi/tools/dotenv';

import { Log } from 'nesoi/lib/engine/util/log';
import App from '../apps/example.app';

Log.level = process.argv.includes('--debug') ? 'debug' : 'info';

async function main() {
  const daemon = await App.daemon({
    watch: process.argv.includes('--watch')
  });

  await daemon.trx('example')
    .run(async trx => {
        await trx.job('example').run({
          name: 'Some Object'
        })
    })
}

void main();
