"use strict";

const { empty, Observable } = require("rxjs");

const GameStatCRUD = require("./GameStatCRUD")();
const GameStatES = require("./GameStatES")();
const DataAcess = require("./data-access/");

module.exports = {
  /**
   * domain start workflow
   */
  start$: DataAcess.start$,
  /**
   * start for syncing workflow
   * @returns {Observable}
   */
  startForSyncing$: DataAcess.start$,
  /**
   * start for getting ready workflow
   * @returns {Observable}
   */
  startForGettingReady$: empty(),
  /**
   * Stop workflow
   * @returns {Observable}
   */
  stop$: DataAcess.stop$,
  /**
   * @returns {GameStatCRUD}
   */
  GameStatCRUD: GameStatCRUD,
  /**
   * CRUD request processors Map
   */
  cqrsRequestProcessorMap: GameStatCRUD.generateRequestProcessorMap(),
  /**
   * @returns {GameStatES}
   */
  GameStatES,
  /**
   * EventSoircing event processors Map
   */
  eventSourcingProcessorMap: GameStatES.generateEventProcessorMap(),
};
