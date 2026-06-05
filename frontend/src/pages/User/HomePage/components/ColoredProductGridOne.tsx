import {Box} from "@mui/material"
import styled from "styled-components";

const data = [
  {
    id: 1,
    image: 'https://demos.codezeel.com/prestashop/PRS21/PRS210518/default/img/cms/sub-banner-1.jpg',
    title: 'Latest Wireless Headphones',
    price: '$49.00',
    bgColor: '#f0f0f0'
  },
  {
    id: 2,
    image: 'https://demos.codezeel.com/prestashop/PRS21/PRS210518/default/img/cms/sub-banner-2.jpg',
    title: 'Boat Wave Cell Smart Watch',
    price: '$14.27',
    bgColor: '#e0e0e0'
  },
  {
    id: 3,
    image: 'https://demos.codezeel.com/prestashop/PRS21/PRS210518/default/img/cms/sub-banner-3.jpg',
    title: 'Motorola G64 5G Smartphone',
    price: '$178.00',
    bgColor: '#d0d0d0'
  }
]

const ColoredProductGridOne = () => {
  return (
    <Box my={8}>
      <Box maxWidth={'1500px'} px={'50px'} mx={'auto'} display={'grid'} gridTemplateColumns={'repeat(3, 1fr)'} gap={3}>
        {data.map(item => {
          return (
            <BoxWithImage className={'cursor-pointer'} key={item.id} bgimage={item.image} minHeight={'250px'}
                          borderRadius={'10px'}>
              <Box color={'white'} py={'30px'} pl={'50%'} pr={'20px'}>
                <Box fontSize={'28px'} fontWeight={600}>{item.title}</Box>
                <Box my={2}>
                  From <span className={'font-bold text-2xl pl-1'}>{item.price}</span>
                </Box>
                <Box component={'button'} className={'underline pt-2 cursor-pointer'}>SHOP NOW</Box>
              </Box>
            </BoxWithImage>
          )
        })}
      </Box>
    </Box>
  )
}

export default ColoredProductGridOne

const BoxWithImage = styled(Box)<{ bgimage?: string }>`
    ${props => props.bgimage ? `background-image: url(${props.bgimage});` : ''}
    :hover {
        background-size: 120%;
    }
`