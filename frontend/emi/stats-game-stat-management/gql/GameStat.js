import { gql } from 'apollo-boost';

export const StatsGameStatListing = (variables) => ({
    query: gql`
            query StatsGameStatListing($filterInput:StatsGameStatFilterInput ,$paginationInput:StatsGameStatPaginationInput,$sortInput:StatsGameStatSortInput){
                StatsGameStatListing(filterInput:$filterInput,paginationInput:$paginationInput,sortInput:$sortInput){
                    listing{
                       id,name,active,
                    },
                    queryTotalResultCount
                }
            }`,
    variables,
    fetchPolicy: 'network-only',
})

export const StatsGameStat = (variables) => ({
    query: gql`
            query StatsGameStat($id: ID!, $organizationId: String!){
                StatsGameStat(id:$id, organizationId:$organizationId){
                    id,name,description,active,organizationId,
                    metadata{ createdBy, createdAt, updatedBy, updatedAt }
                }
            }`,
    variables,
    fetchPolicy: 'network-only',
})


export const StatsCreateGameStat = (variables) => ({
    mutation: gql`
            mutation  StatsCreateGameStat($input: StatsGameStatInput!){
                StatsCreateGameStat(input: $input){
                    id,name,description,active,organizationId,
                    metadata{ createdBy, createdAt, updatedBy, updatedAt }
                }
            }`,
    variables
})

export const StatsDeleteGameStat = (variables) => ({
    mutation: gql`
            mutation StatsGameStatListing($ids: [ID]!){
                StatsDeleteGameStats(ids: $ids){
                    code,message
                }
            }`,
    variables
})

export const StatsUpdateGameStat = (variables) => ({
    mutation: gql`
            ,mutation  StatsUpdateGameStat($id: ID!,$input: StatsGameStatInput!, $merge: Boolean!){
                StatsUpdateGameStat(id:$id, input: $input, merge:$merge ){
                    id,organizationId,name,description,active
                }
            }`,
    variables
})

export const onStatsGameStatModified = (variables) => ([
    gql`subscription onStatsGameStatModified($id:ID!){
            StatsGameStatModified(id:$id){    
                id,organizationId,name,description,active,
                metadata{ createdBy, createdAt, updatedBy, updatedAt }
            }
    }`,
    { variables }
])