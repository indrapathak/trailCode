const {parentPort, isMainThread} = require('worker_threads');

    let sum = 0;

    for (let i = 0; i < 10; i++) {
        sum += i;
    }

    parentPort.postMessage(sum);