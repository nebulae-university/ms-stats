import React from 'react';
import { Redirect } from 'react-router-dom';
import i18n from './i18n'

const auth = ["GAME_STAT_READ"];

export const MicroFrontendConfig = {
    settings: {
        layout: {}
    },
    auth,
    routes: [
        { 
            path: '/game-stat-mng/game-stats/:gameStatId/:gameStatHandle?',
            component: React.lazy(() => import('./game-stat/GameStat'))
        },
        {
            path: '/game-stat-mng/game-stats',
            component: React.lazy(() => import('./game-stats/GameStats'))
        },
        {
            path: '/game-stat-mng',
            component: () => <Redirect to="/game-stat-mng/game-stats" />
        }
    ],
    navigationConfig: [
        {
            'id': 'settings',
            'type': 'collapse',
            'icon': 'settings',
            'priority': 100,
            children: [{
                'id': 'stats-game-stat-management',
                'type': 'item',
                'icon': 'business',
                'url': '/game-stat-mng',
                'priority': 2000,
                auth
            }]
        }
    ],
    i18nLocales: i18n.locales
};

