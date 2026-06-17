import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

const LobbyScreen = ({ navigation }) => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 模拟获取房间列表
    setRooms([
      { id: '1', name: '房间1', players: 2, maxPlayers: 4, owner: '玩家A' },
      { id: '2', name: '房间2', players: 3, maxPlayers: 4, owner: '玩家B' },
      { id: '3', name: '房间3', players: 1, maxPlayers: 4, owner: '玩家C' },
    ]);
    setLoading(false);
  }, []);

  const renderRoom = ({ item }) => (
    <TouchableOpacity
      style={styles.roomCard}
      onPress={() => navigation.navigate('Game', { roomId: item.id })}
    >
      <View>
        <Text style={styles.roomName}>{item.name}</Text>
        <Text style={styles.roomInfo}>{item.owner} 创建</Text>
      </View>
      <View style={styles.roomStatus}>
        <Text style={styles.players}>
          {item.players}/{item.maxPlayers}
        </Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>游戏大厅</Text>
      <FlatList
        data={rooms}
        renderItem={renderRoom}
        keyExtractor={(item) => item.id}
        style={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  list: {
    flex: 1,
  },
  roomCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  roomName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  roomInfo: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },
  roomStatus: {
    alignItems: 'flex-end',
  },
  players: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#007AFF',
  },
});

export default LobbyScreen;
