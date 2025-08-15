import nesoi from "$";

export default nesoi.bucket('example::example')
    .model($ => ({
        id: $.int,
        name: $.string,
        timestamp: $.datetime
    }))