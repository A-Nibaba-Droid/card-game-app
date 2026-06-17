import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

const GameScreen = ({ route }) => {
  const { roomId } = route.params;
  const [gameState, setGameState] = useState('bidding');
  const [players, setPlayers] = useState([
    { id: '1', name: '玩家1', cards: 13, isActive: true },
    { id: '2', name: '玩家2', cards: 13, isActive: false },
    { id: '3', name: '玩家3', cards: 13, isActive: false },
    { id: '4', name: '玩家4', cards: 13, isActive: false },
  ]);

  return (
    <View style={styles.container}>
      <Text style={styles.roomTitle}>房间 {roomId}</Text>
      
      <View style={styles.boardContainer}>
        {/* 游戏板面 */}
        <View style={styles.gameBoard}>
          <Text style={styles.gamePhase}>
            当前阶段：{gameState === 'bidding' ? '抢庄' : '出牌'}
          </Text>
          
          {/* 玩家显示 */}
          <View style={styles.playersContainer}>
            {players.map((player) => (
              <View
                key={player.id}
                style={[
                  styles.playerBox,
                  player.isActive && styles.playerBoxActive,
                ]}
              >
                <Text style={styles.playerName}>{player.name}</Text>
                <Text style={styles.playerCards}>剩余: {player.cards}张</Text>
              </View>
            ))}
          </View>
          
          {/* 出牌区域 */}
          <View style={styles.discardArea}>
            <Text style={styles.discardLabel}>出牌区</Text>
            <View style={styles.discardPile}>
              {/* 动态显示出的牌 */}
            </View>
          </View>
        </View>
      </View>
      
      {/* 操作按钮 */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>出牌</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.skipButton]}>
          <Text style={styles.actionButtonText}>跳过</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a5f3f',
    padding: 20,
  },
  roomTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  boardContainer: {
    flex: 1,
    marginBottom: 20,
  },
  gameBoard: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 10,
    padding: 20,
    justifyContent: 'space-between',
  },
  gamePhase: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  playersContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  playerBox: {
    width: '45%',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  playerBoxActive: {
    borderColor: '#FFD700',
    backgroundColor: 'rgba(255,215,0,0.2)',
  },
  playerName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  playerCards: {
    fontSize: 12,
    color: '#ccc',
    marginTop: 5,
  },
  discardArea: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
  },
  discardLabel: {
    fontSize: 14,
    color: '#999',
    marginBottom: 10,
  },
  discardPile: {
    width: '100%',
    height: 60,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 5,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
  },
  skipButton: {
    backgroundColor: '#666',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default GameScreen;
