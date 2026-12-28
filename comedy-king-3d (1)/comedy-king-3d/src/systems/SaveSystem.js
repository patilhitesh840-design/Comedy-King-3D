const KEY='comedy-king-3d-save-v1';
const defaults={coins:0,highScore:0,unlockedCharacters:['king'],selectedCharacter:'king',completedLevels:[],bestScores:{},music:true,sfx:true,musicVolume:.22,sfxVolume:.65};
export class SaveSystem{
 static load(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return {...defaults}}}
 static save(data){try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){console.warn('Save unavailable',e)}}
 static update(patch){const d=this.load();Object.assign(d,patch);this.save(d);return d}
 static reset(){localStorage.removeItem(KEY);return {...defaults}}
}
