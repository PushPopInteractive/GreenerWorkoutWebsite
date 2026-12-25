const slides = [
  ['01-calendar','Plan around real life.','Put workouts and rest days on the same calendar. See at a glance which days you trained and when you hit your protein goal.','Calendar with completed and scheduled workouts'],
  ['02-workout','Remember your last set.','Check what you lifted last time, log your reps and let the rest timer count down. Save a routine to put it back on your calendar.','Two bench press sets logged at 135 pounds'],
  ['03-protein','How much protein is left?','Add a favorite food with a tap or scan a barcode. The glass fills as you get closer to your goal. You can keep an eye on calories, too.','Protein glass with 101 of 125 grams logged'],
  ['04-progress','See what changed.','Look back at the month. Count the days you hit your goals, follow your weight over time and see how much more you can lift.','Monthly progress showing 21 workouts and a 15-pound increase in bench press weight'],
  ['05-life-tree','Grow your Life Tree.','Your workouts and protein goals help the tree grow. Pick ripe fruit and decide which creature gets a treat.','Splash the otter, Ember the lion and Rocky the ram under the Life Tree at sunset'],
  ['06-creature-growth','Meet Rocky.','Rocky is a Boulderam. Train together and feed him fruit to help him grow from a little lamb into a full-grown ram.','Rocky in his canyon at 92% growth'],
  ['07-collection','Make room for a new friend.','Hatch another egg and discover who joins your collection. See how each creature changes as it grows in its own habitat.','Splash in a coral reef, Ember at a volcano and Rocky in a canyon, with an egg ready to hatch'],
  ['08-apple-health','Choose what to share.','Connect Apple Health if you want to bring in workouts, weight or protein. You decide which permissions to grant, and you can use Greener without connecting.','Greener settings with Apple Health turned off'],
  ['09-watch-workout','Take your workout outside.','With Apple Health connected, workouts of 20 minutes or more recorded on Apple Watch can help your tree and creatures grow.','A 32-minute Apple Watch run on the calendar']
]
const find = selector => document.querySelector(selector)
const controls = [...document.querySelectorAll('[data-index]')]
const image = find('#screen'), zoom = find('#zoom'), dialog = find('dialog')
let position = 0
function show(index) {
  position = (index + slides.length) % slides.length
  const [id,heading,copy,alt] = slides[position]
  controls.forEach((button,i) => button.setAttribute('aria-pressed',String(position === i)))
  find('.caption h3').textContent = heading
  find('.caption p').textContent = copy
  image.src = 'assets/shot-' + id + '.webp?v=crew2'
  image.alt = alt
  if (dialog.open) updateZoom()
}
function updateZoom() { zoom.src = image.src; zoom.alt = image.alt }
controls.forEach(button => button.onclick = () => show(Number(button.dataset.index)))
find('#prev').onclick = () => show(position-1)
find('#next').onclick = () => show(position+1)
find('#expand').onclick = () => { updateZoom(); dialog.showModal() }
find('#close').onclick = () => dialog.close()
dialog.onclick = e => { if(e.target === dialog) dialog.close() }
for(const region of [find('#tour'),dialog]) {
  region.addEventListener('keydown',event=>{
    if(event.key === 'ArrowRight') show(position+1)
    if(event.key === 'ArrowLeft') show(position-1)
  })
}
let start
for(const area of [find('.viewer'),dialog]) {
  area.addEventListener('touchstart',e=>start=e.touches[0],{passive:true})
  area.addEventListener('touchend',e=>{
    if(!start)return
    const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY
    if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5) show(position+(dx<0?1:-1))
    start=null
  },{passive:true})
}
