$('#testcheck').click(function() {
  console.log("lll");
    // $("#txtAge").toggle(this.checked);
});

function testClick() {
  console.log("I clicked");
};


function downloadBingo() {
  var canvas = document.getElementById("myCanvas");
  
  const dataURL = canvas.toDataURL("image/jpeg", 1.0);
  console.log(dataURL);
  //  canvas.toBlob(function(blob){
  //   link.href = URL.createObjectURL(blob);
  //   console.log(blob);
  //   console.log(link.href); // this line should be here
  // },'image/png');
  var anchor = document.createElement("a");
  anchor.href = dataURL;
  anchor.download = "FanartFrenzyBingo2027.PNG";
  anchor.click();
  // var canvas = document.getElementById("myCanvas");
  //   var img    = canvas.toDataURL("image/png");
  //   document.write('<img src="'+img+'"/>');
}