import {useState} from 'react'
import {
  MainContainer,
  MainHeading,
  ButtonsContainer,
  Button,
  GreetingContainer,
  Image,
  ListItem,
} from './styledComponents'

const MultilingualGreetings = props => {
  const {languageGreetingsList} = props
  const [activeLanguage, setActiveLanguage] = useState(
    languageGreetingsList[0].id,
  )

  const onClickActiveBtn = id => {
    setActiveLanguage(id)
  }

  const filteredList = languageGreetingsList.filter(
    each => activeLanguage === each.id,
  )

  return (
    <MainContainer>
      <MainHeading>Multilingual Greetings</MainHeading>
      <ButtonsContainer>
        {languageGreetingsList.map(each => (
          <ListItem key={each.id} onClick={() => onClickActiveBtn(each.id)}>
            <Button type="button" isActive={activeLanguage === each.id}>
              {each.buttonText}
            </Button>
          </ListItem>
        ))}
      </ButtonsContainer>
      <GreetingContainer>
        {filteredList.map(each => (
          <Image key={each.id} src={each.imageUrl} alt={each.imageAltText} />
        ))}
      </GreetingContainer>
    </MainContainer>
  )
}

export default MultilingualGreetings
