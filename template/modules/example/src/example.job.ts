import nesoi from "$";
import { NesoiDatetime } from "nesoi/lib/engine/data/datetime";

export default nesoi.job('example::example')
    .message('', $ => ({
        name: $.string
    }))
    .input('@')
    .output.raw<string>()
    .method(async $ => {
        const obj = await $.trx.bucket('example').create({
            name: $.msg.name,
            timestamp: NesoiDatetime.now()
        })

        console.log('Created the object:')
        console.log(obj);

        return 'Hi from The Job!';
    })