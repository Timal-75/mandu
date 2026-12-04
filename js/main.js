/* ===== démarrage ===== */
$('#count').textContent=S.hearts;
if(S.word!==dayNo) document.body.classList.add('unread');   // le mot du jour n'a pas encore été lu
go(SCENES[QS.get('go')]?QS.get('go'):'hill');
loadWeather();
