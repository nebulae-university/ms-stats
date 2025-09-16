'use strict'

const { iif } = require("rxjs");
const { tap } = require('rxjs/operators');
const { ConsoleLogger } = require('@nebulae/backend-node-tools').log;

const GameStatDA = require("./data-access/GameStatDA");
/**
 * Singleton instance
 * @type { GameStatES }
 */
let instance;

class GameStatES {

    constructor() {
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
            'GameStat': {
                "GameStatModified": { fn: instance.handleGameStatModified$, instance, processOnlyOnSync: true },
            }
        }
    };

    /**
     * Using the GameStatModified events restores the MaterializedView
     * This is just a recovery strategy
     * @param {*} GameStatModifiedEvent GameStat Modified Event
     */
    handleGameStatModified$({ etv, aid, av, data, user, timestamp }) {
        const aggregateDataMapper = [
            /*etv=0 mapper*/ () => { throw new Error('etv 0 is not an option') },
            /*etv=1 mapper*/ (eventData) => { return { ...eventData, modType: undefined }; }
        ];
        delete aggregateDataMapper.modType;
        const aggregateData = aggregateDataMapper[etv](data);
        return iif(
            () => (data.modType === 'DELETE'),
            GameStatDA.deleteGameStat$(aid),
            GameStatDA.updateGameStatFromRecovery$(aid, aggregateData, av)
        ).pipe(
            tap(() => ConsoleLogger.i(`GameStatES.handleGameStatModified: ${data.modType}: aid=${aid}, timestamp=${timestamp}`))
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