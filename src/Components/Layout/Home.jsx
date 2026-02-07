import React from 'react'
import Sidebar from './Sidebar'
import Main from './Main'
import { Wrapper } from '../Styles'

const Home = () => {
  return (
    <Wrapper>
      <Sidebar />
      <Main />
    </Wrapper>
  )
}

export default Home