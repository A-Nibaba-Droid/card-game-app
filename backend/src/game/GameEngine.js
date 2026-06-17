/**
 * 游戏引擎 - 处理游戏逻辑
 */
class GameEngine {
  constructor(roomId, players) {
    this.roomId = roomId;
    this.players = players;
    this.deck = this.initializeDeck();
    this.discardPile = [];
    this.currentPlayerIndex = 0;
    this.phase = 'bidding'; // bidding, playing, finished
    this.landlord = null;
    this.biddingScores = {};
  }

  /**
   * 初始化牌堆 - 54张牌
   */
  initializeDeck() {
    const suits = ['♠', '♥', '♦', '♣'];
    const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    const deck = [];

    // 普通牌
    for (const suit of suits) {
      for (const rank of ranks) {
        deck.push(`${rank}${suit}`);
      }
    }

    // 王牌
    deck.push('小王');
    deck.push('大王');

    // 洗牌
    return this.shuffle(deck);
  }

  /**
   * 洗牌
   */
  shuffle(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  /**
   * 发牌
   */
  dealCards() {
    const playerCount = this.players.length;
    const cardsPerPlayer = Math.floor(54 / playerCount);
    const playerCards = {};

    for (let i = 0; i < playerCount; i++) {
      const playerId = this.players[i].userId;
      playerCards[playerId] = this.deck.slice(i * cardsPerPlayer, (i + 1) * cardsPerPlayer);
    }

    return playerCards;
  }

  /**
   * 开始竞价
   */
  startBidding() {
    this.phase = 'bidding';
    this.biddingScores = {};
    for (const player of this.players) {
      this.biddingScores[player.userId] = 0;
    }
    return this.biddingScores;
  }

  /**
   * 处理竞价
   */
  placeBid(playerId, score) {
    if (score > this.biddingScores[playerId]) {
      this.biddingScores[playerId] = score;
      this.landlord = playerId;
      return true;
    }
    return false;
  }

  /**
   * 结束竞价，确定地主
   */
  endBidding() {
    this.phase = 'playing';
    return this.landlord;
  }

  /**
   * 验证出牌是否合法
   */
  validateMove(cards, previousCards) {
    if (cards.length === 0) {
      return true; // 跳过
    }

    if (previousCards.length === 0) {
      return true; // 第一个出牌
    }

    const cardValue = this.calculateCardValue(cards);
    const prevValue = this.calculateCardValue(previousCards);

    return cardValue > prevValue;
  }

  /**
   * 计算牌的大小
   */
  calculateCardValue(cards) {
    if (cards.length === 0) return 0;
    
    const rankOrder = {
      'A': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10,
      'J': 11, 'Q': 12, 'K': 13, '小王': 14, '大王': 15
    };

    // 简化计算，取第一张牌的值
    const firstCard = cards[0];
    const rank = firstCard.match(/[A23456789JQK]|10|小王|大王/)[0];
    return rankOrder[rank] || 0;
  }

  /**
   * 计算游戏结果
   */
  calculateResult() {
    const results = this.players.map((player, index) => {
      return {
        userId: player.userId,
        position: index,
        ranking: 0,
        score: 0
      };
    });
    return results;
  }
}

module.exports = GameEngine;
