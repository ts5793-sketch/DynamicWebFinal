import {BrowserRouter, Routes, Route, NavLink} from 'react-router-dom'
import {useState} from 'react'
import Grid from './Grid'

// tiles
import T1 from './assets/tiles/101.png'
import T2 from './assets/tiles/102.png'
import T3 from './assets/tiles/103.png'
import T4 from './assets/tiles/104.png'
import T5 from './assets/tiles/105.png'
import T6 from './assets/tiles/106.png'
import T7 from './assets/tiles/107.png'
import T8 from './assets/tiles/108.png'
import T9 from './assets/tiles/109.png'
import T10 from './assets/tiles/110.png'
import T11 from './assets/tiles/111.png'
import T12 from './assets/tiles/112.png'

// postal stamps
import S1 from './assets/postcards/101.png'
import S2 from './assets/postcards/102.png'
import S3 from './assets/postcards/103.png'
import S4 from './assets/postcards/104.png'
import S5 from './assets/postcards/105.png'
import S6 from './assets/postcards/106.png'
import S7 from './assets/postcards/107.png'
import S8 from './assets/postcards/108.png'
import S9 from './assets/postcards/109.png'
import S10 from './assets/postcards/110.png'
import S11 from './assets/postcards/111.png'
import S12 from './assets/postcards/112.png'

// patterns
import P1 from './assets/patterns/101.png'
import P2 from './assets/patterns/102.png'
import P3 from './assets/patterns/103.png'
import P4 from './assets/patterns/104.png'
import P5 from './assets/patterns/105.png'
import P6 from './assets/patterns/106.png'
import P7 from './assets/patterns/107.png'
import P8 from './assets/patterns/108.png'
import P9 from './assets/patterns/109.png'
import P10 from './assets/patterns/110.png'
import P11 from './assets/patterns/111.png'
import P12 from './assets/patterns/112.png'

//arrays for the different themes
const tiles = [T1, T2, T3, T4, T5, T6, T7, T8, T9, T10, T11, T12]
const postalstamps = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12]
const patterns = [P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12]

//setting the theme
const themes = {
  tiles: tiles,
  postalstamps: postalstamps,
  patterns: patterns,
}

function App() {
  
  const [theme, setTheme] = useState('tiles')
  const activeSet = themes[theme]

  const easy_level = activeSet.slice(0, 4)
  const medium_level = activeSet.slice(0, 8)
  const hard_level = activeSet.slice(0, 12)

  return (
    <BrowserRouter>
      <div className="py-8 px-4 flex flex-col items-center">
        <h1>
          Memory Match
        </h1>
        <p className="mb-4 text-sm text-slate-300">
          Flip, catch them before they switch, match the pair!
        </p>

{/* setting the nav for switching between levels and themes */}
        <div className="flex gap-3 mb-4 text-sm">
          <button
            onClick={() => setTheme('tiles')}
            className={theme === 'tiles'}>
            |Tiles|
          </button>
          <button
            onClick={() => setTheme('postalstamps')}
            className={theme === 'postalstamps'}>
            |Postal Stamps|
          </button>
          <button
            onClick={() => setTheme('patterns')}
            className={theme === 'patterns'}>
            |Patterns|
          </button>
        </div>

{/* linking to the different grids for each level */}
        <nav className="flex gap-3 mb-6 text-sm">
          <NavLink to="/" end>
            /Easy/
          </NavLink>
          <NavLink to="/medium">
            /Medium/
          </NavLink>
          <NavLink to="/hard">
            /Hard/
          </NavLink>
        </nav>

        <Routes>
          <Route path="/" element={
              <Grid levelLabel="Easy" images={easy_level}/>}/>
          <Route path="/medium" element={
              <Grid
                levelLabel="Medium" images={medium_level}/>}/>
          <Route path="/hard"element={
              <Grid levelLabel="Hard" images={hard_level}/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App