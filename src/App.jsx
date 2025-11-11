import { useState } from 'react'


function App() {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [note, setNote] = useState([])

  const btnclick = (e) => {
    e.preventDefault()
    setTitle('')
    setDetails('')

    const cpnote = [...note]
    cpnote.push({ title, details })
    setNote(cpnote)
  }

  const del = (idx) => {
    const cpnote = [...note]

    cpnote.splice(idx, 1)
    setNote(cpnote)
  }
  return (
    <>
      <div className="taskAdd">
        <form>
          <div className='form'>
            <input className='title' type="text" placeholder='Enter Title' value={title}
              onChange={
                (e) => {
                  setTitle(e.target.value)
                }
              } />
            <textarea placeholder='Enter Text' rows={12}
              value={details}
              onChange={
                (e) => {
                  setDetails(e.target.value)
                }
              }
            ></textarea>
            <input className='subbtn'
              onClick={(e) => {
                btnclick(e)
              }
              } type='submit' />
          </div>
        </form>
        <div className="notesList">
          <h3 className='yn'>Your Notes</h3>
          <div className="cards">
            {note.map((elem, idx) => {
              return <div key={idx} className="notescard">
                <h3>{elem.title}</h3>
                <p>{elem.details}</p>
                <button onClick={() => {
                  del(idx)
                }
                }>Delete</button>
              </div>
            })}
          </div>
        </div>
      </div>
    </>
  )
}

export default App
