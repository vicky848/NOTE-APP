// Write your code here

import {
  NoteListContainer,
  NoteItemHeadingContainer,
  NoteItemText,
} from './styledComponents'

const NoteItem = ({NoteItemDetails}) => {
  const {title, text} = NoteItemDetails
  return (
    <NoteListContainer>
      <NoteItemHeadingContainer>{title}</NoteItemHeadingContainer>
      <NoteItemText>{text}</NoteItemText>
    </NoteListContainer>
  )
}
export default NoteItem
