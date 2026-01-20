let defaultTime = 10;
    let timer;

    function startTimer() {
      //  taking the user input 
      const input = document.getElementById("timeInput").value;

      // if user  give value  → use, otherwise default
      let time = input ? parseInt(input) : defaultTime;

      document.getElementById("display").textContent = time;

      clearInterval(timer); // old timer clear

      timer = setInterval(() => {
        time--;
        document.getElementById("display").textContent = time;

        if (time === 0) {
          clearInterval(timer);
        }
      }, 1000);
    }