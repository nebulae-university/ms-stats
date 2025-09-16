"use strict";

const Rx = require('rxjs');

const GameStatDA = require("./GameStatDA");

module.exports = {
  /**
   * Data-Access start workflow
   */
  start$: Rx.concat(GameStatDA.start$()),
  /**
   * @returns {GameStatDA}
   */
  GameStatDA: GameStatDA,
};
