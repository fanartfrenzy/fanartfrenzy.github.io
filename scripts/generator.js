// Base HTML element
// let dictionary = { "prompt1" : {
//     "key" : "aaa", 
//     "label" : "This is an inline input field"
//   }
// };

// // function addCategories() {
// //   for (let i = 0; i < 3; i++) {
// //     console.log('ssdfasfd'); 
// //     let html_row = `<div class="row">
// //           <div class="col s12">
// //             ${dictionary["prompt1"]["label"]}
// //             <div class="input-field inline">
// //               <input type="range" class="bingoSlider" id="${dictionary["prompt1"]["key"]}" min="0" max="24" value="4" />
// //               <!-- <input id="email" type="email" class="validate"> -->
// //               <label for="email" data-error="wrong" data-success="right">label</label>
// //             </div>
// //           </div>
// //         </div>
// //     `;
// //     target.insertAdjacentHTML("beforeend", html_row);
// //   }
// // };

// //   if for (let i = 0; i < 3; i++) {
// //     console.log('ssdfasfd'); 
// //     let html_row = `<div class="row">
// //           <div class="col s12">
// //             ${dictionary["prompt1"]["label"]}
// //             <div class="input-field inline">
// //               <input type="range" class="bingoSlider" id="${dictionary["prompt1"]["key"]}" min="0" max="24" value="4" />
// //               <!-- <input id="email" type="email" class="validate"> -->
// //               <label for="email" data-error="wrong" data-success="right">label</label>
// //             </div>
// //           </div>
// //         </div>
// //     `;
// //     target.insertAdjacentHTML("beforeend", html_row);
// //   }
// // observer.observe(document.body, { childList: true, subtree: true });

// $(document).ready(function(){
// const observer = new MutationObserver(() => {
//   const target = document.getElementById("bingogenerator");

// if (target) {
//   addCategories();
// } else {
//   const observer = new MutationObserver(() => {
//     const target = document.getElementById("bingogenerator");
//     if (!target) return;

//     observer.disconnect(); // stop watching before changing the DOM
//     addRows(target);
//   });

//   observer.observe(document.documentElement, {
//     childList: true,
//     subtree: true
//   });
// }
//   // for (let i = 0; i < 3; i++) {
//   //   console.log('ssdfasfd'); 
//   //   let html_row = `<div class="row">
//   //         <div class="col s12">
//   //           ${dictionary["prompt1"]["label"]}
//   //           <div class="input-field inline">
//   //             <input type="range" class="bingoSlider" id="${dictionary["prompt1"]["key"]}" min="0" max="24" value="4" />
//   //             <!-- <input id="email" type="email" class="validate"> -->
//   //             <label for="email" data-error="wrong" data-success="right">label</label>
//   //           </div>
//   //         </div>
//   //       </div>
//   //   `;

//   //   var aa = $("<p><p>").text("love "); 
//   //   $("#bingogenerator").append("<div>Test</div>");
//   //   // console.log(html_row); 
//   //   // $.parseHTML(html_row)
//   //   // $("#bingogenerator").append(html_row);
//   // }

//   // $("#btn1").click(function(){
//   //   $("#bingogenerator").prepend("<b>Prepended text</b>. ");
//   // });
//   // $("#btn2").click(function(){
//   //   $("ol").prepend("<li>Prepended item</li>");
//   // });
// })});
