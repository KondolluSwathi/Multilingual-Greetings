import Styled from 'styled-components'

export const MainContainer = Styled.div`
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
background-color:#ffffff;
font-family:"Roboto";
padding:20px;
`
export const MainHeading = Styled.h1`
color:#1e293b;
font-size:40px;
text-align:center;
font-weight:700;
margin:10px;
`
export const ButtonsContainer = Styled.ul`
display:flex;
flex-direction:row;
justify-content:center;
gap:40px;
margin-bottom:30px;
`
export const Button = Styled.button`
border-radius:12px;
padding:8px 16px;
border: ${props => (props.isActive ? 'none' : '1px solid #db1c48')};
color:${props => (props.isActive ? '#ffffff' : '#db1c48')};
background-color: ${props => (props.isActive ? '#db1c48' : '#ffffff')};
cursor:pointer;
font-size:15px;
font-weight:500;
`
export const GreetingContainer = Styled.div`
display:flex;
justify-content:center;
padding:0;
margin-top:30px;

`
export const ListItem = Styled.li`
list-style-type:none;
`
export const Image = Styled.img`
width:300px;
height:300px;
`
