import React,{useEffect,useState} from "react";
import {useNavigate} from "react-router-dom";
import PageShell from "../components/PageShell.jsx";
import {apiRequest,clearTokens,getAccessToken} from "../services/api.js";
export default function ProfilePage(){
 const [user,setUser]=useState(null),[status,setStatus]=useState(""),[error,setError]=useState("");const navigate=useNavigate();
 useEffect(()=>{if(!getAccessToken()){navigate("/auth");return}apiRequest("/auth/me/").then(setUser).catch(e=>{setError(e.message);clearTokens();navigate("/auth")})},[navigate]);
 async function testEmail(){setError("");setStatus("");try{setStatus((await apiRequest("/auth/email-test/",{method:"POST"})).detail)}catch(e){setError(e.message)}}
 return <PageShell eyebrow="ТВОЙ ПРОФИЛЬ" title="Личный кабинет" intro="Твои данные и настройки уведомлений BlooM."><div className="profile-panel">{user?<><div className="profile-avatar">🌿</div><h2>{user.first_name||user.username}</h2><p>{user.email}</p><div className="profile-actions"><button className="btn" onClick={testEmail}>Отправить тестовое письмо</button><button className="btn btn-light" onClick={()=>{clearTokens();navigate("/")}}>Выйти из аккаунта</button></div>{status&&<p className="profile-success">{status}</p>}{error&&<p className="auth-error">{error}</p>}</>:<p>Загружаем профиль…</p>}</div></PageShell>;
}
