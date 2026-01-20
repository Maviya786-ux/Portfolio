const colorInput=document.getElementById("colorPicker");
colorInput.addEventListener("input",()=>{
const selectedColor=colorInput.value;
document.body.style.backgroundColor=selectedColor;
});