import styled from 'styled-components'

export const AppContainer = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 28px;
  font-family: Roboto;
`
export const Heading = styled.h1`
  color: #4c63b6;
  font-size: 36px;
  font-weight: 200;
  margin-bottom: 38px;
  font-family: Bree Serif;
`
export const Form = styled.form`
  width: 700px;
  box-shadow: 1px 1px 10px #aab8c8;
  border-radius: 4px;
  padding: 20px;
  display: flex;
  flex-direction: column;
`
export const TitleInput = styled.input`
  border: 0px;
  outline: none;
  font-size: 20px;
  font-weight: 500;
`
export const NoteInput = styled.textarea`
  border: 0px;
  outline: none;
  font-size: 20;
  max-width: 100%;
  margin-top: 16px;
`
export const SbmtBtn = styled.button`
  border: 0px;
  outline: none;
  background-color: #4c63b6;
  color: #ffffff;
  width: 70px;
  padding: 10px;
  margin: 12px;
  border-radius: 6px;
  margin-left: auto;
`
export const NoNoteContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px;
`
export const Img = styled.img`
  width: 120px;
`
export const Description = styled.h1`
  font-weight: 700;
  font-size: 26px;
  color: #1e293b;
  margin: 12px;
`
export const Description2 = styled.p`
  color: #334155;
  margin: 0px;
`
export const List = styled.ul`
  list-style-type: none;
  padding-left: 0px;
  width: 700px;
  display: flex;
  flex-wrap: wrap;
`
