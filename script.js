function processInput() {
	event.preventDefault();
	const text_content = document.getElementById("text-input").value;
	if(text_content.length == 0){
		alert("Please input a value");
		return false;
	}else{
		let text_lower = text_content.toLowerCase();
		text_lower = text_lower.replaceAll(/[^a-z0-9]/g, "");
		let reversed = text_lower.split('').reverse().join('');
		const out_div = document.getElementById("result");
		if (text_lower == reversed) {
      	out_div.innerText = text_content+" is a palindrome";
      }else{
      	out_div.innerText = text_content+" is not a palindrome";
      }
	}
}