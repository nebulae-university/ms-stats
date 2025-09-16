import { defer } from 'rxjs';
import { mergeMap, map } from 'rxjs/operators';

import graphqlService from '../../../../services/graphqlService';
import { StatsGameStatListing, StatsDeleteGameStat } from '../../gql/GameStat';

export const SET_GAME_STATS = '[GAME_STAT_MNG] SET GAME_STATS';
export const SET_GAME_STATS_PAGE = '[GAME_STAT_MNG] SET GAME_STATS PAGE';
export const SET_GAME_STATS_ROWS_PER_PAGE = '[GAME_STAT_MNG] SET GAME_STATS ROWS PER PAGE';
export const SET_GAME_STATS_ORDER = '[GAME_STAT_MNG] SET GAME_STATS ORDER';
export const SET_GAME_STATS_FILTERS_ORGANIZATION_ID = '[GAME_STAT_MNG] SET GAME_STATS FILTERS ORGANIZATION_ID';
export const SET_GAME_STATS_FILTERS_NAME = '[GAME_STAT_MNG] SET GAME_STATS FILTERS NAME';
export const SET_GAME_STATS_FILTERS_ACTIVE = '[GAME_STAT_MNG] SET GAME_STATS FILTERS ACTIVE';

/**
 * Common function to generate the arguments for the StatsGameStatListing query based on the user input
 * @param {Object} queryParams 
 */
function getListingQueryArguments({ filters: { name, organizationId, active }, order, page, rowsPerPage }) {
    const args = {
        "filterInput": { organizationId },
        "paginationInput": { "page": page, "count": rowsPerPage, "queryTotalResultCount": (page === 0) },
        "sortInput": order.id ? { "field": order.id, "asc": order.direction === "asc" } : undefined
    };
    if (name.trim().length > 0) {
        args.filterInput.name = name;
    }
    if (active !== null) {
        args.filterInput.active = active;
    }
    return args;
}

/**
 * Queries the GameStat Listing based on selected filters, page and order
 * @param {{ filters, order, page, rowsPerPage }} queryParams
 */
export function getGameStats({ filters, order, page, rowsPerPage }) {
    const args = getListingQueryArguments({ filters, order, page, rowsPerPage });    
    return (dispatch) => graphqlService.client.query(StatsGameStatListing(args)).then(result => {
        return dispatch({
            type: SET_GAME_STATS,
            payload: result.data.StatsGameStatListing
        });
    })
}

/**
 * Executes the mutation to remove the selected rows
 * @param {*} selectedForRemovalIds 
 * @param {*} param1 
 */
export function removeGameStats(selectedForRemovalIds, { filters, order, page, rowsPerPage }) {
    const deleteArgs = { ids: selectedForRemovalIds };
    const listingArgs = getListingQueryArguments({ filters, order, page, rowsPerPage });
    return (dispatch) => defer(() => graphqlService.client.mutate(StatsDeleteGameStat(deleteArgs))).pipe(
        mergeMap(() => defer(() => graphqlService.client.query(StatsGameStatListing(listingArgs)))),
        map((result) =>
            dispatch({
                type: SET_GAME_STATS,
                payload: result.data.StatsGameStatListing
            })
        )
    ).toPromise();
}

/**
 * Set the listing page
 * @param {int} page 
 */
export function setGameStatsPage(page) {
    return {
        type: SET_GAME_STATS_PAGE,
        page
    }
}

/**
 * Set the number of rows to see per page
 * @param {*} rowsPerPage 
 */
export function setGameStatsRowsPerPage(rowsPerPage) {
    return {
        type: SET_GAME_STATS_ROWS_PER_PAGE,
        rowsPerPage
    }
}

/**
 * Set the table-column order
 * @param {*} order 
 */
export function setGameStatsOrder(order) {
    return {
        type: SET_GAME_STATS_ORDER,
        order
    }
}

/**
 * Set the name filter
 * @param {string} name 
 */
export function setGameStatsFilterName(name) {    
    return {
        type: SET_GAME_STATS_FILTERS_NAME,
        name
    }
}

/**
 * Set the filter active flag on/off/both
 * @param {boolean} active 
 */
export function setGameStatsFilterActive(active) {
    return {
        type: SET_GAME_STATS_FILTERS_ACTIVE,
        active
    }
}

/**
 * set the organizationId filter
 * @param {string} organizationId 
 */
export function setGameStatsFilterOrganizationId(organizationId) {    
    return {
        type: SET_GAME_STATS_FILTERS_ORGANIZATION_ID,
        organizationId
    }
}



