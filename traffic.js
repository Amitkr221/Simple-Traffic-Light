let lights = document.querySelectorAll(".light");
console.log(lights);

//initialize first light
let currLight = 0;
lights[currLight].classList.add("active");
setInterval(() => {
  changLight();
}, 3000);

const changLight = () => {
  //turn off the light
  lights[currLight].classList.remove("active");
  //move to next light
  currLight++;
  //0 1 2 index only
  if (currLight > 2) {
    currLight = 0;
  }
  //turn on the light
  lights[currLight].classList.add("active");
};
