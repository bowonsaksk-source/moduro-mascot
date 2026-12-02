#!/usr/bin/env node
// Prints Modu Pixel in a truecolor terminal.  Usage: node modu-pixel/print.js [happy|think|joy|wink|oops|sleepy]
const P = require('./sprite.js');
const e = process.argv[2] || 'happy';
console.log(P.ansi(e));
console.log('\x1b[1m modu\x1b[0m  ผู้ช่วยต่อโมดูลของ Moduro');
