const {shift}=require('./algorithms');const [s,t]=require('fs').readFileSync(0,'utf8').trim().split(/\r?\n/);console.log(shift(s,t));
