let a = Number(prompt("please enter number1 ?"));
let b = Number(prompt("please enter number2 ?"));
let c = Number(prompt("please enter number3 ?"));

if (a > b) {
  if (a > c) {
    document.write(
      `<div class="box">The biggest number is <span class="highlight">a = ${a}</span></div>`
    );
  } else {
    document.write(
      `<div class="box">The biggest number is <span class="highlight">c = ${c}</span></div>`
    );
  }
} else {
  if (b > c) {
    document.write(
      `<div class="box">The biggest number is <span class="highlight">b = ${b}</span></div>`
    );
  } else {
    document.write(
      `<div class="box">The biggest number is <span class="highlight">c = ${c}</span></div>`
    );
  }
}
