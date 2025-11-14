
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
export default function TaskItem({ item, onRemove, onMoveToTodo, onMoveToDoing, onMoveToDone }) {
  const badgeColor = item.status === 'Concluída' ? '#22c55e' : (item.status === 'Em andamento' ? '#eab308' : '#60a5fa');
  return (<View style={{backgroundColor:'#0b1020',borderWidth:1,borderColor:'#374151',padding:12,borderRadius:12,marginBottom:8}}>
    <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
      <Text style={{color:'white',fontWeight:'700',flex:1,marginRight:8}}>{item.title}</Text>
      <View style={{backgroundColor:badgeColor,paddingHorizontal:10,paddingVertical:4,borderRadius:999}}>
        <Text style={{color:'black',fontWeight:'800',fontSize:12}}>{item.status}</Text>
      </View>
    </View>
    <View style={{flexDirection:'row',gap:8,marginTop:10,flexWrap:'wrap'}}>
      <TouchableOpacity onPress={onMoveToTodo} style={{backgroundColor:'#1f2937',borderWidth:1,borderColor:'#374151',paddingHorizontal:12,paddingVertical:6,borderRadius:999}}><Text style={{color:'white'}}>Pendente</Text></TouchableOpacity>
      <TouchableOpacity onPress={onMoveToDoing} style={{backgroundColor:'#1f2937',borderWidth:1,borderColor:'#374151',paddingHorizontal:12,paddingVertical:6,borderRadius:999}}><Text style={{color:'white'}}>Em andamento</Text></TouchableOpacity>
      <TouchableOpacity onPress={onMoveToDone} style={{backgroundColor:'#22c55e',paddingHorizontal:12,paddingVertical:6,borderRadius:999}}><Text style={{color:'black',fontWeight:'800'}}>Concluída</Text></TouchableOpacity>
      <TouchableOpacity onPress={onRemove} style={{backgroundColor:'#ef4444',paddingHorizontal:12,paddingVertical:6,borderRadius:999,marginLeft:'auto'}}><Text style={{color:'white',fontWeight:'700'}}>Excluir</Text></TouchableOpacity>
    </View>
  </View>);
}
