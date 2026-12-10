show_baner()

values = async () =>{
	let values = await get_values()
	return values
}

startApp = async () => {
	getFromVk = await values()
	value = getFromVk[1]
	date = getFromVk[0]
	console.log(date)
	expirince = hasOneDayPassed(date)
	console.log(date ,"HERE", value)
	if(expirince || value === ""){
		document.getElementById("mainWindow").style.display = "flex";
	}else{
		document.getElementById("mainWindow").style.display = "none";
		document.getElementById("persistove_window").style.display = "flex";
		document.getElementById("predskozanie").innerText = value;

	}
}



document.getElementById('bodyButton').innerText = randomText

document.getElementById('bodyButton').onclick = async () => {
	show_fullscreen_ad()

	let selfText = predictions[Math.floor(Math.random() * predictions.length)];
	timeNow = await getServerTime();
	timeNow = await timeNow.toISOString();
	displaySecondWindow()
	console.log(timeNow)
	save_value("date", timeNow);
	save_value("subscribe", selfText);

	document.getElementById("predskozanie").innerText = selfText;
}

displaySecondWindow = async () =>{
	document.getElementById("mainWindow").style.display = "none"
	document.getElementById("persistove_window").style.display = "flex"
}


startApp()