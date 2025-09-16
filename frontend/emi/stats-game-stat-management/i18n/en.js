export default {
  navigation: {
    'settings': 'Settings',
    'stats-game-stat-management': 'GameStats',
  },
  game_stats: {
    game_stats: 'GameStats',
    search: 'Quick search by name',
    add_new_game_stat: 'ADD NEW',
    add_new_game_stat_short: 'NEW',
    rows_per_page: 'Rows per page:',
    of: 'of',
    remove: 'Remove',
    table_colums: {
      name: 'Name',
      active: 'Active'
    },
    remove_dialog_title: "Do you want to delete the selected GameStats??",
    remove_dialog_description: "This action can not be undone",
    remove_dialog_no: "No",
    remove_dialog_yes: "Yes",
    filters: {
      title: "Filters",
      active: "Active"
    }
  },
  game_stat: {
    game_stats: 'GameStats',
    game_stat_detail: 'GameStat detail',
    save: 'SAVE',
    basic_info: 'Basic Info',
    name: 'Name',
    description: 'Description',
    active: 'Active',
    metadata_tab: 'Metadata',
    metadata: {
      createdBy: 'Created by',
      createdAt: 'Created at',
      updatedBy: 'Modified by',
      updatedAt: 'Modified at',
    },
    not_found: 'Sorry but we could not find the entity you are looking for',
    internal_server_error: 'Internal Server Error',
    update_success: 'GameStat has been updated',
    create_success: 'GameStat has been created',
    form_validations: {
      name: {
        length: "Name must be at least {len} characters",
        required: "Name is required",
      }
    },
  }
};