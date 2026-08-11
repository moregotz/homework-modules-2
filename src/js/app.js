import Game, { GameSavingData, readGameSaving, writeGameSaving } from './game.js';
const loadGame = readGameSaving();
const saveGame = writeGameSaving();


const game = new Game();
game.start();

/*import sum from './basic';

console.log('worked');

console.log(sum([1, 2]));*/