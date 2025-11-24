// Q1.js - Pure JS for Welcome Page Greeting
// Behavior:
// 1. On load show greeting depending on time of day.
// 2. "Change Greeting" => motivational quote.
// 3. "Toggle Welcome Message" toggles visibility.
// 4. Clicking the greeting shows alert.
// 5. Reset restores original dynamic greeting.

document.addEventListener('DOMContentLoaded', () => {
  const greetingEl = document.getElementById('greeting');
  const changeBtn = document.getElementById('changeGreetingBtn');
  const toggleBtn = document.getElementById('toggleWelcomeBtn');
  const resetBtn = document.getElementById('resetGreetingBtn');
  const welcomeMsg = document.getElementById('welcomeMessage');

  function getTimeGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning, welcome!';
    if (hour < 18) return 'Good Afternoon, welcome!';
    return 'Good Evening, welcome!';
  }

  // Initialize greeting
  let currentGreeting = getTimeGreeting();
  greetingEl.textContent = currentGreeting;

  // Show alert when greeting clicked
  greetingEl.addEventListener('click', () => {
    alert(`You clicked the greeting: "${greetingEl.textContent}"`);
  });

  // Change to motivational quote
  changeBtn.addEventListener('click', () => {
    const quotes = [
      'Keep going — small steps every day.',
      'You are capable of amazing things.',
      'Progress, not perfection.',
      'Believe you can and you’re halfway there.',
      'Stay curious and keep learning.'
    ];
    const pick = quotes[Math.floor(Math.random() * quotes.length)];
    greetingEl.textContent = pick;
  });

  // Toggle welcome message visibility
  toggleBtn.addEventListener('click', () => {
    welcomeMsg.classList.toggle('hidden');
  });

  // Reset greeting to dynamic time-based greeting
  resetBtn.addEventListener('click', () => {
    currentGreeting = getTimeGreeting();
    greetingEl.textContent = currentGreeting;
  });

  // Also allow keyboard activation (Enter) for accessibility
  greetingEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') alert(`You activated the greeting: "${greetingEl.textContent}"`);
  });
});
