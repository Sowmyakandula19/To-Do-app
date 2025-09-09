function addTask() {
  const input = document.getElementById('taskInput');
  const taskText = input.value.trim();
  if (taskText === '') return;

  const li = document.createElement('li');
  li.innerHTML = `
    <span>${taskText}</span>
    <button onclick="this.parentElement.remove()">❌</button>
  `;
  document.getElementById('taskList').appendChild(li);
  input.value = '';
}

// Create snowflakes
for (let i = 0; i < 50; i++) {
  let snow = document.createElement('div');
  snow.className = 'snowflake';
  snow.style.left = Math.random() * 100 + 'vw';
  snow.style.animationDuration = (5 + Math.random() * 5) + 's';
  snow.style.opacity = Math.random();
  snow.style.fontSize = (10 + Math.random() * 10) + 'px';
  document.body.appendChild(snow);
}
