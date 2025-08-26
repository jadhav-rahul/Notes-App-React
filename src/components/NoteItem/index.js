import {NoteComptainer, Description, Description2} from './styledComponents'

const NoteItem = props => {
  const {noteDetails} = props
  const {title, note} = noteDetails

  return (
    <NoteComptainer>
      <Description>{title}</Description>
      <Description2>{note}</Description2>
    </NoteComptainer>
  )
}

export default NoteItem
