// Write your code here
import {useState} from 'react'
import NoteItem from '../NoteItem'
import {
  MainContainer,
  MyContainer,
  NoteHeading,
  InputContainer,
  InputItem,
  InputItemTextarea,
  ButtonContainer,
  Button,
  ImageContainer,
  ImageItem,
  ImageHeading,
  ImageText,
  ListContainer,
} from './styledComponents'

const Notes = () => {
  const [titleInput, setTitleInput] = useState('')
  const [textInput, setTextInput] = useState('')
  const [noteList, setNoteList] = useState([])

  const onChangeTitleInput = event => {
    const newTileInput = event.target.value
    setTitleInput(newTileInput)
  }

  const onChangeTextInput = event => {
    const newTextInput = event.target.value

    setTextInput(newTextInput)
  }

  const onSubmitButton = event => {
    event.preventDefault()

    const newNote = {
      id: Date.now(),
      title: titleInput,
      text: textInput,
    }

    setNoteList(prevNote => [...prevNote, newNote])
    setTitleInput('')
    setTextInput('')
  }

  return (
    <MainContainer>
      <MyContainer>
        <NoteHeading>Notes</NoteHeading>
        <InputContainer onSubmit={onSubmitButton}>
          <InputItem
            placeholder="Title"
            value={titleInput}
            onChange={onChangeTitleInput}
          />
          <br />
          <InputItemTextarea
            placeholder="Take a Note..."
            value={textInput}
            onChange={onChangeTextInput}
          />
          <ButtonContainer>
            <Button type="submit">Add</Button>
          </ButtonContainer>
        </InputContainer>
        {noteList.length === 0 ? (
          <ImageContainer>
            <ImageItem
              src="https://assets.ccbp.in/frontend/hooks/empty-notes-img.png"
              alt=" notes empty"
            />
            <ImageHeading>No Notes Yet</ImageHeading>
            <ImageText>Notes you add will appear here</ImageText>
          </ImageContainer>
        ) : (
          <ListContainer>
            {noteList.map(noteItem => (
              <NoteItem key={noteItem.id} NoteItemDetails={noteItem} />
            ))}
          </ListContainer>
        )}
      </MyContainer>
    </MainContainer>
  )
}
export default Notes
