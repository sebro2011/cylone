// Optional development check. The game itself needs only index.html.
const { chromium } = require('playwright')
const path = require('node:path')
const assert = require('node:assert/strict')

async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader']
  })
  const errors = []
  try {
    async function load(hash = '') {
      const page = await browser.newPage({viewport: {width: 896, height: 504}, hasTouch: true})
      page.on('pageerror', err => errors.push(err.stack))
      page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text())
      })
      // An isolated origin provides localStorage without a web server.
      await page.route('**/*', route => {
        if (route.request().url() === 'http://localhost/index.html') {
          return route.fulfill({path: path.join(__dirname, '..', 'index.html')})
        }
        errors.push('Unexpected network request ' + route.request().url())
        return route.abort()
      })
      await page.addInitScript(() => {
        window.requestAnimationFrame = fn => {window.advanceFrame = fn}
      })
      await page.goto('http://localhost/index.html' + hash, {timeout: 90000})
      assert.deepEqual(errors, [])
      return page
    }

    const page = await load()
    const result = await page.evaluate(() => {
      function check(ok, msg) { if (!ok) throw Error(msg) }
      const press = code => {
        window.dispatchEvent(new KeyboardEvent('keydown', {code, key: code.replace('Digit', '')}))
        window.dispatchEvent(new KeyboardEvent('keyup', {code}))
      }
      const click = id => $(id).click()
      function talk() {
        const [x,z] = story.point()
        check(!blocked(x,z+1,.34), 'Blocked objective at ' + [x,z])
        player.position.set(x,0,z+1)
        press('KeyF')
      }
      function skip() {
        check(story.mode === 'film', 'Expected cutscene at ' + story.step)
        click('skip')
      }
      const saved = (chapter, slot = 'auto') => JSON.parse(localStorage.getItem(
        (chapter === 1 ? 'ceylon.ch1.v4.' : 'ceylon.ch2.v5.') + slot))
      check(si && story.mode === 'menu', 'Sinhala home screen')
      click('locale')
      click('begin')
      check(story.step === 2 && !si && !blocked(loc().x,loc().z,.34), 'v4 Fort autosave')
      press('KeyJ')
      click('manual')
      click('xout')
      check(saved(1, 'manual').step === 2, 'Manual save')
      click('toTitle')
      click('slots')
      click('newGame')
      click('yes')
      skip()
      talk()
      skip()
      talk()
      click('flip')
      click('flip')
      talk()
      for (let digit of '1817') press('Digit' + digit)
      press('Enter')
      skip()
      talk()
      skip()
      click('share')
      skip()
      check(story.point() === CHAPTER.blue, 'West docks branch')
      talk()
      skip()
      click('plate1')
      skip()
      check(story.step === 5 && saved(1).choice === 'share', 'Chapter one completed')
      click('nextChapter')
      check(story.step === 6 && saved(2).choice === 'share', 'Chapter two handoff')
      talk()
      skip()
      check(story.step === 7 && route.length > 3, 'Route to port')
      press('KeyE')
      check(ride === 1, 'Enter GT')
      press('KeyG')
      click('select-rover')
      check(fleetName === 'rover', 'Garage')
      press('KeyE')
      talk()
      skip()
      check(story.step === 8 && arsenal.armed, 'Equipped at terminal')
      advanceFrame(last + 50)
      // Aim at the real moving meshes, retaining collision and cooldown checks.
      for (let i of [1,0,2]) {
        const obj = scene.children.filter(o => o.geometry === models.drone)[i]
        const {x,y,z} = obj.position.clone().sub(loc())
        heading = Math.atan2(-x,-z) + .051
        arsenal.aim(0,(arsenal.pitch - (y - 1.66)/Math.hypot(x,z))/.0035)
        cameraSun()
        player.rotation.y = heading
        arsenal.update(.97)
        click('shoot')
        check(!obj.visible, 'Hit drone ' + i)
        if (i === 1) {
          click('toTitle')
          click('chapter2')
          check(story.step === 8 && arsenal.mask === 2 && fleetName === 'rover', 'Mid-mission resume')
          press('KeyQ')
          press('KeyQ')
          arsenal.update(.01)
        }
      }
      check(arsenal.mask === 7 && saved(2).disabled === 7, 'Drone progress')
      talk()
      skip()
      check(story.step === 9 && route.length > 3, 'Route to beach')
      talk()
      skip()
      check(story.step === 10 && saved(1).step === 5 && saved(2).step === 10, 'Independent saves')
      click('doneMenu')
      click('free')
      for(let i=1;i<=4;i++) {press('KeyV');cameraSun();check(lens === i%4, 'View ' + i)}
      check(cars[0].wheels.length === 3, 'Tuk wheels')
      for (const name of fleets) {
        setCar(name)
        check(cars[1].wheels.length === 4, 'Wheel count for ' + name)
      }
      setCar('comet')
      press('KeyM')
      check(chartOpen && $('roads').children.length === 9, 'Map destinations')
      $('roads').lastChild.click()
      check(!chartOpen && destination[3] === 'Beach relay', 'Map routing')
      for(let id of ['sea','docks','bus','lotus','green']) {
        press('KeyG')
        click('travel-' + id)
        check(!blocked(loc().x,loc().z,1.82), 'Safe arrival ' + id)
      }
      press('KeyG')
      click('sprint')
      check(sprint && !destination, 'Start timed race')
      keys.KeyW = true
      // Steer with the regular controls. Use the same fixed steps as the game.
      for(let i=0;i<2040 && sprint;i++) {
        let [x,z] = target(), p = loc()
        const a = Math.atan2(p.x-x,p.z-z)-heading
        const turn = Math.atan2(Math.sin(a),Math.cos(a))
        keys.KeyA = turn > .04
        keys.KeyD = turn < -.04
        move(1/45)
      }
      check(bestTime > 0 && bestTime < 45, 'Finish sprint')
      check(cars[1].wheels.every(w => Number.isFinite(w.rotation.x) && w.rotation.x !== 0), 'Wheel rotation')
      click('weather')
      weather.update(3)
      check(uniforms.rain.value > .98, 'Rain transition')
      advanceFrame(last + 65)
      return {chapters: [saved(1).step,saved(2).step], sprintSeconds: bestTime, cars: flow.length}
    })
    console.log('Colombo', result)
    await page.close()
    const tour = await load('#tour')
    assert.equal(await tour.evaluate(() => {
      advanceFrame(last + 65)
      return !colombo && story.mode === 'play' && stage === 0
    }), true)
    assert.deepEqual(errors, [])
    console.log('Legacy tour and WebGL smoke check passed')
  } finally {
    await browser.close()
  }
}
run().catch(err => {console.error(err);process.exitCode = 1})
