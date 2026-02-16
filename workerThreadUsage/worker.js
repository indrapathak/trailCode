const {Worker} = require('worker_threads');

const taskWorker = new Worker('./task.js');

taskWorker.on('message', (data) => {
    console.log('message is', data);
});

taskWorker.on('error', (err) => {
    console.log('error is', err);
});



