
import React from 'react';
import { View, Text } from 'react-native';
export default function StatsBar({ title, value, total }) {
  const percent = Math.round((value / total) * 100);
  return (<View style={{marginBottom:8}}>
    <View style={{flexDirection:'row',justifyContent:'space-between'}}>
      <Text style={{color:'#e5e7eb'}}>{title}</Text>
      <Text style={{color:'#9ca3af'}}>{value} • {percent}%</Text>
    </View>
    <View style={{height:10,backgroundColor:'#0b1020',borderRadius:999,overflow:'hidden',borderWidth:1,borderColor:'#374151',marginTop:6}}>
      <View style={{width:percent+'%',height:'100%',backgroundColor:'#22c55e'}}/>
    </View>
  </View>);
}
