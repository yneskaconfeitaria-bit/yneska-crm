import {firebaseConfig} from './config.js';
import {initializeApp} from 'firebase/app';
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,signOut,sendPasswordResetEmail} from 'firebase/auth';
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,collection,doc,onSnapshot,setDoc,deleteDoc} from 'firebase/firestore';

const $=s=>document.querySelector(s);
const tela=$('#login'),aviso=t=>{$('#lm').textContent=t};
const toast=m=>{const t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),3500)};
const ERROS={'auth/invalid-credential':'E-mail ou senha errados.','auth/wrong-password':'E-mail ou senha errados.','auth/user-not-found':'E-mail ou senha errados.','auth/invalid-email':'Esse e-mail não parece certo.','auth/too-many-requests':'Muitas tentativas. Espere alguns minutos e tente de novo.','auth/network-request-failed':'Sem internet. Confira a conexão.','auth/user-disabled':'Esta conta foi desativada.'};
const erro=e=>ERROS[e&&e.code]||('Não deu certo: '+(e&&e.message||e));

if(!firebaseConfig||!firebaseConfig.apiKey||/COLE/.test(firebaseConfig.apiKey)){
 tela.hidden=false;aviso('Falta colar a configuração do Firebase no arquivo config.js.');$('#lb').disabled=true;
}else{
 const app=initializeApp(firebaseConfig);
 const auth=getAuth(app);
 const fs=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()}),ignoreUndefinedProperties:true});
 const subs=[];let iniciado=false;
 // Grava sem travar a tela quando estiver sem internet: o Firestore guarda e envia quando a conexão voltar.
 const gravar=p=>{p.catch(e=>toast(e&&e.code==='permission-denied'?'Sem permissão para gravar. Fale com o Sírio.':'Não salvou: '+(e&&e.message||e)));return Promise.race([p,new Promise(r=>setTimeout(r,1500))])};
 const adapter={
  collection:c=>({onSnapshot:(cb,err)=>{subs.push(onSnapshot(collection(fs,c),snap=>cb({docs:snap.docs.map(d=>({id:d.id,data:()=>d.data()}))}),err))}}),
  doc:p=>({set:o=>gravar(setDoc(doc(fs,p),o)),delete:()=>gravar(deleteDoc(doc(fs,p)))})};
 window.sairPainel=async()=>{subs.forEach(u=>u());await signOut(auth);location.hash='';location.reload()};
 onAuthStateChanged(auth,u=>{
  if(u){tela.hidden=true;if(!iniciado){iniciado=true;window.iniciarDados(adapter)}}
  else{tela.hidden=false;setTimeout(()=>$('#le').focus(),50)}
 });
 $('#flogin').onsubmit=async e=>{e.preventDefault();aviso('');const b=$('#lb');b.disabled=true;b.textContent='Entrando…';
  try{await signInWithEmailAndPassword(auth,$('#le').value.trim(),$('#ls').value)}catch(x){aviso(erro(x))}
  b.disabled=false;b.textContent='Entrar'};
 $('#lr').onclick=async()=>{const em=$('#le').value.trim();if(!em){aviso('Escreva seu e-mail acima e toque de novo.');return}
  try{await sendPasswordResetEmail(auth,em);aviso('Se esse e-mail tiver acesso, chegou um link para criar uma senha nova.')}catch(x){aviso(erro(x))}};
}
