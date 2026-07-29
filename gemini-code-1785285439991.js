(function() {
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.body.appendChild(script);
    });
  }

  window.addEventListener('load', () => {
    if (typeof EJS_player === 'undefined') {
      console.error('EJS_player is not defined. Make sure settings are set before loader.js.');
      return;
    }

    // Load the emulator core script
    loadScript('emulator.min.js')
      .then(() => {
        console.log('Emulator engine loaded successfully.');
      })
      .catch((err) => {
        console.error('Failed to load emulator.min.js', err);
      });
  });
})();