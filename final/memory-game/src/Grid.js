import {useEffect, useState} from 'react'
import CardPattern from './assets/1.png'

function Grid({images, levelLabel}) {
  const [cards, setCards] = useState([])
  const [choiceOne, setChoiceOne] = useState(null)
  const [choiceTwo, setChoiceTwo] = useState(null)
  const [locked, setLocked] = useState(false)

  const [turns, setTurns] = useState(0)
  const [time, setTime] = useState(0)
  const [running, setRunning] = useState(false)

  function newGame() {
    if (!images) 
      return
    let deck = images.concat(images)
    deck = deck.sort(() => Math.random() - 0.5) 

    deck = deck.map((img, i) => {
      return {
        src: img,
        id: Date.now() + i + Math.random(),
        matched: false,
      }
    })

    setCards(deck)
    setChoiceOne(null)
    setChoiceTwo(null)
    setLocked(false)
    setTurns(0)
    setTime(0)
    setRunning(false)
  }

  useEffect(() => {
    newGame()
  }, [images])

  // timer
  useEffect(() => {
    if (!running) return

    const id = setInterval(() => {
      setTime((t) => t + 1)
    }, 1000)

    return () => clearInterval(id)
  }, [running])

  // stop timer when win
  useEffect(() => {
    if (cards.length && cards.every((c) => c.matched)) {
      setRunning(false)
    }
  }, [cards])

  function pickCard(card) {
    if (locked) return
    if (card === choiceOne) return
    if (!running && !choiceOne && !choiceTwo) setRunning(true)

    if (!choiceOne) setChoiceOne(card)
    else setChoiceTwo(card)
  }

  useEffect(() => {
    if (!choiceOne || !choiceTwo) return
    setLocked(true)

    if (choiceOne.src === choiceTwo.src) {
      setCards((old) => {
        return old.map((c) => {

          if (c.src === choiceOne.src) return {...c, matched: true}
          return c})})
      clearTurn()
    } else {
      setTimeout(clearTurn, 800)
    }
  }, [choiceOne, choiceTwo])

  function clearTurn() {
    setChoiceOne(null)
    setChoiceTwo(null)
    setTurns((x) => x + 1)
    setLocked(false)
  }

  return (
    <div className="w-full max-w-4xl flex flex-col items-center gap-4">
      <p>
        Level: {levelLabel}
      </p>
      <div className="flex items-center gap-4 mb-2 text-sm">
        <button onClick={newGame} className="px-4 py-2 text-white">
          New Game
        </button>
        <span>
          Turns: {turns}
        </span>
        <span>
        Time: {time}s
        </span>
      </div>

      <div className="cards-grid mt-2">
        {cards.map((card) => {
          const flipped =
            card === choiceOne || card === choiceTwo || card.matched
          return (
            <Card
              key={card.id}
              card={card}
              flipped={flipped}
              pickCard={pickCard}
            />)})}
      </div>
    </div>
  )
}

// card flipping handled here
function Card({card, flipped, pickCard}) {
  function handleClick() {
    if (!flipped) pickCard(card)
  }
  return (
    <div className="flip-card">
      <div
        onClick={handleClick} className={'flip-card-inner ' + (flipped ? 'flipped' : '')}>
        <div className="flip-card-front flex items-center justify-center">
          <img src={CardPattern} alt="back"/>
        </div>
        <div className="flip-card-back flex items-center justify-center">
          <img src={card.src} alt="front"/>
        </div>
      </div>
    </div>
  )
}

export default Grid