import {useState} from 'react'
import {v4 as uuidv4} from 'uuid'
import NoteItem from '../NoteItem'

import {
  AppContainer,
  Heading,
  Form,
  TitleInput,
  NoteInput,
  SbmtBtn,
  List,
  NoNoteContainer,
  Img,
  Description,
  Description2,
} from './styledComponents'

const NoNotesView = () => (
  <NoNoteContainer>
    <Img
      src="https://assets.ccbp.in/frontend/hooks/empty-notes-img.png"
      alt="notes empty"
    />
    <Description>No Notes Yet</Description>
    <Description2>Notes you add will appear here</Description2>
  </NoNoteContainer>
)

const Notes = () => {
  const [notesList, appendNotes] = useState([])
  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')

  const inputTitle = event => {
    setTitle(event.target.value)
  }

  const inputNote = event => {
    setNote(event.target.value)
  }

  const addNote = event => {
    event.preventDefault()
    if (!title.trim() || !note.trim()) return
    const newNote = {
      id: uuidv4(),
      title,
      note,
    }

    appendNotes(prevNotes => [...prevNotes, newNote])
    setNote('')
    setTitle('')
  }

  return (
    <AppContainer>
      <Heading>Notes</Heading>
      <Form onSubmit={addNote}>
        <TitleInput
          type="text"
          onChange={inputTitle}
          value={title}
          placeholder="Title"
        />
        <NoteInput
          type="text"
          onChange={inputNote}
          value={note}
          placeholder="Take a Note..."
        />
        <SbmtBtn type="submit">Add</SbmtBtn>
      </Form>
      <List>
        {notesList.length === 0 ? (
          <NoNotesView />
        ) : (
          notesList.map(eachItem => (
            <NoteItem noteDetails={eachItem} key={eachItem.id} />
          ))
        )}
      </List>
    </AppContainer>
  )
}

export default Notes
