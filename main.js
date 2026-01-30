document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.box-button');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const action = button.dataset.action;
      
      // Add click animation
      button.classList.add('clicked');
      setTimeout(() => button.classList.remove('clicked'), 500);

      // Handle different actions
      switch (action) {
        case 'explore':
          console.log('Exploring...');
          alert('Welcome to Explore!');
          break;
        case 'create':
          console.log('Creating...');
          alert('Let\'s Create Something!');
          break;
        case 'connect':
          console.log('Connecting...');
          alert('Time to Connect!');
          break;
        case 'discover':
          console.log('Discovering...');
          alert('Discover New Things!');
          break;
      }
    });

    // Add keyboard support
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        button.click();
      }
    });
  });
});

