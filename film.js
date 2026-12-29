const campaign={target:6000000,confirmed:0};
const jobs=[
 ['導演','帶領 90 秒概念片，規劃父子戲的表演與鏡頭。請介紹一部導演作品。'],
 ['編劇','擴寫 14 場分場稿，參與圍讀及修訂。請提供劇情寫作樣本。'],
 ['監製','規劃合製與發行合作，協調創作與資金。請簡述長片經驗。'],
 ['執行製片','拆解場次、規劃拍攝日程與報價。請簡述製片經驗。'],
 ['特效總監','設計物質生成和空間摺疊測試。請附特效作品及負責項目。'],
 ['概念設計師','設計環形實驗艙與高維空間。請附環境或場景作品。']
];
const $=s=>document.querySelector(s);
const money=n=>'NT$ '+n.toLocaleString('en-US');
$('#sum').textContent=money(campaign.confirmed);
$('#target').textContent=money(campaign.target);
const percent=campaign.confirmed/campaign.target*100;
$('#pct').textContent=Number(percent.toFixed(1))+'%';
$('progress').value=percent;
for(const [job,desc] of jobs){
 const details=document.createElement('details');
 details.innerHTML='<summary>'+job+'</summary><p>'+desc+'</p><button data-mode="'+job+'">應徵職位 ↗</button>';
 $('#roles').append(details);
}
const dialog=$('dialog'),form=$('form');
let mode;
for(const button of document.querySelectorAll('[data-mode]'))button.onclick=()=>{
 mode=button.dataset.mode;
 const partner=mode==='合作';
 $('#heading').textContent=partner?'合作意向登記':'應徵｜'+mode;
 $('#portfolio').hidden=partner;
 $('#label').textContent=partner?'合作方向、資源或預計金額':'自我介紹與可參與時間';
 $('#msg').textContent='';
 form.reset();form.hidden=false;dialog.showModal();
};
$('.close').onclick=()=>dialog.close();
form.onsubmit=async e=>{
 e.preventDefault();
 const submit=$('form button');submit.disabled=true;
 try{
 const response=await fetch('/apply',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode,...Object.fromEntries(new FormData(form))})});
 if(!response.ok)throw Error();
 form.hidden=true;$('#msg').textContent='登記已儲存。謝謝你的參與！';
 }catch{$('#msg').textContent='未能送出，請確認填寫內容與連線後重試。'}
 finally{submit.disabled=false}
};
$('#share').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href);$('#share').lastChild.textContent='已複製連結';setTimeout(()=>$('#share').lastChild.textContent='分享計畫',1800)}
 catch{prompt('分享計畫連結',location.href)}
};
for(const [name,answer] of Object.entries({林澈:'戒指內側有一行字。那是我爸的筆跡。可是……我從來沒把這行字輸入系統。',白芷:'把那段雜訊放慢。聽到了嗎？每分鐘七十二下。這不是電流，是心跳。',沈曜:'我查過停機紀錄。電源切斷後十三秒，艙內的重量才開始增加。'})){
 const item=document.createElement('button');item.textContent=name;item.onclick=()=>$('#reply').textContent=name+'：「'+answer+'」';$('#choices').append(item);
}
