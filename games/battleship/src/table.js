import * as TardiTable from '@juxhouse/tardi-core/table'
import { createGame, createBoardElement, updateBoardElement } from './shared/battleship-core.js'

(function () {
  // Old TVs (Chrome 38): flexbox and margins, no grid or gap; square cells are sized in squareBoardCells.
  var TABLE_STYLES = [
    '    :root {',
    '      font-size: 1.8vmin;',
    '    }',
    '',
    '    .table-game {',
    '      display: flex;',
    '      flex-direction: column;',
    '      height: 100%;',
    '      min-height: 0;',
    '    }',
    '',
    '    .table-game > * + * {',
    '      margin-top: 2vmin;',
    '    }',
    '',
    '    .table-game-title {',
    '      margin: 0;',
    '      font-size: 2rem;',
    '      line-height: 1.05;',
    '    }',
    '',
    '    .table-game-status {',
    '      margin: 0;',
    '      font-size: 1.1rem;',
    '      line-height: 1.2;',
    '      color: #cbd5e1;',
    '    }',
    '',
    '    .table-turn-banner {',
    '      margin: 0;',
    '      padding: 2vmin 3vmin;',
    '      border-radius: 5vmin;',
    '      background: #334155;',
    '      font-size: 2.4rem;',
    '      line-height: 1;',
    '      text-align: center;',
    '      font-weight: bold;',
    '      letter-spacing: .08em;',
    '      color: #e2e8f0;',
    '    }',
    '',
    '    .table-game-boards {',
    '      display: flex;',
    '      flex: 1;',
    '      min-height: 0;',
    '    }',
    '',
    '    .table-game-panel {',
    '      display: flex;',
    '      flex-direction: column;',
    '      flex: 1 1 0;',
    '      min-width: 0;',
    '      box-sizing: border-box;',
    '      min-height: 0;',
    '      overflow: hidden;',
    '    }',
    '',
    '    .table-game-panel + .table-game-panel {',
    '      margin-left: 2.5vmin;',
    '    }',
    '',
    '    .table-game-panel > * + * {',
    '      margin-top: 1vmin;',
    '    }',
    '',
    '    .table-game-panel > .board-grid {',
    '      margin-top: auto;',
    '      margin-bottom: auto;',
    '    }',
    '',
    '    .table-game-panel-title {',
    '      margin: 0;',
    '      font-size: 1.7rem;',
    '      line-height: 1.05;',
    '    }',
    '',
    '    .table-game-panel-note {',
    '      margin: 0;',
    '      font-size: 1.1rem;',
    '      line-height: 1.15;',
    '      color: #cbd5e1;',
    '    }',
    '',
    '    .table-game-header {',
    '      display: flex;',
    '      flex-direction: column;',
    '    }',
    '',
    '    .table-game-header > * + * {',
    '      margin-top: 1vmin;',
    '    }',
    '',
    '    .board-grid {',
    '      display: flex;',
    '      flex-direction: column;',
    '      width: 100%;',
    '      max-width: calc((100vh - 44vmin) * 0.88);',
    '      align-self: center;',
    '      flex: 0 1 auto;',
    '    }',
    '',
    '    .board-grid > * + * {',
    '      margin-top: 0.5vmin;',
    '    }',
    '',
    '    .board-row {',
    '      display: flex;',
    '    }',
    '',
    '    .board-row > * {',
    '      flex: 1 1 0;',
    '      min-width: 0;',
    '    }',
    '',
    '    .board-row > * + * {',
    '      margin-left: 0.5vmin;',
    '    }',
    '',
    '    .board-row > .board-coordinate-row-label,',
    '    .board-row > .board-coordinate-corner {',
    '      flex: 0.45 1 0;',
    '      min-width: 1.5vmin;',
    '    }',
    '',
    '    .board-coordinate {',
    '      display: flex;',
    '      align-items: center;',
    '      justify-content: center;',
    '      min-height: 1.5vmin;',
    '      color: #93c5fd;',
    '      font-size: .9rem;',
    '      font-weight: bold;',
    '      line-height: 1;',
    '    }',
    '',
    '    .board-cell {',
    '      -webkit-appearance: none;',
    '      min-height: 0;',
    '      padding: 0;',
    '      border: 1px solid rgba(125, 211, 252, .35);',
    '      border-radius: 1.5vmin;',
    '      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .05);',
    '      background: #0f172a;',
    '      color: #e2e8f0;',
    '      font-size: 1.1rem;',
    '      font-weight: bold;',
    '      position: relative;',
    '      opacity: 1;',
    '    }',
    '',
    '    .board-cell[disabled] {',
    '      opacity: 1;',
    '    }',
    '',
    '    .board-cell-water {',
    '      background: #10233a;',
    '    }',
    '',
    '    .board-cell-fog {',
    '      background: #1e293b;',
    '    }',
    '',
    '    .board-cell-ship {',
    '      background: #6b7280;',
    '      border-color: #d1d5db;',
    '    }',
    '',
    '    .board-cell-hit {',
    '      background: #dc2626;',
    '      border-color: #fecaca;',
    '      color: #fee2e2;',
    '    }',
    '',
    '    .board-cell-miss {',
    '      background: #1d4ed8;',
    '      color: #ffffff;',
    '      border-color: #93c5fd;',
    '    }',
    '',
    '    .board-cell-miss-wave {',
    '      position: absolute;',
    '      display: block;',
    '      font-size: .8rem;',
    '      font-weight: bold;',
    '      line-height: 1;',
    '      color: #ffffff;',
    '    }',
    '',
    '    .board-cell-miss-wave-first {',
    '      left: 24%;',
    '      top: 8%;',
    '    }',
    '',
    '    .board-cell-miss-wave-second {',
    '      right: 24%;',
    '      bottom: 8%;',
    '    }'
  ].join('\n')
  var root = document.createElement('main')
  var game = createGame()
  var latestState = null
  var latestPlayers = []
  var latestWinnerId = ''
  var view = createTableView()

  appendStyleOnce('battleship-table-styles', TABLE_STYLES)

  root.style.width = '100%'
  root.style.height = '100%'
  while (document.body.firstChild) {
    document.body.removeChild(document.body.firstChild)
  }
  document.body.appendChild(root)
  root.appendChild(view.wrap)
  window.addEventListener('resize', squareAllBoards)

  TardiTable.startMatch({
    onMessage: handleMessage,
    onPlayersChange: handlePlayersChange,
  })

  function handlePlayersChange(data) {
    latestPlayers = normalizePlayers(data.players)
    game.syncPlayers(latestPlayers)
    syncAndPublish()
  }

  function handleMessage(message) {
    if (!message || !message.playerId) {
      return
    }

    game.receivePlayerMessage(message.playerId, message.messageFromHand || {})
    syncAndPublish()
  }

  function syncAndPublish() {
    latestState = game.getTableState(latestPlayers)
    render()
    publishToHands()
    publishGameOver()
  }

  function render() {
    if (!latestState) {
      view.wrap.style.display = 'none'
      return
    }

    view.wrap.style.display = 'flex'
    renderBattleshipTableView(view, latestState)
  }

  function renderBattleshipTableView(tableView, state) {
    var index
    var player

    tableView.title.textContent = state.name
    tableView.turnBanner.textContent = getTableTurnBannerText(state)
    tableView.status.textContent = state.statusText

    for (index = 0; index < state.players.length; index += 1) {
      player = state.players[index]
      syncPlayerPanel(tableView, index, player, state)
    }

    while (tableView.panels.length > state.players.length) {
      tableView.boards.removeChild(tableView.panels.pop().panel)
    }
  }

  function createTableView() {
    var wrap = document.createElement('section')
    var turnBanner = document.createElement('p')
    var heading = document.createElement('div')
    var title = document.createElement('h2')
    var status = document.createElement('p')
    var boards = document.createElement('div')

    wrap.className = 'table-game'
    wrap.style.display = 'none'
    turnBanner.className = 'table-turn-banner'
    heading.className = 'table-game-header'
    title.className = 'table-game-title'
    status.className = 'table-game-status'
    boards.className = 'table-game-boards'

    heading.appendChild(title)
    heading.appendChild(status)
    wrap.appendChild(turnBanner)
    wrap.appendChild(heading)
    wrap.appendChild(boards)

    return {
      wrap: wrap,
      turnBanner: turnBanner,
      title: title,
      status: status,
      boards: boards,
      panels: [],
    }
  }

  function syncPlayerPanel(tableView, index, player, state) {
    var panelView = tableView.panels[index]
    var boardPlayer

    if (!panelView) {
      panelView = createPlayerPanelView()
      tableView.panels.push(panelView)
      tableView.boards.appendChild(panelView.panel)
    }

    panelView.title.textContent = player.name
    if (state.phase === 'placement') {
      panelView.note.textContent = player.ready ? 'Fleet locked in.' : 'Placing ships.'
    } else {
      panelView.note.textContent = 'Red means ship. Blue means sea.'
    }

    boardPlayer = getSwappedBoardPlayer(state.players, index)
    updateBoardElement(panelView.board, boardPlayer.board, { interactive: false })
    squareBoardCells(panelView.board)
  }

  // Chrome 38 has no aspect-ratio: each row of cells is as tall as a cell is wide.
  function squareBoardCells(board) {
    var rows = board.childNodes
    var cell = board.querySelector('.board-cell')
    var height
    var index

    if (!cell) {
      return
    }

    height = cell.offsetWidth + 'px'
    for (index = 1; index < rows.length - 1; index += 1) {
      rows[index].style.height = height
    }
  }

  function squareAllBoards() {
    var index

    for (index = 0; index < view.panels.length; index += 1) {
      squareBoardCells(view.panels[index].board)
    }
  }

  function getSwappedBoardPlayer(players, index) {
    if (players.length < 2) {
      return players[index]
    }

    return players[(players.length - 1) - index]
  }

  function createPlayerPanelView() {
    var panel = document.createElement('section')
    var title = document.createElement('h3')
    var note = document.createElement('p')
    var board = createBoardElement(createEmptyBoardView(), { interactive: false })

    panel.className = 'table-game-panel'
    title.className = 'table-game-panel-title'
    note.className = 'table-game-panel-note'
    panel.appendChild(title)
    panel.appendChild(note)
    panel.appendChild(board)

    return {
      panel: panel,
      title: title,
      note: note,
      board: board,
    }
  }

  function createEmptyBoardView() {
    var cells = {}
    var index

    for (index = 0; index < 64; index += 1) {
      cells[index] = 'fog'
    }

    return {
      size: 8,
      cells: cells,
    }
  }

  function getTableTurnBannerText(state) {
    if (state.phase === 'placement') {
      return 'PLACE YOUR FLEETS'
    }

    if (state.phase === 'battle') {
      return 'MARK ENEMY BOARDS'
    }

    if (state.phase === 'finished') {
      return 'BATTLE FINISHED'
    }

    return 'WAITING FOR PLAYERS'
  }

  function appendStyleOnce(styleId, cssText) {
    var existingStyle = document.getElementById(styleId)
    var style

    if (existingStyle) {
      return existingStyle
    }

    style = document.createElement('style')
    style.id = styleId
    style.textContent = cssText
    document.head.appendChild(style)
    return style
  }

  function publishToHands() {
    var playerStatesById = {}
    var index
    var player

    for (index = 0; index < latestPlayers.length; index += 1) {
      player = latestPlayers[index]
      playerStatesById[player.id] = game.getPlayerState(player.id, latestPlayers)
    }

    TardiTable.sendToAllHands({
      tableState: latestState,
      playerStatesById: playerStatesById,
    })
  }

  function publishGameOver() {
    var winnerId = latestState && latestState.winnerId ? latestState.winnerId : ''

    if (!winnerId || winnerId === latestWinnerId) {
      latestWinnerId = winnerId
      return
    }

    latestWinnerId = winnerId
    TardiTable.endMatch({ victor: winnerId })
  }

  function normalizePlayers(players) {
    var normalized = []
    var index
    var player

    for (index = 0; index < players.length; index += 1) {
      player = players[index] || {}
      normalized.push({
        id: player.playerId || ('player-' + index),
        name: player.nick || '<No Nick>',
      })
    }

    return normalized
  }
}())
