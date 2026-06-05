import styled from "styled-components";
import Box from "@mui/material/Box";
import React, {useEffect, useMemo} from "react";
import {Button} from "@mui/material";
import {COLORS, HERO_SLIDES} from "../constants.ts";


const MainHero = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = React.useState(0);
  const currentSlide = HERO_SLIDES[currentSlideIndex];

  const discountText = useMemo(() => {
    return currentSlide.discount ? `Get ${currentSlide.discount} off` : '';
  }, [currentSlide]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % HERO_SLIDES.length);
    }, 5000); // Change slides every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <Wrapper sx={{
      background: `url(${currentSlide.image})`,
      backgroundSize: 'cover',
      backgroundRepeat: 'no-repeat',
    }}
             display={'flex'} alignItems={'center'}
             justifyContent={'center'}
    >
      <Box
        width={'100%'}
        height={'100%'}
        display={'flex'}
        flexDirection={'column'}
        alignItems={'flex-start'}
        justifyContent={'center'}
        fontSize={'24px'}
        paddingLeft={'65%'}
      >
        <Box>{discountText}</Box>
        <Box maxWidth={'500px'} fontSize={'42px'} fontWeight={500} mt={2}>{currentSlide.title}</Box>
        <Box mt={2} mb={4} fontSize={'30px'}>
          <Box component={'span'}>From</Box>
          <Box fontWeight={700} pl={1} color={COLORS.info} component={'span'}>{currentSlide.price}</Box>
        </Box>

        <Button variant={'contained'} size={'large'}>SHOP NOW</Button>
      </Box>
    </Wrapper>
  )
}

export default MainHero;

const Wrapper = styled(Box)`
    height: 35vw;
`