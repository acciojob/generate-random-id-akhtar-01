function makeid(l) {
  let res="";
  let charac="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  for(let i=0;i<l;i++){
	  res+=charac.charAt(
		 Math.floor( Math.Random()*charac.length)
	  )
  }	 
	return res;
}

// Do not change the code below.
const l = prompt("Enter a number.");
alert(makeid(l));
