"use strict";

let mongoDB = undefined;
const { tap, map, mapTo } = require("rxjs/operators");
const { Observable, defer } = require("rxjs");

const { CustomError } = require("@nebulae/backend-node-tools").error;

const CollectionName = 'GameId';

class GameIdDA {
  static start$(mongoDbInstance) {
    return Observable.create(observer => {
      if (mongoDbInstance) {
        mongoDB = mongoDbInstance;
        observer.next(`${this.name} using given mongo instance`);
      } else {
        mongoDB = require("../../../tools/mongo-db/MongoDB").singleton();
        observer.next(`${this.name} using singleton system-wide mongo instance`);
      }
      observer.next(`${this.name} started`);
      observer.complete();
    });
  }

  
  static insertNewId$(_id) {
    const collection = mongoDB.db.collection(CollectionName);
    return defer(() => collection.updateOne(
      { _id }, 
      {
        $setOnInsert: { _id, createdAt: Date.now() },
        $inc: { deliveries: 1}
      },
      { upsert: true }
    )).pipe(
      map(({result}) => result.nModified === 0 && result.upserted !== undefined),
    );
  }


}
/**
 * @returns {GameIdDA}
 */
module.exports = GameIdDA;
