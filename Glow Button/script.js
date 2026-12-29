  const btn = document.getElementById('btn');
  const hint = document.getElementById('hint');
  btn.addEventListener('click', () => {
    hint.textContent = '● Live.';
    btn.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.05)' }, { transform: 'scale(1)' }],
      { duration: 340, easing: 'cubic-bezier(.2,.9,.25,1.3)' }
    );
  });
