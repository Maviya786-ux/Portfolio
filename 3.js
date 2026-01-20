const body = document.getElementById("page");
const darkBtn=document.getElementById("darkToggle");
// AUTO YEAR (FOOTER)
document.getElementById("year").innerText = new Date().getFullYear();

function updateClock(){
    const now=new Date();
    //Date
    const day=now.getDate();
    const month=now.getMonth()+1;
    const year=now.getFullYear();
    //Time 
    let hours=now.getHours();
    const minutes=now.getMinutes();
    const seconds=now.getSeconds();
    //AM/PM
    const ampm=hours>=12?"PM":"AM";
    //convert to 12 hour format
    hours=hours%12||12;
    //Leading zero
    const h = hours.toString().padStart(2, "0");
  const m = minutes.toString().padStart(2, "0");
  const s = seconds.toString().padStart(2, "0");
    document.getElementById("time").innerText=`${h}:${m}:${s} ${ampm}`;
     document.getElementById("date").innerText =
    `${day}/${month}/${year}`;
    // SMOOTH ICON ROTATION
  document.getElementById("clockIcon").style.transform =
    `rotate(${seconds * 6}deg)`;

  // ANALOG CLOCK
  document.getElementById("second").style.transform =
    `translateX(-50%) rotate(${seconds * 6}deg)`;

  document.getElementById("minute").style.transform =
    `translateX(-50%) rotate(${minutes * 6}deg)`;

  document.getElementById("hour").style.transform =
    `translateX(-50%) rotate(${(hours % 12) * 30 + minutes * 0.5}deg)`;
}// DARK MODE
darkBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
});
// RUN
setInterval(updateClock, 1000);
updateClock();
