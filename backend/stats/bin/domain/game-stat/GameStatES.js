'use strict'

const { of } = require("rxjs");
const { tap, mergeMap } = require('rxjs/operators');
const { ConsoleLogger } = require('@nebulae/backend-node-tools').log;

const { GameStatDA, GameIdDA } = require("./data-access");
/**
 * Singleton instance
 * @type { GameStatES }
 */
let instance;

class GameStatES {

    constructor() {
        this.processedGameIdsMap = {};
    }

    /**     
     * Generates and returns an object that defines the Event-Sourcing events handlers.
     * 
     * The map is a relationship of: AGGREGATE_TYPE VS { EVENT_TYPE VS  { fn: rxjsFunction, instance: invoker_instance } }
     * 
     * ## Example
     *  { "User" : { "UserAdded" : {fn: handleUserAdded$, instance: classInstance } } }
     */
    generateEventProcessorMap() {
        return {
            'Game': {
                "GameModified": { fn: instance.handleGameModified$, instance, processOnlyOnSync: false },
            }
        }
    };

    /**
     * Using the GameStatModified events restores the MaterializedView
     * This is just a recovery strategy
     * @param {*} GameStatModifiedEvent GameStat Modified Event
     */
    handleGameModified$({ etv, aid, av, data, user, timestamp }) {
        const aggregateDataMapper = [
            /*etv=0 mapper*/ () => { throw new Error('etv 0 is not an option') },
            /*etv=1 mapper*/ (eventData) => { return { ...eventData, modType: undefined }; }
        ];
        delete aggregateDataMapper.modType;
        const aggregateData = aggregateDataMapper[etv](data);

        this.processedGameIdsMap[aid] = true;
        return GameIdDA.insertNewId$(aid).pipe(
            mergeMap((inserted => inserted ? GameStatDA.appendToBasicStats$(aggregateData) : of({})))
        )
    }
}


/**
 * @returns {GameStatES}
 */
module.exports = () => {
    if (!instance) {
        instance = new GameStatES();
        ConsoleLogger.i(`${instance.constructor.name} Singleton created`);
    }
    return instance;
};