/* ===== démarrage ===== */
$('#count').textContent=S.hearts;
if(navigator.storage&&navigator.storage.persist&&!/Firefox\//.test(navigator.userAgent)) navigator.storage.persist().catch(()=>{});   // ses cœurs, sa collection et son journal vivent sur son téléphone : on demande au navigateur de ne jamais les effacer pour faire de la place (Firefox poserait la question à voix haute, on l'épargne)
if(S.word!==dayNo) document.body.classList.add('unread');   // le mot du jour n'a pas encore été lu
go(SCENES[QS.get('go')]?QS.get('go'):'hill');
loadWeather();
