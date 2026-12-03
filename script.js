function toCase(text) {
  // write your code here
 let l = text.toLowerCase();
    let u = text.toUpperCase();
	
	return `${l}-${u}`;
	
}

// DO not change the code below

const text = prompt("Enter text:");
alert(toCase(text));
