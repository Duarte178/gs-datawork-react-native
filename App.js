
import React, { useEffect, useMemo, useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, FlatList, Modal, ScrollView, Alert, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import StatsBar from './src/components/StatsBar';
import TaskItem from './src/components/TaskItem';
import { loadTasks, saveTasks, STORAGE_KEY } from './src/utils/storage';
const STATUS = { TODO:'Pendente', DOING:'Em andamento', DONE:'Concluída' };
export default function App() {
  const [tasks, setTasks] = useState([]);
  const [draft, setDraft] = useState('');
  const [filter, setFilter] = useState('Todos');
  const [modalOpen, setModalOpen] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState(null);
  useEffect(() => { loadTasks().then(setTasks); }, []);
  useEffect(() => { (async () => { await saveTasks(tasks); setLastSavedAt(new Date()); })(); }, [tasks]);
  const filtered = useMemo(() => filter==='Todos'?tasks:tasks.filter(t=>t.status===filter), [tasks, filter]);
  const stats = useMemo(() => {
    const total=tasks.length, todo=tasks.filter(t=>t.status===STATUS.TODO).length, doing=tasks.filter(t=>t.status===STATUS.DOING).length, done=tasks.filter(t=>t.status===STATUS.DONE).length;
    return { total, todo, doing, done };
  }, [tasks]);
  function addTask(){ const title=draft.trim(); if(!title) return; setTasks([{id:Date.now().toString(), title, status:STATUS.TODO, createdAt:new Date().toISOString()}, ...tasks]); setDraft(''); }
  function changeStatus(id, next){ setTasks(tasks.map(t=>t.id===id?{...t, status:next}:t)); }
  function removeTask(id){ setTasks(tasks.filter(t=>t.id!==id)); }
  return (<SafeAreaView style={{flex:1,backgroundColor:'#0f172a'}}>
    <StatusBar style='light'/>
    <ScrollView contentContainerStyle={{padding:16,paddingBottom:48}}>
      <Text style={{color:'white',fontSize:22,fontWeight:'800',marginBottom:8}}>DataWork • Dashboard de Produtividade</Text>
      <View style={{backgroundColor:'#111827',padding:12,borderRadius:14,marginBottom:14,borderWidth:1,borderColor:'#1f2937'}}>
        <TextInput placeholder='Ex.: Preparar relatório semanal' placeholderTextColor='#6b7280' value={draft} onChangeText={setDraft}
          style={{flex:1,backgroundColor:'#0b1020',color:'white',padding:12,borderRadius:12,borderWidth:1,borderColor:'#374151'}} onSubmitEditing={addTask} returnKeyType='done'/>
        <TouchableOpacity onPress={addTask} style={{marginTop:8,backgroundColor:'#22c55e',padding:12,borderRadius:12,alignSelf:'flex-start'}}><Text style={{fontWeight:'800'}}>Adicionar</Text></TouchableOpacity>
      </View>
      <View style={{backgroundColor:'#111827',padding:12,borderRadius:14,marginBottom:14,borderWidth:1,borderColor:'#1f2937'}}>
        <Text style={{color:'#9ca3af',marginBottom:8}}>Resumo</Text>
        <StatsBar title='Pendente' value={stats.todo} total={Math.max(1,stats.total)}/>
        <StatsBar title='Em andamento' value={stats.doing} total={Math.max(1,stats.total)}/>
        <StatsBar title='Concluída' value={stats.done} total={Math.max(1,stats.total)}/>
        <View style={{flexDirection:'row',marginTop:10,gap:8}}>
          {['Todos','Pendente','Em andamento','Concluída'].map(tag => (
            <TouchableOpacity key={tag} onPress={()=>setFilter(tag)} style={{backgroundColor:filter===tag?'#22c55e':'#0b1020',borderWidth:1,borderColor:'#374151',paddingHorizontal:12,paddingVertical:6,borderRadius:999}}>
              <Text style={{color:filter===tag?'black':'white'}}>{tag}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity onPress={()=>setModalOpen(true)} style={{marginLeft:'auto',backgroundColor:'#0b1020',borderWidth:1,borderColor:'#374151',paddingHorizontal:12,paddingVertical:6,borderRadius:999}}>
            <Text style={{color:'white'}}>Provas & Utilitários</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={{backgroundColor:'#111827',padding:12,borderRadius:14,borderWidth:1,borderColor:'#1f2937'}}>
        <FlatList data={filtered} keyExtractor={i=>i.id} renderItem={({item}) => (
          <TaskItem item={item} onRemove={()=>removeTask(item.id)} onMoveToTodo={()=>changeStatus(item.id,'Pendente')}
            onMoveToDoing={()=>changeStatus(item.id,'Em andamento')} onMoveToDone={()=>changeStatus(item.id,'Concluída')}/>
        )}/>
      </View>
    </ScrollView>
  </SafeAreaView>); }
