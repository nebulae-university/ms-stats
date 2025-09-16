"use strict";

const Rx = require('rxjs');

const GameStatDA = require("./GameStatDA");
const GameIdDA = require("./GameIdDA");

module.exports = {
  /**
   * Data-Access start workflow
   */
  start$: Rx.concat(GameStatDA.start$(), GameIdDA.start$()),
  /**
   * @returns {GameStatDA}
   */
  GameStatDA,
  /**
   * @returns {GameIdDA}
   */
  GameIdDA,
};
