const signals = document.querySelectorAll(".signal");
    let current = 0;

    // Initialize all lights OFF
    signals.forEach(signal => {
      [...signal.children].forEach(light => {
        light.className =
          "light w-12 h-12 bg-slate-700 rounded-full mx-auto my-2";
      });
    });

    function runSignal() {
      // Reset all signals to RED
      signals.forEach(signal => {
        const lights = signal.children;
        lights[0].className =
          "light w-12 h-12 bg-red-500 rounded-full mx-auto my-2";
        lights[1].className =
          "light w-12 h-12 bg-slate-700 rounded-full mx-auto my-2";
        lights[2].className =
          "light w-12 h-12 bg-slate-700 rounded-full mx-auto my-2";
      });

      const lights = signals[current].children;

      // GREEN
      lights[0].className =
        "light w-12 h-12 bg-slate-700 rounded-full mx-auto my-2";
      lights[2].className =
        "light w-12 h-12 bg-green-500 rounded-full mx-auto my-2";

      // YELLOW after 3 seconds
      setTimeout(() => {
        lights[2].className =
          "light w-12 h-12 bg-slate-700 rounded-full mx-auto my-2";
        lights[1].className =
          "light w-12 h-12 bg-yellow-400 rounded-full mx-auto my-2";
      }, 3000);

      // Move to next signal after 5 seconds
      setTimeout(() => {
        current = (current + 1) % signals.length;
      }, 5000);
    }

    // First run
    runSignal();

    // Repeat cycle
    setInterval(runSignal, 5000);