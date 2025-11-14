
import AsyncStorage from '@react-native-async-storage/async-storage';
export const STORAGE_KEY='@dw_tasks_v1';
export async function loadTasks(){try{const raw=await AsyncStorage.getItem(STORAGE_KEY);return raw?JSON.parse(raw):[]}catch(e){return []}}
export async function saveTasks(tasks){try{await AsyncStorage.setItem(STORAGE_KEY,JSON.stringify(tasks??[]));}catch(e){}}
