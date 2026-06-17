/**
 * 卡牌工具类
 */
class CardUtils {
  static suits = ['♠', '♥', '♦', '♣'];
  static ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  static rankOrder = {
    'A': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10,
    'J': 11, 'Q': 12, 'K': 13, '小王': 14, '大王': 15
  };

  /**
   * 获取牌的等级
   */
  static getCardRank(card) {
    const match = card.match(/[A23456789JQK]|10|小王|大王/);
    return match ? match[0] : null;
  }

  /**
   * 获取牌的花色
   */
  static getCardSuit(card) {
    const match = card.match(/[♠♥♦♣]/);
    return match ? match[0] : null;
  }

  /**
   * 比较两张牌的大小
   */
  static compareCards(card1, card2) {
    const rank1 = this.getCardRank(card1);
    const rank2 = this.getCardRank(card2);
    const value1 = this.rankOrder[rank1] || 0;
    const value2 = this.rankOrder[rank2] || 0;
    return value1 - value2;
  }

  /**
   * 对手牌进行排序
   */
  static sortCards(cards) {
    return cards.sort((a, b) => this.compareCards(a, b));
  }

  /**
   * 验证牌型
   */
  static identifyCardType(cards) {
    if (cards.length === 0) return 'pass';
    if (cards.length === 1) return 'single';
    if (cards.length === 2 && this.isPair(cards)) return 'pair';
    if (cards.length === 3) return 'triple';
    if (cards.length === 4) return 'bomb';
    return 'unknown';
  }

  /**
   * 判断是否为对牌
   */
  static isPair(cards) {
    if (cards.length !== 2) return false;
    return this.getCardRank(cards[0]) === this.getCardRank(cards[1]);
  }
}

module.exports = CardUtils;
