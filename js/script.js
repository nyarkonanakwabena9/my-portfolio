const name = "Nana Kwabena Adjei Nyarko";
const age = 18;
const programme = "Biomedical Engineering";

let yearsUntil30 = 30-age;
console.log(`Hello, my name is ${name},I am ${age} years old, and I study ${programme}.`);
console.log(`In ${yearsUntil30} years, I will be 30.`);

document.getElementById("intro").textContent = `Hello, my name is ${name}, I am ${age} years old, and I Study ${programme}. In ${yearsUntil30} years, I will be 30.`;

function getGrade(score) {
    if (score >= 80) return "A";
    if (score >=70) return "B";
    if (score >=60) return "C";
    return "F";
   }

   const scores = [95, 72, 58, 84];let passCount = 0;
   for (const score of scores) {
    console.log(`${score}: ${getGrade(score)}`);
    if (score >= 60) passCount++;
   }
   console.log(`Passed: ${passCount}`);
   console.log(`Best: ${Math.max(...scores)}`);

   const projects = [
    { title: "Portfolio", description: "My personal website", year: 2026 },
    { title: "Grade Machine", description: "Checks student scores", year: 2025 },
    { title: "Weather App", description: "shows the weather", year: 2026 }
   ];
   for (const project of projects) {
    console.log(project.title);
   }
   const thisYear = projects.filter(project => project.year === 2026);
   console.log(`This Year : ${thisYear.length}`);
   const titles = projects.map(project=> project.title);
   console.log(titles);

   const skillslist = document.querySelector(`#skills`);
   const skills = [`Data analysis`,`Research`, `problem solving`,`JavaScript`];
for (const [index, skill] of skills.entries()) {   
   const li = document.createElement(`li`);
   li.textContent = (index + 1) + `. ` +  skill; skillslist.append(li);
   }
const total = document.createElement(`p`);
total.textContent = `Total skills: ${skills.length}`;
skillslist.before(total);
const addBtn = document.createElement(`button`);
addBtn.textContent = `Add skill`;
total.after(addBtn);
addBtn.addEventListener(`click`, () => {
    const newSkill = prompt(`Enter new skill: `);
    if (!newSkill) return;
    skills.push(newSkill);
    const li = document.createElement(`li`);
    li.textContent = skills.length + `.` + newSkill;
    skillslist.append(li);
    total.textContent = `Total skills: ` + skills.length;
});
skillslist.addEventListener('click', (e) => {
  if (e.target.tagName !== 'LI') return;
  e.target.remove();
  total.textContent = 'Total skills: ' + skillslist.children.length;
});
const search = document.createElement('input');
search.placeholder = 'Search skills...';
addBtn.after(search);
search.addEventListener('input', () => {
  const text = search.value.toLowerCase();
  for (const li of skillslist.children) {
    li.style.display = li.textContent.toLowerCase().includes(text) ? '' : 'none';
  }
});
const hint = document.createElement('p');
hint.textContent = 'Click a skill to remove it';
search.after(hint);
const style = document.createElement('style');
style.textContent = 'body.dark{background:#111;color:#eee} body.dark section,body.dark li{background:#222;color:#eee}';
document.head.append(style);
const darkBtn = document.createElement('button');
darkBtn.textContent = '🌙 Dark mode';
document.body.prepend(darkBtn);
darkBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  darkBtn.textContent = document.body.classList.contains('dark') ? '☀️ Light mode' : '🌙 Dark mode';
});
let likes = 0;
const likeBtn = document.createElement('button');
likeBtn.textContent = '❤️ Like (0)';
darkBtn.after(likeBtn);
likeBtn.addEventListener('click', () => {
  likes++;
  likeBtn.textContent = '❤️ Like (' + likes + ')';
});
const form = document.querySelector('form');
const msg = document.createElement('p');
form.after(msg);
form.noValidate = true;
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const inputs = form.querySelectorAll('input, textarea');
  for (const input of inputs) {
    if (input.value.trim() === '') {
      msg.textContent = '⚠️ Please fill all fields';
      return;
    }
    if (input.type === 'email' && !input.value.includes('@')) {
      msg.textContent = '⚠️ Enter a valid email';
      return;
    }
  }
  msg.textContent = '✅ Message sent successfully!';
  form.reset();
});
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  darkBtn.textContent = '☀️ Light mode';
}
darkBtn.addEventListener('click', () => {
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});
const postsBtn = document.createElement('button');
postsBtn.textContent = 'Load posts';
document.body.append(postsBtn);
const postsBox = document.createElement('div');
document.body.append(postsBox);
postsBtn.addEventListener('click', async () => {
  postsBox.textContent = 'Loading...';
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    if (!res.ok) throw new Error('Failed');
    const posts = await res.json();
    postsBox.innerHTML = '';
    for (const post of posts) {
      const card = document.createElement('div');
      card.textContent = post.title;
      card.style.cssText = 'border:1px solid #888;padding:10px;margin:10px 0;border-radius:8px';
      postsBox.append(card);
    }
  } catch {
    postsBox.textContent = '⚠️ Could not load posts. Try again.';
  }
});
